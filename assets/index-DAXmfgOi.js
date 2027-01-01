(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ei=1.55,t0=Math.round(4850*Ei),Kh=Math.ceil(t0*.75),ol=Math.round(6550*Ei),Tr=4,e0=.95,Na=[{name:"COASTAL PURSUIT",goal:"KEEP THE CARRIER ON RADAR",at:0},{name:"BLOCKADE",goal:"BREAK ESCORTS • SUSTAIN BOOST",at:850*Ei},{name:"RAVINE RUN",goal:"THREAD THE BULKHEADS • RAM IF CHARGED",at:1900*Ei},{name:"STORM ASCENT",goal:"HOLD ON • THEIR ENGINES ARE OVERHEATING",at:3400*Ei},{name:"TERMINAL VELOCITY",goal:"CLOSE THE GAP BEFORE THE CARRIER ESCAPES",at:Kh}],Hi=[390,840,1340,1890,2380,2940,3490,4050,4580,5100,5640,6120].map(i=>Math.round(i*Ei)),md=[120,550,800,1050,1500,1800,2130,2630,2900,3200,3800,4100,4390,4930,5500,6e3].map(i=>Math.round(i*Ei)),pl=[1160,1670,2690,3090,3700,4280,4760,5340].map(i=>Math.round(i*Ei));function df(i,t,e){return{x:(i%2?-1:1)*(8+4*Math.sin(t*1.1+i*.72)),half:6.6-e*.65}}function Ul(i){const t=i%2===0?-1:1;return{safe:{x:t*10,y:11,rx:8,ry:4.2},hot:{x:-t*11,y:i>=6?8:4.8,rx:6.5,ry:3.4}}}function Pm(i,t,e){const n=Ul(i);for(const s of["hot","safe"]){const r=n[s];if(Math.abs(t-r.x)<=r.rx&&Math.abs(e-r.y)<=r.ry)return s}}function Lm(i,t,e,n,s){return Math.max(14,(e?23:i?t?105:86:40)+Math.min(19,Math.max(0,n))-Math.max(0,s)*13)}function gd(i){return"iron-breakneck-v28-time-"+i}const ml=i=>{const t=Math.round(i*10);return Math.floor(t/600)+":"+(t%600/10).toFixed(1).padStart(4,"0")};class Im{distance=0;carrier=345;time=0;speed=40;closing=-58;kick=0;stall=0;carrierVelocity=98;intercept=!1;charging=!1;surging=!1;tailClock=0;tailWarning=!1;gates=0;hot=0;missed=0;gateIndex=0;guardIndex=-1;waveIndex=0;peak=40;tag=0;leg=0;barrierIndex=0;barrierHits=0;barrierRams=0;barrierClears=0;sonic=!1;tagged=!1;failed=!1;destroyed=!1;escapeAge=0;lastReward="";rewardTime=0;difficulty;constructor(t=0){this.difficulty=Math.max(0,Math.min(2,t))}get gap(){return Math.max(22,this.carrier-this.distance)}get carrierSpeed(){return this.carrierVelocity}get maxGap(){return[1750,1580,1450][this.difficulty]}get remaining(){return Math.max(0,ol-this.carrier)}get ready(){return this.intercept&&this.gap<=64}get result(){return this.destroyed?"destroyed":this.failed?"escaped":this.tagged?"intercepted":"racing"}get progress(){return Math.min(1,this.distance/t0)}get escapeProgress(){return Math.min(1,this.carrier/ol)}reward(t,e){this.kick=Math.min(19,Math.max(this.kick,e)),this.lastReward=t,this.rewardTime=1.25}impact(t=!1){this.stall=Math.max(this.stall,t?2.6:1.55),this.kick=0,this.tag=0}step(t,e,n,s){const r={};if(this.tagged||this.failed||this.destroyed||(t=Math.max(0,Math.min(.1,t)),!t))return r;this.time+=t,this.rewardTime=Math.max(0,this.rewardTime-t),this.kick=Math.max(0,this.kick-t*7),this.stall=Math.max(0,this.stall-t),this.speed=e,this.peak=Math.max(this.peak,e),this.distance+=e*t,!this.intercept&&this.distance>=Kh&&(this.intercept=!0,r.intercept=!0,this.tailClock=0);const a=this.time%12,c=!this.intercept&&a>=7.6&&a<9.4,l=!this.intercept&&a>=9.4;c&&!this.charging&&(r.charge=!0),l&&!this.surging&&(r.surge=!0),this.charging=c,this.surging=l;const h=270+180*Math.min(1,this.distance/Kh),f=this.intercept?[47,51,55][this.difficulty]:[98,100,103][this.difficulty],d=this.intercept?a>=10?15:0:l?22:c?5:0,p=this.carrier,u=!this.intercept&&this.carrier-this.distance<h+70?Math.max(f+d,e+7):f+d;if(this.carrier=Math.max(this.carrier+u*t,this.distance+(this.intercept?22:h)),this.carrierVelocity=(this.carrier-p)/t,this.closing=e-this.carrierVelocity,this.gateIndex<Hi.length&&this.distance>=Hi[this.gateIndex]){const g=Pm(this.gateIndex,n,s);this.gateIndex++,g?(this.gates++,g==="hot"&&this.hot++,r.gate=g):(this.missed++,r.gate="miss")}if(this.barrierIndex<pl.length&&this.distance>=pl[this.barrierIndex]){const g=df(this.barrierIndex++,this.time,this.difficulty);r.barrier=Math.abs(n-g.x)<=g.half-.6?"clear":"contact"}this.waveIndex<md.length&&this.distance>=md[this.waveIndex]&&(r.wave=this.waveIndex++);let m=0;for(let g=1;g<Na.length;g++)this.distance>=Na[g].at&&(m=g);if(m!==this.leg&&(this.leg=m,r.leg=m),e>=86&&!this.sonic?(this.sonic=!0,r.sonic=!0):e<74&&(this.sonic=!1),this.intercept&&this.gap<=320){this.tailClock+=t;const g=[5.1,4.5,3.9][this.difficulty];this.tailClock>=g-1.1&&!this.tailWarning&&(this.tailWarning=!0,r.tailCue=!0),this.tailClock>=g&&(this.tailClock=0,this.tailWarning=!1,r.tailFire=!0)}else this.tailClock=0,this.tailWarning=!1;return this.ready&&e>=65&&Math.abs(n)<=6.5&&Math.abs(s-7)<=3.6?this.tag+=t:this.tag=Math.max(0,this.tag-t*2.5),this.carrier>=ol||this.gap>this.maxGap?(this.failed=!0,r.failed=!0):this.tag>=e0&&(this.tagged=!0,r.tagged=!0),r}grade(t){return t?this.time<93&&this.hot>=4&&this.barrierHits===0?"S":this.time<108&&this.gates>=5?"A":this.time<135?"B":"C":"D"}}const pf="180",Dm=0,vd=1,Um=2,mf=1,Nm=2,ps=3,As=0,Gn=1,ke=2,Ws=0,_o=1,yn=2,xd=3,_d=4,Fm=5,dr=100,Om=101,zm=102,km=103,Bm=104,Hm=200,Gm=201,Vm=202,Wm=203,Zh=204,Jh=205,Xm=206,jm=207,qm=208,Ym=209,Km=210,Zm=211,Jm=212,$m=213,Qm=214,$h=0,Qh=1,tu=2,Ao=3,eu=4,nu=5,iu=6,su=7,n0=0,tg=1,eg=2,Xs=0,ng=1,ig=2,sg=3,i0=4,rg=5,og=6,ag=7,s0=300,Ro=301,Co=302,ru=303,ou=304,Nl=306,Fa=1e3,yr=1001,au=1002,di=1003,cg=1004,yc=1005,Mi=1006,Ql=1007,Vs=1008,lg=1008,ns=1009,r0=1010,o0=1011,Oa=1012,gf=1013,Pr=1014,Yi=1015,Fr=1016,vf=1017,xf=1018,za=1020,a0=35902,c0=35899,l0=1021,h0=1022,Gi=1023,ka=1026,Ba=1027,_f=1028,yf=1029,u0=1030,Mf=1031,Sf=1033,al=33776,cl=33777,ll=33778,hl=33779,cu=35840,lu=35841,hu=35842,uu=35843,fu=36196,du=37492,pu=37496,mu=37808,gu=37809,vu=37810,xu=37811,_u=37812,yu=37813,Mu=37814,Su=37815,bu=37816,wu=37817,Eu=37818,Tu=37819,Au=37820,Ru=37821,Cu=36492,Pu=36494,Lu=36495,Iu=36283,Du=36284,Uu=36285,Nu=36286,hg=3200,ug=3201,f0=0,fg=1,Hs="",qn="srgb",Po="srgb-linear",gl="linear",Ue="srgb",Hr=7680,yd=519,dg=512,pg=513,mg=514,d0=515,gg=516,vg=517,xg=518,_g=519,Fu=35044,Rs=35048,Md="300 es",Ki=2e3,vl=2001;class Wo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sd=1234567;const ba=Math.PI/180,Ha=180/Math.PI;function ts(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function bf(i,t){return(i%t+t)%t}function yg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mg(i,t,e){return i!==t?(e-i)/(t-i):0}function wa(i,t,e){return(1-e)*i+e*t}function Sg(i,t,e,n){return wa(i,t,1-Math.exp(-e*n))}function bg(i,t=1){return t-Math.abs(bf(i,t*2)-t)}function wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ag(i,t){return i+Math.random()*(t-i)}function Rg(i){return i*(.5-Math.random())}function Cg(i){i!==void 0&&(Sd=i);let t=Sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pg(i){return i*ba}function Lg(i){return i*Ha}function Ig(i){return(i&i-1)===0&&i!==0}function Dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ug(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ng(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),u=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*u,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*u,a*l);break;case"ZYZ":i.set(c*u,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const kt={DEG2RAD:ba,RAD2DEG:Ha,generateUUID:ts,clamp:Qt,euclideanModulo:bf,mapLinear:yg,inverseLerp:Mg,lerp:wa,damp:Sg,pingpong:bg,smoothstep:wg,smootherstep:Eg,randInt:Tg,randFloat:Ag,randFloatSpread:Rg,seededRandom:Cg,degToRad:Pg,radToDeg:Lg,isPowerOfTwo:Ig,ceilPowerOfTwo:Dg,floorPowerOfTwo:Ug,setQuaternionFromProperEuler:Ng,normalize:Ce,denormalize:ki};class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ic{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const d=r[o+0],p=r[o+1],u=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=u,t[e+3]=m;return}if(f!==m||c!==d||l!==p||h!==u){let g=1-a;const v=c*d+l*p+h*u+f*m,y=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){const w=Math.sqrt(_),A=Math.atan2(w,v*y);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const x=a*y;if(c=c*g+d*x,l=l*g+p*x,h=h*g+u*x,f=f*g+m*x,g===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],u=r[o+3];return t[e]=a*u+h*f+c*p-l*d,t[e+1]=c*u+h*d+l*f-a*p,t[e+2]=l*u+h*p+a*d-c*f,t[e+3]=h*u-a*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),u=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f-d*p*u;break;case"YXZ":this._x=d*h*f+l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f+d*p*u;break;case"ZXY":this._x=d*h*f-l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f-d*p*u;break;case"ZYX":this._x=d*h*f-l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f+d*p*u;break;case"YZX":this._x=d*h*f+l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f-d*p*u;break;case"XZY":this._x=d*h*f-l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f+d*p*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const th=new T,bd=new ic;class ce{constructor(t,e,n,s,r,o,a,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],u=n[8],m=s[0],g=s[3],v=s[6],y=s[1],_=s[4],x=s[7],w=s[2],A=s[5],C=s[8];return r[0]=o*m+a*y+c*w,r[3]=o*g+a*_+c*A,r[6]=o*v+a*x+c*C,r[1]=l*m+h*y+f*w,r[4]=l*g+h*_+f*A,r[7]=l*v+h*x+f*C,r[2]=d*m+p*y+u*w,r[5]=d*g+p*_+u*A,r[8]=d*v+p*x+u*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,p=l*r-o*c,u=e*f+n*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/u;return t[0]=f*m,t[1]=(s*l-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=d*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=p*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(eh.makeScale(t,e)),this}rotate(t){return this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eh=new ce;function p0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fg(){const i=xl("canvas");return i.style.display="block",i}const wd={};function Ga(i){i in wd||(wd[i]=!0,console.warn(i))}function Og(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ed=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zg(){const i={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?gl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ga("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ga("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Po]:{primaries:t,whitePoint:n,transfer:gl,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}const Se=zg();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gr;class kg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=xl("canvas")),Gr.width=t.width,Gr.height=t.height;const s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bg=0;class wf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nh(s[o].image)):r.push(nh(s[o]))}else r=nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hg=0;const ih=new T;class In extends Wo{constructor(t=In.DEFAULT_IMAGE,e=In.DEFAULT_MAPPING,n=yr,s=yr,r=Mi,o=Vs,a=Gi,c=ns,l=In.DEFAULT_ANISOTROPY,h=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ts(),this.name="",this.source=new wf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==s0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case yr:t.x=t.x<0?0:1;break;case au:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case yr:t.y=t.y<0?0:1;break;case au:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=s0;In.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],u=c[9],m=c[2],g=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(u+g)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(p+1)/2,w=(v+1)/2,A=(h+d)/4,C=(f+m)/4,P=(u+g)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=C/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-u)*(g-u)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-u)/y,this.y=(f-m)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gg extends Wo{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new In(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new wf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends Gg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class m0 extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vg extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Or{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(t.matrixWorld),this.union(Mc)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jo),Sc.subVectors(this.max,Jo),Vr.subVectors(t.a,Jo),Wr.subVectors(t.b,Jo),Xr.subVectors(t.c,Jo),Is.subVectors(Wr,Vr),Ds.subVectors(Xr,Wr),ir.subVectors(Vr,Xr);let e=[0,-Is.z,Is.y,0,-Ds.z,Ds.y,0,-ir.z,ir.y,Is.z,0,-Is.x,Ds.z,0,-Ds.x,ir.z,0,-ir.x,-Is.y,Is.x,0,-Ds.y,Ds.x,0,-ir.y,ir.x,0];return!sh(e,Vr,Wr,Xr,Sc)||(e=[1,0,0,0,1,0,0,0,1],!sh(e,Vr,Wr,Xr,Sc))?!1:(bc.crossVectors(Is,Ds),e=[bc.x,bc.y,bc.z],sh(e,Vr,Wr,Xr,Sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const cs=[new T,new T,new T,new T,new T,new T,new T,new T],Ci=new T,Mc=new Or,Vr=new T,Wr=new T,Xr=new T,Is=new T,Ds=new T,ir=new T,Jo=new T,Sc=new T,bc=new T,sr=new T;function sh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);const a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=t.dot(sr),l=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Wg=new Or,$o=new T,rh=new T;class $s{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);const e=$o.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(rh)),this.expandByPoint($o.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ls=new T,oh=new T,wc=new T,Us=new T,ah=new T,Ec=new T,ch=new T;class sc{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oh.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Us.copy(this.origin).sub(oh);const r=t.distanceTo(e)*.5,o=-this.direction.dot(wc),a=Us.dot(this.direction),c=-Us.dot(wc),l=Us.lengthSq(),h=Math.abs(1-o*o);let f,d,p,u;if(h>0)if(f=o*c-a,d=o*a-c,u=r*h,f>=0)if(d>=-u)if(d<=u){const m=1/h;f*=m,d*=m,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-u?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=u?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oh).addScaledVector(wc,d),p}intersectSphere(t,e){ls.subVectors(t.center,this.origin);const n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){ah.subVectors(e,t),Ec.subVectors(n,t),ch.crossVectors(ah,Ec);let o=this.direction.dot(ch),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,t);const c=a*this.direction.dot(Ec.crossVectors(Us,Ec));if(c<0)return null;const l=a*this.direction.dot(ah.cross(Us));if(l<0||c+l>o)return null;const h=-a*Us.dot(ch);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,h,f,d,p,u,m,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,p,u,m,g)}set(t,e,n,s,r,o,a,c,l,h,f,d,p,u,m,g){const v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=c,v[2]=l,v[6]=h,v[10]=f,v[14]=d,v[3]=p,v[7]=u,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/jr.setFromMatrixColumn(t,0).length(),r=1/jr.setFromMatrixColumn(t,1).length(),o=1/jr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*f,u=a*h,m=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+u*l,e[5]=d-m*l,e[9]=-a*c,e[2]=m-d*l,e[6]=u+p*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,p=c*f,u=l*h,m=l*f;e[0]=d+m*a,e[4]=u*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-u,e[6]=m+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,p=c*f,u=l*h,m=l*f;e[0]=d-m*a,e[4]=-o*f,e[8]=u+p*a,e[1]=p+u*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,p=o*f,u=a*h,m=a*f;e[0]=c*h,e[4]=u*l-p,e[8]=d*l+m,e[1]=c*f,e[5]=m*l+d,e[9]=p*l-u,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,u=a*c,m=a*l;e[0]=c*h,e[4]=m-d*f,e[8]=u*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+u,e[10]=d-m*f}else if(t.order==="XZY"){const d=o*c,p=o*l,u=a*c,m=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+m,e[5]=o*h,e[9]=p*f-u,e[2]=u*f-p,e[6]=a*h,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xg,t,jg)}lookAt(t,e,n){const s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Ns.crossVectors(n,si),Ns.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ns.crossVectors(n,si)),Ns.normalize(),Tc.crossVectors(si,Ns),s[0]=Ns.x,s[4]=Tc.x,s[8]=si.x,s[1]=Ns.y,s[5]=Tc.y,s[9]=si.y,s[2]=Ns.z,s[6]=Tc.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],u=n[2],m=n[6],g=n[10],v=n[14],y=n[3],_=n[7],x=n[11],w=n[15],A=s[0],C=s[4],P=s[8],M=s[12],b=s[1],L=s[5],D=s[9],O=s[13],K=s[2],B=s[6],V=s[10],Y=s[14],G=s[3],ht=s[7],J=s[11],j=s[15];return r[0]=o*A+a*b+c*K+l*G,r[4]=o*C+a*L+c*B+l*ht,r[8]=o*P+a*D+c*V+l*J,r[12]=o*M+a*O+c*Y+l*j,r[1]=h*A+f*b+d*K+p*G,r[5]=h*C+f*L+d*B+p*ht,r[9]=h*P+f*D+d*V+p*J,r[13]=h*M+f*O+d*Y+p*j,r[2]=u*A+m*b+g*K+v*G,r[6]=u*C+m*L+g*B+v*ht,r[10]=u*P+m*D+g*V+v*J,r[14]=u*M+m*O+g*Y+v*j,r[3]=y*A+_*b+x*K+w*G,r[7]=y*C+_*L+x*B+w*ht,r[11]=y*P+_*D+x*V+w*J,r[15]=y*M+_*O+x*Y+w*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],u=t[3],m=t[7],g=t[11],v=t[15];return u*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*p-n*c*p)+m*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+e*l*f-e*a*p-r*o*f+n*o*p+r*a*h-n*l*h)+v*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],u=t[12],m=t[13],g=t[14],v=t[15],y=f*g*l-m*d*l+m*c*p-a*g*p-f*c*v+a*d*v,_=u*d*l-h*g*l-u*c*p+o*g*p+h*c*v-o*d*v,x=h*m*l-u*f*l+u*a*p-o*m*p-h*a*v+o*f*v,w=u*f*c-h*m*c-u*a*d+o*m*d+h*a*g-o*f*g,A=e*y+n*_+s*x+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=y*C,t[1]=(m*d*r-f*g*r-m*s*p+n*g*p+f*s*v-n*d*v)*C,t[2]=(a*g*r-m*c*r+m*s*l-n*g*l-a*s*v+n*c*v)*C,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*p-n*c*p)*C,t[4]=_*C,t[5]=(h*g*r-u*d*r+u*s*p-e*g*p-h*s*v+e*d*v)*C,t[6]=(u*c*r-o*g*r-u*s*l+e*g*l+o*s*v-e*c*v)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*C,t[8]=x*C,t[9]=(u*f*r-h*m*r-u*n*p+e*m*p+h*n*v-e*f*v)*C,t[10]=(o*m*r-u*a*r+u*n*l-e*m*l-o*n*v+e*a*v)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*p-e*a*p)*C,t[12]=w*C,t[13]=(h*m*s-u*f*s+u*n*d-e*m*d-h*n*g+e*f*g)*C,t[14]=(u*a*s-o*m*s-u*n*c+e*m*c+o*n*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,p=r*h,u=r*f,m=o*h,g=o*f,v=a*f,y=c*l,_=c*h,x=c*f,w=n.x,A=n.y,C=n.z;return s[0]=(1-(m+v))*w,s[1]=(p+x)*w,s[2]=(u-_)*w,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+v))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(u+_)*C,s[9]=(g-y)*C,s[10]=(1-(d+m))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=jr.set(s[0],s[1],s[2]).length();const o=jr.set(s[4],s[5],s[6]).length(),a=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);const l=1/r,h=1/o,f=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ki,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let u,m;if(c)u=r/(o-r),m=o*r/(o-r);else if(a===Ki)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===vl)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ki,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let u,m;if(c)u=1/(o-r),m=o/(o-r);else if(a===Ki)u=-2/(o-r),m=-(o+r)/(o-r);else if(a===vl)u=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const jr=new T,Pi=new _e,Xg=new T(0,0,0),jg=new T(1,1,1),Ns=new T,Tc=new T,si=new T,Ad=new _e,Rd=new ic;class is{constructor(t=0,e=0,n=0,s=is.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class Ef{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qg=0;const Cd=new T,qr=new ic,hs=new _e,Ac=new T,Qo=new T,Yg=new T,Kg=new ic,Pd=new T(1,0,0),Ld=new T(0,1,0),Id=new T(0,0,1),Dd={type:"added"},Zg={type:"removed"},Yr={type:"childadded",child:null},lh={type:"childremoved",child:null};class Oe extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new T,e=new is,n=new ic,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ce}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ac.copy(t):Ac.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Qo,Ac,this.up):hs.lookAt(Ac,Qo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(hs),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),lh.child=t,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new T(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new T,us=new T,hh=new T,fs=new T,Kr=new T,Zr=new T,Ud=new T,uh=new T,fh=new T,dh=new T,ph=new we,mh=new we,gh=new we;class _i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),us.subVectors(n,e),hh.subVectors(t,e);const o=Li.dot(Li),a=Li.dot(us),c=Li.dot(hh),l=us.dot(us),h=us.dot(hh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,p=(l*c-a*h)*d,u=(o*h-a*c)*d;return r.set(1-p-u,u,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,n),gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),us.subVectors(t,e),Li.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Li.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Kr.subVectors(s,n),Zr.subVectors(r,n),uh.subVectors(t,n);const c=Kr.dot(uh),l=Zr.dot(uh);if(c<=0&&l<=0)return e.copy(n);fh.subVectors(t,s);const h=Kr.dot(fh),f=Zr.dot(fh);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Kr,o);dh.subVectors(t,r);const p=Kr.dot(dh),u=Zr.dot(dh);if(u>=0&&p<=u)return e.copy(r);const m=p*l-c*u;if(m<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Zr,a);const g=h*u-p*f;if(g<=0&&f-h>=0&&p-u>=0)return Ud.subVectors(r,s),a=(f-h)/(f-h+(p-u)),e.copy(s).addScaledVector(Ud,a);const v=1/(g+m+d);return o=m*v,a=d*v,e.copy(n).addScaledVector(Kr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function vh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=bf(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vh(o,r,t+1/3),this.g=vh(o,r,t),this.b=vh(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){const n=g0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return Se.workingToColorSpace(An.copy(this),t),Math.round(Qt(An.r*255,0,255))*65536+Math.round(Qt(An.g*255,0,255))*256+Math.round(Qt(An.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(An.copy(this),e);const n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=qn){Se.workingToColorSpace(An.copy(this),t);const e=An.r,n=An.g,s=An.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fs),this.setHSL(Fs.h+t,Fs.s+e,Fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fs),t.getHSL(Rc);const n=wa(Fs.h,Rc.h,e),s=wa(Fs.s,Rc.s,e),r=wa(Fs.l,Rc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Vt;Vt.NAMES=g0;let Jg=0;class Qs extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=_o,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Jh,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(n.blending=this.blending),this.side!==As&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zh&&(n.blendSrc=this.blendSrc),this.blendDst!==Jh&&(n.blendDst=this.blendDst),this.blendEquation!==dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jt extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=n0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rn=new T,Cc=new Q;let $g=0;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fu&&(t.usage=this.usage),t}}class v0 extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class x0 extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qg=0;const xi=new _e,xh=new Oe,Jr=new T,ri=new Or,ta=new Or,gn=new T;class Le extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p0(t)?x0:v0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ri.min,ta.min),ri.expandByPoint(gn),gn.addVectors(ri.max,ta.max),ri.expandByPoint(gn)):(ri.expandByPoint(ta.min),ri.expandByPoint(ta.max))}ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)gn.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(t,l),gn.add(Jr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new T,c[P]=new T;const l=new T,h=new T,f=new T,d=new Q,p=new Q,u=new Q,m=new T,g=new T;function v(P,M,b){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),u.fromBufferAttribute(r,b),h.sub(l),f.sub(l),p.sub(d),u.sub(d);const L=1/(p.x*u.y-u.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(u.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-u.x).multiplyScalar(L),a[P].add(m),a[M].add(m),a[b].add(m),c[P].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,M=y.length;P<M;++P){const b=y[P],L=b.start,D=b.count;for(let O=L,K=L+D;O<K;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new T,x=new T,w=new T,A=new T;function C(P){w.fromBufferAttribute(s,P),A.copy(w);const M=a[P];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(A,M);const L=x.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,M=y.length;P<M;++P){const b=y[P],L=b.start,D=b.count;for(let O=L,K=L+D;O<K;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,f=new T;if(t)for(let d=0,p=t.count;d<p;d+=3){const u=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,u),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let p=0,u=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*h;for(let v=0;v<h;v++)d[u++]=l[p++]}return new wn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nd=new _e,rr=new sc,Pc=new $s,Fd=new T,Lc=new T,Ic=new T,Dc=new T,_h=new T,Uc=new T,Od=new T,Nc=new T;class St extends Oe{constructor(t=new Le,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Uc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(_h.fromBufferAttribute(f,t),o?Uc.addScaledVector(_h,h):Uc.addScaledVector(_h.sub(e),h))}e.add(Uc)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Pc.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Pc,Fd)===null||rr.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,m=d.length;u<m;u++){const g=d[u],v=o[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,w=_;x<w;x+=3){const A=a.getX(x),C=a.getX(x+1),P=a.getX(x+2);s=Fc(this,v,t,n,l,h,f,A,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const u=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=u,v=m;g<v;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Fc(this,o,t,n,l,h,f,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let u=0,m=d.length;u<m;u++){const g=d[u],v=o[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,w=_;x<w;x+=3){const A=x,C=x+1,P=x+2;s=Fc(this,v,t,n,l,h,f,A,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const u=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=u,v=m;g<v;g+=3){const y=g,_=g+1,x=g+2;s=Fc(this,o,t,n,l,h,f,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function t1(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===As,a),c===null)return null;Nc.copy(a),Nc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Nc);return l<e.near||l>e.far?null:{distance:l,point:Nc.clone(),object:i}}function Fc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Lc),i.getVertexPosition(c,Ic),i.getVertexPosition(l,Dc);const h=t1(i,t,e,n,Lc,Ic,Dc,Od);if(h){const f=new T;_i.getBarycoord(Od,Lc,Ic,Dc,f),s&&(h.uv=_i.getInterpolatedAttribute(s,a,c,l,f,new Q)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,c,l,f,new Q)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,c,l,f,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new T,materialIndex:0};_i.getNormal(Lc,Ic,Dc,d.normal),h.face=d,h.barycoord=f}return h}class de extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,p=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function u(m,g,v,y,_,x,w,A,C,P,M){const b=x/C,L=w/P,D=x/2,O=w/2,K=A/2,B=C+1,V=P+1;let Y=0,G=0;const ht=new T;for(let J=0;J<V;J++){const j=J*L-O;for(let yt=0;yt<B;yt++){const Wt=yt*b-D;ht[m]=Wt*y,ht[g]=j*_,ht[v]=K,l.push(ht.x,ht.y,ht.z),ht[m]=0,ht[g]=0,ht[v]=A>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(yt/C),f.push(1-J/P),Y+=1}}for(let J=0;J<P;J++)for(let j=0;j<C;j++){const yt=d+j+B*J,Wt=d+j+B*(J+1),ue=d+(j+1)+B*(J+1),re=d+(j+1)+B*J;c.push(yt,Wt,re),c.push(Wt,ue,re),G+=6}a.addGroup(p,G,M),p+=G,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){const t={};for(let e=0;e<i.length;e++){const n=Lo(i[e]);for(const s in n)t[s]=n[s]}return t}function e1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const n1={clone:Lo,merge:On};var i1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lo(t.uniforms),this.uniformsGroups=e1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class y0 extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Os=new T,zd=new Q,kd=new Q;class li extends y0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,zd,kd),e.subVectors(kd,zd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $r=-90,Qr=1;class r1 extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new li($r,Qr,t,e);s.layers=this.layers,this.add(s);const r=new li($r,Qr,t,e);r.layers=this.layers,this.add(r);const o=new li($r,Qr,t,e);o.layers=this.layers,this.add(o);const a=new li($r,Qr,t,e);a.layers=this.layers,this.add(a);const c=new li($r,Qr,t,e);c.layers=this.layers,this.add(c);const l=new li($r,Qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class M0 extends In{constructor(t=[],e=Ro,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class o1 extends Cs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new M0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Ws});r.uniforms.tEquirect.value=e;const o=new St(s,r),a=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Mi),new r1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class jt extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a1={type:"move"};class yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,n),v=this._getHandJoint(l,m);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,u=.005;l.inputState.pinching&&d>p+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Tf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new Tf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class S0 extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class c1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fn=new T;class _l{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ki(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _l(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class b0 extends Qs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let to;const ea=new T,eo=new T,no=new T,io=new Q,na=new Q,w0=new _e,Oc=new T,ia=new T,zc=new T,Bd=new Q,Mh=new Q,Hd=new Q;class l1 extends Oe{constructor(t=new b0){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new c1(e,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new _l(n,3,0,!1)),to.setAttribute("uv",new _l(n,2,3,!1))}this.geometry=to,this.material=t,this.center=new Q(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),w0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;kc(Oc.set(-.5,-.5,0),no,o,eo,s,r),kc(ia.set(.5,-.5,0),no,o,eo,s,r),kc(zc.set(.5,.5,0),no,o,eo,s,r),Bd.set(0,0),Mh.set(1,0),Hd.set(1,1);let a=t.ray.intersectTriangle(Oc,ia,zc,!1,ea);if(a===null&&(kc(ia.set(-.5,.5,0),no,o,eo,s,r),Mh.set(0,1),a=t.ray.intersectTriangle(Oc,zc,ia,!1,ea),a===null))return;const c=t.ray.origin.distanceTo(ea);c<t.near||c>t.far||e.push({distance:c,point:ea.clone(),uv:_i.getInterpolation(ea,Oc,ia,zc,Bd,Mh,Hd,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function kc(i,t,e,n,s,r){io.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(na.x=r*io.x-s*io.y,na.y=s*io.x+r*io.y):na.copy(io),i.copy(t),i.x+=na.x,i.y+=na.y,i.applyMatrix4(w0)}class Af extends In{constructor(t=null,e=1,n=1,s,r,o,a,c,l=di,h=di,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Va extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const so=new _e,Gd=new _e,Bc=[],Vd=new Or,h1=new _e,sa=new St,ra=new $s;class En extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Or),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),Vd.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(Vd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),ra.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),t.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),Gd.multiplyMatrices(n,so),sa.matrixWorld=Gd,sa.raycast(t,Bc);for(let o=0,a=Bc.length;o<a;o++){const c=Bc[o];c.instanceId=r,c.object=this,e.push(c)}Bc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Af(new Float32Array(s*this.count),s,this.count,_f,Yi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sh=new T,u1=new T,f1=new ce;class Bs{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sh.subVectors(n,e).cross(u1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||f1.getNormalMatrix(t),s=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new $s,d1=new Q(.5,.5),Hc=new T;class Rf{constructor(t=new Bs,e=new Bs,n=new Bs,s=new Bs,r=new Bs,o=new Bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ki,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],u=r[8],m=r[9],g=r[10],v=r[11],y=r[12],_=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-o,p-h,v-u,w-y).normalize(),s[1].setComponents(l+o,p+h,v+u,w+y).normalize(),s[2].setComponents(l+a,p+f,v+m,w+_).normalize(),s[3].setComponents(l-a,p-f,v-m,w-_).normalize(),n)s[4].setComponents(c,d,g,x).normalize(),s[5].setComponents(l-c,p-d,v-g,w-x).normalize();else if(s[4].setComponents(l-c,p-d,v-g,w-x).normalize(),e===Ki)s[5].setComponents(l+c,p+d,v+g,w+x).normalize();else if(e===vl)s[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);const e=d1.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class E0 extends Qs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yl=new T,Ml=new T,Wd=new _e,oa=new sc,Gc=new $s,bh=new T,Xd=new T;class p1 extends Oe{constructor(t=new Le,e=new E0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yl.fromBufferAttribute(e,s-1),Ml.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yl.distanceTo(Ml);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,t.ray.intersectsSphere(Gc)===!1)return;Wd.copy(s).invert(),oa.copy(t.ray).applyMatrix4(Wd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let m=p,g=u-1;m<g;m+=l){const v=h.getX(m),y=h.getX(m+1),_=Vc(this,t,oa,c,v,y,m);_&&e.push(_)}if(this.isLineLoop){const m=h.getX(u-1),g=h.getX(p),v=Vc(this,t,oa,c,m,g,u-1);v&&e.push(v)}}else{const p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=p,g=u-1;m<g;m+=l){const v=Vc(this,t,oa,c,m,m+1,m);v&&e.push(v)}if(this.isLineLoop){const m=Vc(this,t,oa,c,u-1,p,u-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vc(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),Ml.fromBufferAttribute(a,r),e.distanceSqToSegment(yl,Ml,bh,Xd)>n)return;bh.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(bh);if(!(l<t.near||l>t.far))return{distance:l,point:Xd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const jd=new T,qd=new T;class m1 extends p1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)jd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jd.distanceTo(qd);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class T0 extends Qs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yd=new _e,Ou=new sc,Wc=new $s,Xc=new T;class g1 extends Oe{constructor(t=new Le,e=new T0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,t.ray.intersectsSphere(Wc)===!1)return;Yd.copy(s).invert(),Ou.copy(t.ray).applyMatrix4(Yd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let u=d,m=p;u<m;u++){const g=l.getX(u);Xc.fromBufferAttribute(f,g),Kd(Xc,g,c,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let u=d,m=p;u<m;u++)Xc.fromBufferAttribute(f,u),Kd(Xc,u,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kd(i,t,e,n,s,r,o){const a=Ou.distanceSqToPoint(i);if(a<e){const c=new T;Ou.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Cf extends In{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pf extends In{constructor(t,e,n=Pr,s,r,o,a=di,c=di,l,h=ka,f=1){if(h!==ka&&h!==Ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class A0 extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Sl extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new T,h=new Q;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ye extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],p=[];let u=0;const m=[],g=n/2;let v=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function y(){const x=new T,w=new T;let A=0;const C=(e-t)/n;for(let P=0;P<=r;P++){const M=[],b=P/r,L=b*(e-t)+t;for(let D=0;D<=s;D++){const O=D/s,K=O*c+a,B=Math.sin(K),V=Math.cos(K);w.x=L*B,w.y=-b*n+g,w.z=L*V,f.push(w.x,w.y,w.z),x.set(B,C,V).normalize(),d.push(x.x,x.y,x.z),p.push(O,1-b),M.push(u++)}m.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){const b=m[M][P],L=m[M+1][P],D=m[M+1][P+1],O=m[M][P+1];(t>0||M!==0)&&(h.push(b,L,O),A+=3),(e>0||M!==r-1)&&(h.push(L,D,O),A+=3)}l.addGroup(v,A,0),v+=A}function _(x){const w=u,A=new Q,C=new T;let P=0;const M=x===!0?t:e,b=x===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),u++;const L=u;for(let D=0;D<=s;D++){const K=D/s*c+a,B=Math.cos(K),V=Math.sin(K);C.x=M*V,C.y=g*b,C.z=M*B,f.push(C.x,C.y,C.z),d.push(0,b,0),A.x=B*.5+.5,A.y=V*.5*b+.5,p.push(A.x,A.y),u++}for(let D=0;D<s;D++){const O=w+D,K=L+D;x===!0?h.push(K,K+1,O):h.push(K+1,K,O),P+=3}l.addGroup(v,P,x===!0?1:2),v+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fl extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Fl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rc extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new T,x=new T,w=new T;for(let A=0;A<e.length;A+=3)p(e[A+0],_),p(e[A+1],x),p(e[A+2],w),c(_,x,w,y)}function c(y,_,x,w){const A=w+1,C=[];for(let P=0;P<=A;P++){C[P]=[];const M=y.clone().lerp(x,P/A),b=_.clone().lerp(x,P/A),L=A-P;for(let D=0;D<=L;D++)D===0&&P===A?C[P][D]=M:C[P][D]=M.clone().lerp(b,D/L)}for(let P=0;P<A;P++)for(let M=0;M<2*(A-P)-1;M++){const b=Math.floor(M/2);M%2===0?(d(C[P][b+1]),d(C[P+1][b]),d(C[P][b])):(d(C[P][b+1]),d(C[P+1][b+1]),d(C[P+1][b]))}}function l(y){const _=new T;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const y=new T;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=g(y)/2/Math.PI+.5,w=v(y)/Math.PI+.5;o.push(x,1-w)}u(),f()}function f(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],w=o[y+4],A=Math.max(_,x,w),C=Math.min(_,x,w);A>.9&&C<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function u(){const y=new T,_=new T,x=new T,w=new T,A=new Q,C=new Q,P=new Q;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),A.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),w.copy(y).add(_).add(x).divideScalar(3);const L=g(w);m(A,b+0,y,L),m(C,b+2,_,L),m(P,b+4,x,L)}}function m(y,_,x,w){w<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function v(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.vertices,t.indices,t.radius,t.details)}}class oc extends rc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oc(t.radius,t.detail)}}class rs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Q:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new T,s=[],r=[],o=[],a=new T,c=new _e;for(let p=0;p<=t;p++){const u=p/t;s[p]=this.getTangentAt(u,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const u=Math.acos(Qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,u))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let u=1;u<=t;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Lf extends rs{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Q){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*f+this.aX,l=d*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class v1 extends Lf{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function If(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const jc=new T,wh=new If,Eh=new If,Th=new If;class R0 extends rs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(jc.subVectors(s[0],s[1]).add(s[0]),l=jc);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(l.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);m<1e-4&&(m=1),u<1e-4&&(u=m),g<1e-4&&(g=m),wh.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,u,m,g),Eh.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,u,m,g),Th.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,u,m,g)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Eh.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Th.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(wh.calc(c),Eh.calc(c),Th.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zd(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function x1(i,t){const e=1-i;return e*e*t}function _1(i,t){return 2*(1-i)*i*t}function y1(i,t){return i*i*t}function Ea(i,t,e,n){return x1(i,t)+_1(i,e)+y1(i,n)}function M1(i,t){const e=1-i;return e*e*e*t}function S1(i,t){const e=1-i;return 3*e*e*i*t}function b1(i,t){return 3*(1-i)*i*i*t}function w1(i,t){return i*i*i*t}function Ta(i,t,e,n,s){return M1(i,t)+S1(i,e)+b1(i,n)+w1(i,s)}class C0 extends rs{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E1 extends rs{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y),Ta(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class P0 extends rs{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class T1 extends rs{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L0 extends rs{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I0 extends rs{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y),Ea(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D0 extends rs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Zd(a,c.x,l.x,h.x,f.x),Zd(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Q().fromArray(s))}return this}}var bl=Object.freeze({__proto__:null,ArcCurve:v1,CatmullRomCurve3:R0,CubicBezierCurve:C0,CubicBezierCurve3:E1,EllipseCurve:Lf,LineCurve:P0,LineCurve3:T1,QuadraticBezierCurve:L0,QuadraticBezierCurve3:I0,SplineCurve:D0});class A1 extends rs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new bl[s.type]().fromJSON(s))}return this}}class Jd extends A1{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new P0(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new L0(this.currentPoint.clone(),new Q(t,e),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new C0(this.currentPoint.clone(),new Q(t,e),new Q(n,s),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new D0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Lf(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ac extends Jd{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Jd().fromJSON(s))}return this}}function R1(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=U0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=D1(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const p=i[d],u=i[d+1];p<a&&(a=p),u<c&&(c=u),p>h&&(h=p),u>f&&(f=u)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Wa(r,o,e,a,c,l,0),o}function U0(i,t,e,n,s){let r;if(s===W1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=$d(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$d(o/n|0,i[o],i[o+1],r);return r&&Io(r,r.next)&&(ja(r),r=r.next),r}function Lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Io(e,e.next)||tn(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&z1(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?P1(i,n,s,r):C1(i)){t.push(c.i,i.i,l.i),ja(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=L1(Lr(i),t),Wa(i,t,e,n,s,r,2)):o===2&&I1(i,t,e,n,s,r):Wa(Lr(i),t,e,n,s,r,1);break}}}function C1(i){const t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l);let u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=d&&u.y>=f&&u.y<=p&&da(s,a,r,c,o,l,u.x,u.y)&&tn(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function P1(i,t,e,n){const s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,p=Math.min(a,c,l),u=Math.min(h,f,d),m=Math.max(a,c,l),g=Math.max(h,f,d),v=zu(p,u,t,e,n),y=zu(m,g,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=v&&x&&x.z<=y;){if(_.x>=p&&_.x<=m&&_.y>=u&&_.y<=g&&_!==s&&_!==o&&da(a,h,c,f,l,d,_.x,_.y)&&tn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=m&&x.y>=u&&x.y<=g&&x!==s&&x!==o&&da(a,h,c,f,l,d,x.x,x.y)&&tn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=m&&_.y>=u&&_.y<=g&&_!==s&&_!==o&&da(a,h,c,f,l,d,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=m&&x.y>=u&&x.y<=g&&x!==s&&x!==o&&da(a,h,c,f,l,d,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function L1(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Io(n,s)&&F0(n,e,e.next,s)&&Xa(n,s)&&Xa(s,n)&&(t.push(n.i,e.i,s.i),ja(e),ja(e.next),e=i=s),e=e.next}while(e!==i);return Lr(e)}function I1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&H1(o,a)){let c=O0(o,a);o=Lr(o,o.next),c=Lr(c,c.next),Wa(o,t,e,n,s,r,0),Wa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function D1(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=U0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(B1(l))}s.sort(U1);for(let r=0;r<s.length;r++)e=N1(s[r],e);return e}function U1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function N1(i,t){const e=F1(i,t);if(!e)return t;const n=O0(e,i);return Lr(n,n.next),Lr(e,e.next)}function F1(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Io(i,e))return e;do{if(Io(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&N0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Xa(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&O1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function O1(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function z1(i,t,e,n){let s=i;do s.z===0&&(s.z=zu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function N0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function da(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&N0(i,t,e,n,s,r,o,a)}function H1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!G1(i,t)&&(Xa(i,t)&&Xa(t,i)&&V1(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Io(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Io(i,t){return i.x===t.x&&i.y===t.y}function F0(i,t,e,n){const s=Yc(tn(i,t,e)),r=Yc(tn(i,t,n)),o=Yc(tn(e,n,i)),a=Yc(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&qc(i,e,t)||r===0&&qc(i,n,t)||o===0&&qc(e,i,n)||a===0&&qc(e,t,n))}function qc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yc(i){return i>0?1:i<0?-1:0}function G1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&F0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xa(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function V1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function O0(i,t){const e=ku(i.i,i.x,i.y),n=ku(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $d(i,t,e,n){const s=ku(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ku(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class X1{static triangulate(t,e,n=2){return R1(t,e,n)}}class Mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Qd(t),tp(n,t);let o=t.length;e.forEach(Qd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,tp(n,e[c]);const a=X1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Qd(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Xo extends Le{constructor(t=new ac([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const v=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:j1;let _,x=!1,w,A,C,P;v&&(_=v.getSpacedPoints(h),x=!0,d=!1,w=v.computeFrenetFrames(h,!1),A=new T,C=new T,P=new T),d||(g=0,p=0,u=0,m=0);const M=a.extractPoints(l);let b=M.shape;const L=M.holes;if(!Mr.isClockWise(b)){b=b.reverse();for(let ct=0,rt=L.length;ct<rt;ct++){const nt=L[ct];Mr.isClockWise(nt)&&(L[ct]=nt.reverse())}}function O(ct){const nt=10000000000000001e-36;let et=ct[0];for(let vt=1;vt<=ct.length;vt++){const lt=vt%ct.length,xt=ct[lt],ie=xt.x-et.x,te=xt.y-et.y,R=ie*ie+te*te,S=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(et.x),Math.abs(et.y)),k=nt*S*S;if(R<=k){ct.splice(lt,1),vt--;continue}et=xt}}O(b),L.forEach(O);const K=L.length,B=b;for(let ct=0;ct<K;ct++){const rt=L[ct];b=b.concat(rt)}function V(ct,rt,nt){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(rt,nt)}const Y=b.length;function G(ct,rt,nt){let et,vt,lt;const xt=ct.x-rt.x,ie=ct.y-rt.y,te=nt.x-ct.x,R=nt.y-ct.y,S=xt*xt+ie*ie,k=xt*R-ie*te;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(S),at=Math.sqrt(te*te+R*R),Z=rt.x-ie/q,Bt=rt.y+xt/q,mt=nt.x-R/at,Ft=nt.y+te/at,Ot=((mt-Z)*R-(Ft-Bt)*te)/(xt*R-ie*te);et=Z+xt*Ot-ct.x,vt=Bt+ie*Ot-ct.y;const ut=et*et+vt*vt;if(ut<=2)return new Q(et,vt);lt=Math.sqrt(ut/2)}else{let q=!1;xt>Number.EPSILON?te>Number.EPSILON&&(q=!0):xt<-Number.EPSILON?te<-Number.EPSILON&&(q=!0):Math.sign(ie)===Math.sign(R)&&(q=!0),q?(et=-ie,vt=xt,lt=Math.sqrt(S)):(et=xt,vt=ie,lt=Math.sqrt(S/2))}return new Q(et/lt,vt/lt)}const ht=[];for(let ct=0,rt=B.length,nt=rt-1,et=ct+1;ct<rt;ct++,nt++,et++)nt===rt&&(nt=0),et===rt&&(et=0),ht[ct]=G(B[ct],B[nt],B[et]);const J=[];let j,yt=ht.concat();for(let ct=0,rt=K;ct<rt;ct++){const nt=L[ct];j=[];for(let et=0,vt=nt.length,lt=vt-1,xt=et+1;et<vt;et++,lt++,xt++)lt===vt&&(lt=0),xt===vt&&(xt=0),j[et]=G(nt[et],nt[lt],nt[xt]);J.push(j),yt=yt.concat(j)}let Wt;if(g===0)Wt=Mr.triangulateShape(B,L);else{const ct=[],rt=[];for(let nt=0;nt<g;nt++){const et=nt/g,vt=p*Math.cos(et*Math.PI/2),lt=u*Math.sin(et*Math.PI/2)+m;for(let xt=0,ie=B.length;xt<ie;xt++){const te=V(B[xt],ht[xt],lt);It(te.x,te.y,-vt),et===0&&ct.push(te)}for(let xt=0,ie=K;xt<ie;xt++){const te=L[xt];j=J[xt];const R=[];for(let S=0,k=te.length;S<k;S++){const q=V(te[S],j[S],lt);It(q.x,q.y,-vt),et===0&&R.push(q)}et===0&&rt.push(R)}}Wt=Mr.triangulateShape(ct,rt)}const ue=Wt.length,re=u+m;for(let ct=0;ct<Y;ct++){const rt=d?V(b[ct],yt[ct],re):b[ct];x?(C.copy(w.normals[0]).multiplyScalar(rt.x),A.copy(w.binormals[0]).multiplyScalar(rt.y),P.copy(_[0]).add(C).add(A),It(P.x,P.y,P.z)):It(rt.x,rt.y,0)}for(let ct=1;ct<=h;ct++)for(let rt=0;rt<Y;rt++){const nt=d?V(b[rt],yt[rt],re):b[rt];x?(C.copy(w.normals[ct]).multiplyScalar(nt.x),A.copy(w.binormals[ct]).multiplyScalar(nt.y),P.copy(_[ct]).add(C).add(A),It(P.x,P.y,P.z)):It(nt.x,nt.y,f/h*ct)}for(let ct=g-1;ct>=0;ct--){const rt=ct/g,nt=p*Math.cos(rt*Math.PI/2),et=u*Math.sin(rt*Math.PI/2)+m;for(let vt=0,lt=B.length;vt<lt;vt++){const xt=V(B[vt],ht[vt],et);It(xt.x,xt.y,f+nt)}for(let vt=0,lt=L.length;vt<lt;vt++){const xt=L[vt];j=J[vt];for(let ie=0,te=xt.length;ie<te;ie++){const R=V(xt[ie],j[ie],et);x?It(R.x,R.y+_[h-1].y,_[h-1].x+nt):It(R.x,R.y,f+nt)}}}$(),st();function $(){const ct=s.length/3;if(d){let rt=0,nt=Y*rt;for(let et=0;et<ue;et++){const vt=Wt[et];Pt(vt[2]+nt,vt[1]+nt,vt[0]+nt)}rt=h+g*2,nt=Y*rt;for(let et=0;et<ue;et++){const vt=Wt[et];Pt(vt[0]+nt,vt[1]+nt,vt[2]+nt)}}else{for(let rt=0;rt<ue;rt++){const nt=Wt[rt];Pt(nt[2],nt[1],nt[0])}for(let rt=0;rt<ue;rt++){const nt=Wt[rt];Pt(nt[0]+Y*h,nt[1]+Y*h,nt[2]+Y*h)}}n.addGroup(ct,s.length/3-ct,0)}function st(){const ct=s.length/3;let rt=0;At(B,rt),rt+=B.length;for(let nt=0,et=L.length;nt<et;nt++){const vt=L[nt];At(vt,rt),rt+=vt.length}n.addGroup(ct,s.length/3-ct,1)}function At(ct,rt){let nt=ct.length;for(;--nt>=0;){const et=nt;let vt=nt-1;vt<0&&(vt=ct.length-1);for(let lt=0,xt=h+g*2;lt<xt;lt++){const ie=Y*lt,te=Y*(lt+1),R=rt+et+ie,S=rt+vt+ie,k=rt+vt+te,q=rt+et+te;me(R,S,k,q)}}}function It(ct,rt,nt){c.push(ct),c.push(rt),c.push(nt)}function Pt(ct,rt,nt){Be(ct),Be(rt),Be(nt);const et=s.length/3,vt=y.generateTopUV(n,s,et-3,et-2,et-1);I(vt[0]),I(vt[1]),I(vt[2])}function me(ct,rt,nt,et){Be(ct),Be(rt),Be(et),Be(rt),Be(nt),Be(et);const vt=s.length/3,lt=y.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);I(lt[0]),I(lt[1]),I(lt[3]),I(lt[1]),I(lt[2]),I(lt[3])}function Be(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function I(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return q1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bl[s.type]().fromJSON(s)),new Xo(n,t.options)}}const j1={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Q(r,o),new Q(a,c),new Q(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],u=t[s*3+2],m=t[r*3],g=t[r*3+1],v=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Q(o,1-c),new Q(l,1-f),new Q(d,1-u),new Q(m,1-v)]:[new Q(a,1-c),new Q(h,1-f),new Q(p,1-u),new Q(g,1-v)]}};function q1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class cc extends rc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cc(t.radius,t.detail)}}class lc extends Le{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new T,d=new Q,p=new T,u=new T,m=new T;let g=0,v=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,v=t[y+1].y-t[y].y,p.x=v*1,p.y=-g,p.z=v*0,m.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[y+1].x-t[y].x,v=t[y+1].y-t[y].y,p.x=v*1,p.y=-g,p.z=v*0,u.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),c.push(p.x,p.y,p.z),m.copy(u)}for(let y=0;y<=e;y++){const _=n+y*h*s,x=Math.sin(_),w=Math.cos(_);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*x,f.y=t[A].y,f.z=t[A].x*w,o.push(f.x,f.y,f.z),d.x=y/e,d.y=A/(t.length-1),a.push(d.x,d.y);const C=c[3*A+0]*x,P=c[3*A+1],M=c[3*A+0]*w;l.push(C,P,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,w=x,A=x+t.length,C=x+t.length+1,P=x+1;r.push(w,A,P),r.push(C,P,A)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lc(t.points,t.segments,t.phiStart,t.phiLength)}}class qa extends rc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qa(t.radius,t.detail)}}class os extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,p=[],u=[],m=[],g=[];for(let v=0;v<h;v++){const y=v*d-o;for(let _=0;_<l;_++){const x=_*f-r;u.push(x,-y,0),m.push(0,0,1),g.push(_/a),g.push(1-v/c)}}for(let v=0;v<c;v++)for(let y=0;y<a;y++){const _=y+l*v,x=y+l*(v+1),w=y+1+l*(v+1),A=y+1+l*v;p.push(_,x,A),p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(m,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.widthSegments,t.heightSegments)}}class ei extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new T,d=new T,p=[],u=[],m=[],g=[];for(let v=0;v<=n;v++){const y=[],_=v/n;let x=0;v===0&&o===0?x=.5/e:v===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const A=w/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+_*a),u.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(A+x,1-_),y.push(l++)}h.push(y)}for(let v=0;v<n;v++)for(let y=0;y<e;y++){const _=h[v][y+1],x=h[v][y],w=h[v+1][y],A=h[v+1][y+1];(v!==0||o>0)&&p.push(_,x,A),(v!==n-1||c<Math.PI)&&p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(m,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pi extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new T,f=new T,d=new T;for(let p=0;p<=n;p++)for(let u=0;u<=s;u++){const m=u/s*r,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(m),f.y=(t+e*Math.cos(g))*Math.sin(m),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(u/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let u=1;u<=s;u++){const m=(s+1)*p+u-1,g=(s+1)*(p-1)+u-1,v=(s+1)*(p-1)+u,y=(s+1)*p+u;o.push(m,g,y),o.push(g,v,y)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Df extends Le{constructor(t=new I0(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,c=new T,l=new Q;let h=new T;const f=[],d=[],p=[],u=[];m(),this.setIndex(u),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function m(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),v()}function g(_){h=t.getPointAt(_/e,h);const x=o.normals[_],w=o.binormals[_];for(let A=0;A<=s;A++){const C=A/s*Math.PI*2,P=Math.sin(C),M=-Math.cos(C);c.x=M*x.x+P*w.x,c.y=M*x.y+P*w.y,c.z=M*x.z+P*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function v(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const w=(s+1)*(_-1)+(x-1),A=(s+1)*_+(x-1),C=(s+1)*_+x,P=(s+1)*(_-1)+x;u.push(w,A,P),u.push(A,C,P)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)l.x=_/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Df(new bl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ve extends Qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=f0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bu extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Y1 extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class K1 extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Uf extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Z1 extends Uf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ah=new _e,ep=new T,np=new T;class z0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=ns,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rf,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ip=new _e,aa=new T,Rh=new T;class J1 extends z0{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),aa.setFromMatrixPosition(t.matrixWorld),n.position.copy(aa),Rh.copy(n.position),Rh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Rh),n.updateMatrixWorld(),s.makeTranslation(-aa.x,-aa.y,-aa.z),ip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip,n.coordinateSystem,n.reversedDepth)}}class Hu extends Uf{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new J1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nf extends y0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $1 extends z0{constructor(){super(new Nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ch extends Uf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new $1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Q1 extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const sp=new _e;class tv{constructor(t,e,n=0,s=1/0){this.ray=new sc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ef,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(rp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(rp),n}}function rp(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Gu(r[o],t,e,!0)}}const op=new T,Kc=new T,ro=new T,oo=new T,Ph=new T,ev=new T,nv=new T;class iv{constructor(t=new T,e=new T){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){op.subVectors(t,this.start),Kc.subVectors(this.end,this.start);const n=Kc.dot(Kc);let r=Kc.dot(op)/n;return e&&(r=Qt(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=ev,n=nv){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,h=t.end;ro.subVectors(l,a),oo.subVectors(h,c),Ph.subVectors(a,c);const f=ro.dot(ro),d=oo.dot(oo),p=oo.dot(Ph);if(f<=s&&d<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(f<=s)r=0,o=p/d,o=Qt(o,0,1);else{const u=ro.dot(Ph);if(d<=s)o=0,r=Qt(-u/f,0,1);else{const m=ro.dot(oo),g=f*d-m*m;g!==0?r=Qt((m*p-u*d)/g,0,1):r=0,o=(m*r+p)/d,o<0?(o=0,r=Qt(-u/f,0,1)):o>1&&(o=1,r=Qt((m-u)/f,0,1))}}return e.copy(a).add(ro.multiplyScalar(r)),n.copy(c).add(oo.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function ap(i,t,e,n){const s=sv(n);switch(e){case l0:return i*t;case _f:return i*t/s.components*s.byteLength;case yf:return i*t/s.components*s.byteLength;case u0:return i*t*2/s.components*s.byteLength;case Mf:return i*t*2/s.components*s.byteLength;case h0:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case Sf:return i*t*4/s.components*s.byteLength;case al:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lu:case uu:return Math.max(i,16)*Math.max(t,8)/4;case cu:case hu:return Math.max(i,8)*Math.max(t,8)/2;case fu:case du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _u:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Su:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Au:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cu:case Pu:case Lu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Iu:case Du:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uu:case Nu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(i){switch(i){case ns:case r0:return{byteLength:1,components:1};case Oa:case o0:case Fr:return{byteLength:2,components:1};case vf:case xf:return{byteLength:2,components:4};case Pr:case gf:case Yi:return{byteLength:4,components:1};case a0:case c0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pf);function k0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rv(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<f.length;p++){const u=f[d],m=f[p];m.start<=u.start+u.count+1?u.count=Math.max(u.count,m.start+m.count-u.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,u=f.length;p<u;p++){const m=f[p];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,av=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_v=`#ifdef USE_IRIDESCENCE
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
#endif`,yv=`#ifdef USE_BUMPMAP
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lv=`vec3 transformedNormal = objectNormal;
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
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qv=`#ifdef USE_GRADIENTMAP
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
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`struct PhysicalMaterial {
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
}`,rx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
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
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
#endif`;const r_=`varying vec2 vUv;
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
}`,c_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l_=`varying vec3 vWorldDirection;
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
}`,v_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,L_=`#define TOON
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
}`,I_=`#define TOON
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:ov,alphahash_pars_fragment:av,alphamap_fragment:cv,alphamap_pars_fragment:lv,alphatest_fragment:hv,alphatest_pars_fragment:uv,aomap_fragment:fv,aomap_pars_fragment:dv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:vv,bsdfs:xv,iridescence_fragment:_v,bumpmap_pars_fragment:yv,clipping_planes_fragment:Mv,clipping_planes_pars_fragment:Sv,clipping_planes_pars_vertex:bv,clipping_planes_vertex:wv,color_fragment:Ev,color_pars_fragment:Tv,color_pars_vertex:Av,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Pv,defaultnormal_vertex:Lv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Dv,emissivemap_fragment:Uv,emissivemap_pars_fragment:Nv,colorspace_fragment:Fv,colorspace_pars_fragment:Ov,envmap_fragment:zv,envmap_common_pars_fragment:kv,envmap_pars_fragment:Bv,envmap_pars_vertex:Hv,envmap_physical_pars_fragment:$v,envmap_vertex:Gv,fog_vertex:Vv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:jv,gradientmap_pars_fragment:qv,lightmap_pars_fragment:Yv,lights_lambert_fragment:Kv,lights_lambert_pars_fragment:Zv,lights_pars_begin:Jv,lights_toon_fragment:Qv,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:vx,morphinstance_vertex:xx,morphcolor_vertex:_x,morphnormal_vertex:yx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Sx,normal_fragment_begin:bx,normal_fragment_maps:wx,normal_pars_fragment:Ex,normal_pars_vertex:Tx,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Ix,opaque_fragment:Dx,packing:Ux,premultiplied_alpha_fragment:Nx,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:zx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:jx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:Kx,specularmap_pars_fragment:Zx,tonemapping_fragment:Jx,tonemapping_pars_fragment:$x,transmission_fragment:Qx,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:c_,cube_vert:l_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distanceRGBA_vert:d_,distanceRGBA_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:v_,linedashed_frag:x_,meshbasic_vert:__,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:b_,meshmatcap_frag:w_,meshnormal_vert:E_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:L_,meshtoon_frag:I_,points_vert:D_,points_frag:U_,shadow_vert:N_,shadow_frag:F_,sprite_vert:O_,sprite_frag:z_},bt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ji={basic:{uniforms:On([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:On([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:On([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:On([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:On([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:On([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:On([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:On([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:On([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:On([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:On([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:On([bt.common,bt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:On([bt.lights,bt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ji.physical={uniforms:On([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Zc={r:0,b:0,g:0},ar=new is,k_=new _e;function B_(i,t,e,n,s,r,o){const a=new Vt(0);let c=r===!0?0:1,l,h,f=null,d=0,p=null;function u(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function m(_){let x=!1;const w=u(_);w===null?v(a,c):w&&w.isColor&&(v(w,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const w=u(x);w&&(w.isCubeTexture||w.mapping===Nl)?(h===void 0&&(h=new St(new de(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Lo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ar.copy(x.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(ar)),h.material.toneMapped=Se.getTransfer(w.colorSpace)!==Ue,(f!==w||d!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new St(new os(2,2),new Mn({name:"BackgroundMaterial",uniforms:Lo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Se.getTransfer(w.colorSpace)!==Ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,d=w.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function v(_,x){_.getRGB(Zc,_0(i)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,v(a,c)},render:m,addToRenderList:g,dispose:y}}function H_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,L,D,O,K){let B=!1;const V=f(O,D,L);r!==V&&(r=V,l(r.object)),B=p(b,O,D,K),B&&u(b,O,D,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(b,L,D,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,L,D){const O=D.wireframe===!0;let K=n[b.id];K===void 0&&(K={},n[b.id]=K);let B=K[L.id];B===void 0&&(B={},K[L.id]=B);let V=B[O];return V===void 0&&(V=d(c()),B[O]=V),V}function d(b){const L=[],D=[],O=[];for(let K=0;K<e;K++)L[K]=0,D[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,L,D,O){const K=r.attributes,B=L.attributes;let V=0;const Y=D.getAttributes();for(const G in Y)if(Y[G].location>=0){const J=K[G];let j=B[G];if(j===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),J===void 0||J.attribute!==j||j&&J.data!==j.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function u(b,L,D,O){const K={},B=L.attributes;let V=0;const Y=D.getAttributes();for(const G in Y)if(Y[G].location>=0){let J=B[G];J===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));const j={};j.attribute=J,J&&J.data&&(j.data=J.data),K[G]=j,V++}r.attributes=K,r.attributesNum=V,r.index=O}function m(){const b=r.newAttributes;for(let L=0,D=b.length;L<D;L++)b[L]=0}function g(b){v(b,0)}function v(b,L){const D=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;D[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),K[b]!==L&&(i.vertexAttribDivisor(b,L),K[b]=L)}function y(){const b=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==b[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function _(b,L,D,O,K,B,V){V===!0?i.vertexAttribIPointer(b,L,D,K,B):i.vertexAttribPointer(b,L,D,O,K,B)}function x(b,L,D,O){m();const K=O.attributes,B=D.getAttributes(),V=L.defaultAttributeValues;for(const Y in B){const G=B[Y];if(G.location>=0){let ht=K[Y];if(ht===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ht!==void 0){const J=ht.normalized,j=ht.itemSize,yt=t.get(ht);if(yt===void 0)continue;const Wt=yt.buffer,ue=yt.type,re=yt.bytesPerElement,$=ue===i.INT||ue===i.UNSIGNED_INT||ht.gpuType===gf;if(ht.isInterleavedBufferAttribute){const st=ht.data,At=st.stride,It=ht.offset;if(st.isInstancedInterleavedBuffer){for(let Pt=0;Pt<G.locationSize;Pt++)v(G.location+Pt,st.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)g(G.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Pt=0;Pt<G.locationSize;Pt++)_(G.location+Pt,j/G.locationSize,ue,J,At*re,(It+j/G.locationSize*Pt)*re,$)}else{if(ht.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)v(G.location+st,ht.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let st=0;st<G.locationSize;st++)g(G.location+st);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let st=0;st<G.locationSize;st++)_(G.location+st,j/G.locationSize,ue,J,j*re,j/G.locationSize*st*re,$)}}else if(V!==void 0){const J=V[Y];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(G.location,J);break;case 3:i.vertexAttrib3fv(G.location,J);break;case 4:i.vertexAttrib4fv(G.location,J);break;default:i.vertexAttrib1fv(G.location,J)}}}}y()}function w(){P();for(const b in n){const L=n[b];for(const D in L){const O=L[D];for(const K in O)h(O[K].object),delete O[K];delete L[D]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const D in L){const O=L[D];for(const K in O)h(O[K].object),delete O[K];delete L[D]}delete n[b.id]}function C(b){for(const L in n){const D=n[L];if(D[b.id]===void 0)continue;const O=D[b.id];for(const K in O)h(O[K].object),delete O[K];delete D[b.id]}}function P(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function G_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let u=0;u<f;u++)p+=h[u];e.update(p,n,1)}function c(l,h,f,d){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<l.length;u++)o(l[u],h[u],d[u]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m]*d[m];e.update(u,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Gi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ns&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yi&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=u>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function W_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Bs,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){const u=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,v=i.get(f);if(!s||u===null||u.length===0||r&&!g)r?h(null):l();else{const y=r?0:n,_=y*4;let x=v.clippingState||null;c.value=x,x=h(u,d,_,p);for(let w=0;w!==_;++w)x[w]=e[w];v.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,u){const m=f!==null?f.length:0;let g=null;if(m!==0){if(g=c.value,u!==!0||g===null){const v=p+m*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<v)&&(g=new Float32Array(v));for(let _=0,x=p;_!==m;++_,x+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function X_(i){let t=new WeakMap;function e(o,a){return a===ru?o.mapping=Ro:a===ou&&(o.mapping=Co),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ru||a===ou)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new o1(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const fo=4,cp=[.125,.215,.35,.446,.526,.582],pr=20,Lh=new Nf,lp=new Vt;let Ih=null,Dh=0,Uh=0,Nh=!1;const ur=(1+Math.sqrt(5))/2,ao=1/ur,hp=[new T(-ur,ao,0),new T(ur,ao,0),new T(-ao,0,ur),new T(ao,0,ur),new T(0,ur,-ao),new T(0,ur,ao),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],j_=new T;class Vu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=j_}=r;Ih=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ih,Dh,Uh),this._renderer.xr.enabled=Nh,t.scissorTest=!1,Jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ro||t.mapping===Co?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ih=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Fr,format:Gi,colorSpace:Po,depthBuffer:!1},s=up(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q_(r)),this._blurMaterial=Y_(r,t,e)}return s}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,Lh)}_sceneToCubeUV(t,e,n,s,r){const c=new li(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(lp),f.toneMapping=Xs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const m=new Jt({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),g=new St(new de,m);let v=!1;const y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,v=!0):(m.color.copy(lp),v=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const w=this._cubeSize;Jc(s,x*w,_>2?w:0,w,w),f.setRenderTarget(s),v&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ro||t.mapping===Co;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Jc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Lh)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hp[(s-r-1)%hp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new St(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,u=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*pr-1),m=r/u,g=isFinite(r)?1+Math.floor(h*m):pr;g>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${pr}`);const v=[];let y=0;for(let C=0;C<pr;++C){const P=C/m,M=Math.exp(-P*P/2);v.push(M),C===0?y+=M:C<g&&(y+=2*M)}for(let C=0;C<v.length;C++)v[C]=v[C]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=v,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=u,d.mipInt.value=_-n;const x=this._sizeLods[s],w=3*x*(s>_-fo?s-_+fo:0),A=4*(this._cubeSize-x);Jc(e,w,A,3*x,2*x),c.setRenderTarget(e),c.render(f,Lh)}}function q_(i){const t=[],e=[],n=[];let s=i;const r=i-fo+1+cp.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-fo?c=cp[o-i+fo-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,u=6,m=3,g=2,v=1,y=new Float32Array(m*u*p),_=new Float32Array(g*u*p),x=new Float32Array(v*u*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,P=A>2?0:-1,M=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(M,m*u*A),_.set(d,g*u*A);const b=[A,A,A,A,A,A];x.set(b,v*u*A)}const w=new Le;w.setAttribute("position",new wn(y,m)),w.setAttribute("uv",new wn(_,g)),w.setAttribute("faceIndex",new wn(x,v)),t.push(w),s>fo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function up(i,t,e){const n=new Cs(i,t,e);return n.texture.mapping=Nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y_(i,t,e){const n=new Float32Array(pr),s=new T(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ff(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function fp(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ff(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function dp(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Ff(){return`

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
	`}function K_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ru||c===ou,h=c===Ro||c===Co;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Vu(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Vu(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ga("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const u in d.attributes)t.remove(d.attributes[u]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(f){const d=[],p=f.index,u=f.attributes.position;let m=0;if(p!==null){const y=p.array;m=p.version;for(let _=0,x=y.length;_<x;_+=3){const w=y[_+0],A=y[_+1],C=y[_+2];d.push(w,A,A,C,C,w)}}else if(u!==void 0){const y=u.array;m=u.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const w=_+0,A=_+1,C=_+2;d.push(w,A,A,C,C,w)}}else return;const g=new(p0(d)?x0:v0)(d,1);g.version=m;const v=r.get(f);v&&t.remove(v),r.set(f,g)}function h(f){const d=r.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function $_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,d*o,u),e.update(p,n,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,u);let g=0;for(let v=0;v<u;v++)g+=p[v];e.update(g,n,1)}function f(d,p,u,m){if(u===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<d.length;v++)l(d[v]/o,p[v],m[v]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,m,0,u);let v=0;for(let y=0;y<u;y++)v+=p[y]*m[y];e.update(v,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Q_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,t,e){const n=new WeakMap,s=new we;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var p=b;d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;u===!0&&(x=1),m===!0&&(x=2),g===!0&&(x=3);let w=a.attributes.position.count*x,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const C=new Float32Array(w*A*4*f),P=new m0(C,w,A,f);P.type=Yi,P.needsUpdate=!0;const M=x*4;for(let L=0;L<f;L++){const D=v[L],O=y[L],K=_[L],B=w*A*4*L;for(let V=0;V<D.count;V++){const Y=V*M;u===!0&&(s.fromBufferAttribute(D,V),C[B+Y+0]=s.x,C[B+Y+1]=s.y,C[B+Y+2]=s.z,C[B+Y+3]=0),m===!0&&(s.fromBufferAttribute(O,V),C[B+Y+4]=s.x,C[B+Y+5]=s.y,C[B+Y+6]=s.z,C[B+Y+7]=0),g===!0&&(s.fromBufferAttribute(K,V),C[B+Y+8]=s.x,C[B+Y+9]=s.y,C[B+Y+10]=s.z,C[B+Y+11]=K.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new Q(w,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];const m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ey(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const B0=new In,pp=new Pf(1,1),H0=new m0,G0=new Vg,V0=new M0,mp=[],gp=[],vp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);function jo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ny(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function sy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function ry(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function oy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),mn(e,n)}}function ay(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),mn(e,n)}}function cy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;vp.set(n),i.uniformMatrix4fv(this.addr,!1,vp),mn(e,n)}}function ly(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function uy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function fy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function dy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function py(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function my(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function gy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function vy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pp.compareFunction=d0,r=pp):r=B0,e.setTexture2D(t||r,s)}function xy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||G0,s)}function _y(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||V0,s)}function yy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||H0,s)}function My(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return fy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}function Sy(i,t){i.uniform1fv(this.addr,t)}function by(i,t){const e=jo(t,this.size,2);i.uniform2fv(this.addr,e)}function wy(i,t){const e=jo(t,this.size,3);i.uniform3fv(this.addr,e)}function Ey(i,t){const e=jo(t,this.size,4);i.uniform4fv(this.addr,e)}function Ty(i,t){const e=jo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ay(i,t){const e=jo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ry(i,t){const e=jo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cy(i,t){i.uniform1iv(this.addr,t)}function Py(i,t){i.uniform2iv(this.addr,t)}function Ly(i,t){i.uniform3iv(this.addr,t)}function Iy(i,t){i.uniform4iv(this.addr,t)}function Dy(i,t){i.uniform1uiv(this.addr,t)}function Uy(i,t){i.uniform2uiv(this.addr,t)}function Ny(i,t){i.uniform3uiv(this.addr,t)}function Fy(i,t){i.uniform4uiv(this.addr,t)}function Oy(i,t,e){const n=this.cache,s=t.length,r=Ol(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||B0,r[o])}function zy(i,t,e){const n=this.cache,s=t.length,r=Ol(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||G0,r[o])}function ky(i,t,e){const n=this.cache,s=t.length,r=Ol(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||V0,r[o])}function By(i,t,e){const n=this.cache,s=t.length,r=Ol(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||H0,r[o])}function Hy(i){switch(i){case 5126:return Sy;case 35664:return by;case 35665:return wy;case 35666:return Ey;case 35674:return Ty;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Iy;case 5125:return Dy;case 36294:return Uy;case 36295:return Ny;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return By}}class Gy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=My(e.type)}}class Vy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hy(e.type)}}class Wy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fh=/(\w+)(\])?(\[|\.)?/g;function yp(i,t){i.seq.push(t),i.map[t.id]=t}function Xy(i,t,e){const n=i.name,s=n.length;for(Fh.lastIndex=0;;){const r=Fh.exec(n),o=Fh.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yp(e,l===void 0?new Gy(a,i,t):new Vy(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Wy(a),yp(e,f)),e=f}}}class ul{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Xy(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Mp(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jy=37297;let qy=0;function Yy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Sp=new ce;function Ky(i){Se._getMatrix(Sp,Se.workingColorSpace,i);const t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case gl:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bp(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yy(i.getShaderSource(t),a)}else return r}function Zy(i,t){const e=Ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jy(i,t){let e;switch(t){case ng:e="Linear";break;case ig:e="Reinhard";break;case sg:e="Cineon";break;case i0:e="ACESFilmic";break;case og:e="AgX";break;case ag:e="Neutral";break;case rg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $c=new T;function $y(){Se.getLuminanceCoefficients($c);const i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function t2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pa(i){return i!==""}function wp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(n2,s2)}const i2=new Map;function s2(i,t){let e=oe[t];if(e===void 0){const n=i2.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wu(e)}const r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(r2,o2)}function o2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function a2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ps&&(t="SHADOWMAP_TYPE_VSM"),t}function c2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ro:case Co:t="ENVMAP_TYPE_CUBE";break;case Nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Co&&(t="ENVMAP_MODE_REFRACTION"),t}function h2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case n0:t="ENVMAP_BLENDING_MULTIPLY";break;case tg:t="ENVMAP_BLENDING_MIX";break;case eg:t="ENVMAP_BLENDING_ADD";break}return t}function u2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function f2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=a2(e),l=c2(e),h=l2(e),f=h2(e),d=u2(e),p=Qy(e),u=t2(r),m=s.createProgram();let g,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(pa).join(`
`),g.length>0&&(g+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(pa).join(`
`),v.length>0&&(v+=`
`)):(g=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),v=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?oe.tonemapping_pars_fragment:"",e.toneMapping!==Xs?Jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Zy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),o=Wu(o),o=wp(o,e),o=Ep(o,e),a=Wu(a),a=wp(a,e),a=Ep(a,e),o=Tp(o),a=Tp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["#define varying in",e.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const _=y+g+o,x=y+v+a,w=Mp(s,s.VERTEX_SHADER,_),A=Mp(s,s.FRAGMENT_SHADER,x);s.attachShader(m,w),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(L){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(w)||"",K=s.getShaderInfoLog(A)||"",B=D.trim(),V=O.trim(),Y=K.trim();let G=!0,ht=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,A);else{const J=bp(s,w,"vertex"),j=bp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+J+`
`+j)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||Y==="")&&(ht=!1);ht&&(L.diagnostics={runnable:G,programLog:B,vertexShader:{log:V,prefix:g},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(w),s.deleteShader(A),P=new ul(s,m),M=e2(s,m)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,jy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}let d2=0;class p2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new m2(t),e.set(t,n)),n}}class m2{constructor(t){this.id=d2++,this.code=t,this.usedTimes=0}}function g2(i,t,e,n,s,r,o){const a=new Ef,c=new p2,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,L,D,O){const K=D.fog,B=O.geometry,V=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),G=Y&&Y.mapping===Nl?Y.image.height:null,ht=u[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,j=J!==void 0?J.length:0;let yt=0;B.morphAttributes.position!==void 0&&(yt=1),B.morphAttributes.normal!==void 0&&(yt=2),B.morphAttributes.color!==void 0&&(yt=3);let Wt,ue,re,$;if(ht){const Ae=ji[ht];Wt=Ae.vertexShader,ue=Ae.fragmentShader}else Wt=M.vertexShader,ue=M.fragmentShader,c.update(M),re=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);const st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,Pt=O.isBatchedMesh===!0,me=!!M.map,Be=!!M.matcap,I=!!Y,ct=!!M.aoMap,rt=!!M.lightMap,nt=!!M.bumpMap,et=!!M.normalMap,vt=!!M.displacementMap,lt=!!M.emissiveMap,xt=!!M.metalnessMap,ie=!!M.roughnessMap,te=M.anisotropy>0,R=M.clearcoat>0,S=M.dispersion>0,k=M.iridescence>0,q=M.sheen>0,at=M.transmission>0,Z=te&&!!M.anisotropyMap,Bt=R&&!!M.clearcoatMap,mt=R&&!!M.clearcoatNormalMap,Ft=R&&!!M.clearcoatRoughnessMap,Ot=k&&!!M.iridescenceMap,ut=k&&!!M.iridescenceThicknessMap,Tt=q&&!!M.sheenColorMap,Zt=q&&!!M.sheenRoughnessMap,Gt=!!M.specularMap,wt=!!M.specularColorMap,ae=!!M.specularIntensityMap,U=at&&!!M.transmissionMap,pt=at&&!!M.thicknessMap,_t=!!M.gradientMap,Lt=!!M.alphaMap,ft=M.alphaTest>0,ot=!!M.alphaHash,zt=!!M.extensions;let se=Xs;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(se=i.toneMapping);const He={shaderID:ht,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:ue,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Po,alphaToCoverage:!!M.alphaToCoverage,map:me,matcap:Be,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:G,aoMap:ct,lightMap:rt,bumpMap:nt,normalMap:et,displacementMap:d&&vt,emissiveMap:lt,normalMapObjectSpace:et&&M.normalMapType===fg,normalMapTangentSpace:et&&M.normalMapType===f0,metalnessMap:xt,roughnessMap:ie,anisotropy:te,anisotropyMap:Z,clearcoat:R,clearcoatMap:Bt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ft,dispersion:S,iridescence:k,iridescenceMap:Ot,iridescenceThicknessMap:ut,sheen:q,sheenColorMap:Tt,sheenRoughnessMap:Zt,specularMap:Gt,specularColorMap:wt,specularIntensityMap:ae,transmission:at,transmissionMap:U,thicknessMap:pt,gradientMap:_t,opaque:M.transparent===!1&&M.blending===_o&&M.alphaToCoverage===!1,alphaMap:Lt,alphaTest:ft,alphaHash:ot,combine:M.combine,mapUv:me&&m(M.map.channel),aoMapUv:ct&&m(M.aoMap.channel),lightMapUv:rt&&m(M.lightMap.channel),bumpMapUv:nt&&m(M.bumpMap.channel),normalMapUv:et&&m(M.normalMap.channel),displacementMapUv:vt&&m(M.displacementMap.channel),emissiveMapUv:lt&&m(M.emissiveMap.channel),metalnessMapUv:xt&&m(M.metalnessMap.channel),roughnessMapUv:ie&&m(M.roughnessMap.channel),anisotropyMapUv:Z&&m(M.anisotropyMap.channel),clearcoatMapUv:Bt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:mt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&m(M.sheenRoughnessMap.channel),specularMapUv:Gt&&m(M.specularMap.channel),specularColorMapUv:wt&&m(M.specularColorMap.channel),specularIntensityMapUv:ae&&m(M.specularIntensityMap.channel),transmissionMapUv:U&&m(M.transmissionMap.channel),thicknessMapUv:pt&&m(M.thicknessMap.channel),alphaMapUv:Lt&&m(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(et||te),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(me||Lt),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&Se.getTransfer(M.map.colorSpace)===Ue,decodeVideoTextureEmissive:lt&&M.emissiveMap.isVideoTexture===!0&&Se.getTransfer(M.emissiveMap.colorSpace)===Ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ke,flipSided:M.side===Gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=u[M.type];let L;if(b){const D=ji[b];L=n1.clone(D.uniforms)}else L=M.uniforms;return L}function w(M,b){let L;for(let D=0,O=h.length;D<O;D++){const K=h[D];if(K.cacheKey===b){L=K,++L.usedTimes;break}}return L===void 0&&(L=new f2(i,b,M,r),h.push(L)),L}function A(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function v2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function x2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,u,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,groupOrder:u,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.groupOrder=u,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function a(f,d,p,u,m,g){const v=o(f,d,p,u,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(f,d,p,u,m,g){const v=o(f,d,p,u,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function l(f,d){e.length>1&&e.sort(f||x2),n.length>1&&n.sort(d||Rp),s.length>1&&s.sort(d||Rp)}function h(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function _2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Cp,i.set(n,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Vt};break;case"SpotLight":e={position:new T,direction:new T,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function M2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let S2=0;function b2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w2(i){const t=new y2,e=M2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new _e,o=new _e;function a(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,u=0,m=0,g=0,v=0,y=0,_=0,x=0,w=0,A=0,C=0;l.sort(b2);for(let M=0,b=l.length;M<b;M++){const L=l[M],D=L.color,O=L.intensity,K=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*O,f+=D.g*O,d+=D.b*O;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],O);C++}else if(L.isDirectionalLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=V,p++}else if(L.isSpotLight){const V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(D).multiplyScalar(O),V.distance=K,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[m]=V;const Y=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,Y.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[m]=Y.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[m]=G,n.spotShadowMap[m]=B,x++}m++}else if(L.isRectAreaLight){const V=t.get(L);V.color.copy(D).multiplyScalar(O),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=V,g++}else if(L.isPointLight){const V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[u]=G,n.pointShadowMap[u]=B,n.pointShadowMatrix[u]=L.shadow.matrix,_++}n.point[u]=V,u++}else if(L.isHemisphereLight){const V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(O),V.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[v]=V,v++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==p||P.pointLength!==u||P.spotLength!==m||P.rectAreaLength!==g||P.hemiLength!==v||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=m,n.rectArea.length=g,n.point.length=u,n.hemi.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=p,P.pointLength=u,P.spotLength=m,P.rectAreaLength=g,P.hemiLength=v,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=C,n.version=S2++)}function c(l,h){let f=0,d=0,p=0,u=0,m=0;const g=h.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){const _=l[v];if(_.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(_.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const x=n.rectArea[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),u++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const x=n.hemi[m];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Pp(i){const t=new w2(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function E2(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Pp(i),t.set(s,[a])):r>=o.length?(a=new Pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const T2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A2=`uniform sampler2D shadow_pass;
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
}`;function R2(i,t,e){let n=new Rf;const s=new Q,r=new Q,o=new we,a=new Y1({depthPacking:ug}),c=new K1,l={},h=e.maxTextureSize,f={[As]:Gn,[Gn]:As,[ke]:ke},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:T2,fragmentShader:A2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const u=new Le;u.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new St(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let v=this.type;this.render=function(A,C,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ws),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=v!==ps&&this.type===ps,K=v===ps&&this.type!==ps;for(let B=0,V=A.length;B<V;B++){const Y=A[B],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ht=G.getFrameExtents();if(s.multiply(ht),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,G.mapSize.y=r.y)),G.map===null||O===!0||K===!0){const j=this.type!==ps?{minFilter:di,magFilter:di}:{};G.map!==null&&G.map.dispose(),G.map=new Cs(s.x,s.y,j),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const J=G.getViewportCount();for(let j=0;j<J;j++){const yt=G.getViewport(j);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),D.viewport(o),G.updateMatrices(Y,j),n=G.getFrustum(),x(C,P,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===ps&&y(G,P),G.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,L)};function y(A,C){const P=t.update(m);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cs(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,m,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,P,p,m,null)}function _(A,C,P,M){let b=null;const L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=P.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const D=b.uuid,O=C.uuid;let K=l[D];K===void 0&&(K={},l[D]=K);let B=K[O];B===void 0&&(B=b.clone(),K[O]=B,C.addEventListener("dispose",w)),b=B}if(b.visible=C.visible,b.wireframe=C.wireframe,M===ps?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:f[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=P}return b}function x(A,C,P,M,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ps)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const O=t.update(A),K=A.material;if(Array.isArray(K)){const B=O.groups;for(let V=0,Y=B.length;V<Y;V++){const G=B[V],ht=K[G.materialIndex];if(ht&&ht.visible){const J=_(A,ht,M,b);A.onBeforeShadow(i,A,C,P,O,J,G),i.renderBufferDirect(P,null,O,J,A,G),A.onAfterShadow(i,A,C,P,O,J,G)}}}else if(K.visible){const B=_(A,K,M,b);A.onBeforeShadow(i,A,C,P,O,B,null),i.renderBufferDirect(P,null,O,B,A,null),A.onAfterShadow(i,A,C,P,O,B,null)}}const D=A.children;for(let O=0,K=D.length;O<K;O++)x(D[O],C,P,M,b)}function w(A){A.target.removeEventListener("dispose",w);for(const P in l){const M=l[P],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const C2={[$h]:Qh,[tu]:iu,[eu]:su,[Ao]:nu,[Qh]:$h,[iu]:tu,[su]:eu,[nu]:Ao};function P2(i,t){function e(){let U=!1;const pt=new we;let _t=null;const Lt=new we(0,0,0,0);return{setMask:function(ft){_t!==ft&&!U&&(i.colorMask(ft,ft,ft,ft),_t=ft)},setLocked:function(ft){U=ft},setClear:function(ft,ot,zt,se,He){He===!0&&(ft*=se,ot*=se,zt*=se),pt.set(ft,ot,zt,se),Lt.equals(pt)===!1&&(i.clearColor(ft,ot,zt,se),Lt.copy(pt))},reset:function(){U=!1,_t=null,Lt.set(-1,0,0,0)}}}function n(){let U=!1,pt=!1,_t=null,Lt=null,ft=null;return{setReversed:function(ot){if(pt!==ot){const zt=t.get("EXT_clip_control");ot?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;const se=ft;ft=null,this.setClear(se)}},getReversed:function(){return pt},setTest:function(ot){ot?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ot){_t!==ot&&!U&&(i.depthMask(ot),_t=ot)},setFunc:function(ot){if(pt&&(ot=C2[ot]),Lt!==ot){switch(ot){case $h:i.depthFunc(i.NEVER);break;case Qh:i.depthFunc(i.ALWAYS);break;case tu:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case eu:i.depthFunc(i.EQUAL);break;case nu:i.depthFunc(i.GEQUAL);break;case iu:i.depthFunc(i.GREATER);break;case su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=ot}},setLocked:function(ot){U=ot},setClear:function(ot){ft!==ot&&(pt&&(ot=1-ot),i.clearDepth(ot),ft=ot)},reset:function(){U=!1,_t=null,Lt=null,ft=null,pt=!1}}}function s(){let U=!1,pt=null,_t=null,Lt=null,ft=null,ot=null,zt=null,se=null,He=null;return{setTest:function(Ae){U||(Ae?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Ae){pt!==Ae&&!U&&(i.stencilMask(Ae),pt=Ae)},setFunc:function(Ae,as,Wi){(_t!==Ae||Lt!==as||ft!==Wi)&&(i.stencilFunc(Ae,as,Wi),_t=Ae,Lt=as,ft=Wi)},setOp:function(Ae,as,Wi){(ot!==Ae||zt!==as||se!==Wi)&&(i.stencilOp(Ae,as,Wi),ot=Ae,zt=as,se=Wi)},setLocked:function(Ae){U=Ae},setClear:function(Ae){He!==Ae&&(i.clearStencil(Ae),He=Ae)},reset:function(){U=!1,pt=null,_t=null,Lt=null,ft=null,ot=null,zt=null,se=null,He=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,p=[],u=null,m=!1,g=null,v=null,y=null,_=null,x=null,w=null,A=null,C=new Vt(0,0,0),P=0,M=!1,b=null,L=null,D=null,O=null,K=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Y=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Y>=2);let ht=null,J={};const j=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Wt=new we().fromArray(j),ue=new we().fromArray(yt);function re(U,pt,_t,Lt){const ft=new Uint8Array(4),ot=i.createTexture();i.bindTexture(U,ot),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<_t;zt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(pt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ot}const $={};$[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Ao),nt(!1),et(vd),st(i.CULL_FACE),ct(Ws);function st(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function It(U,pt){return f[U]!==pt?(i.bindFramebuffer(U,pt),f[U]=pt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Pt(U,pt){let _t=p,Lt=!1;if(U){_t=d.get(pt),_t===void 0&&(_t=[],d.set(pt,_t));const ft=U.textures;if(_t.length!==ft.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,zt=ft.length;ot<zt;ot++)_t[ot]=i.COLOR_ATTACHMENT0+ot;_t.length=ft.length,Lt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(_t)}function me(U){return u!==U?(i.useProgram(U),u=U,!0):!1}const Be={[dr]:i.FUNC_ADD,[Om]:i.FUNC_SUBTRACT,[zm]:i.FUNC_REVERSE_SUBTRACT};Be[km]=i.MIN,Be[Bm]=i.MAX;const I={[Hm]:i.ZERO,[Gm]:i.ONE,[Vm]:i.SRC_COLOR,[Zh]:i.SRC_ALPHA,[Km]:i.SRC_ALPHA_SATURATE,[qm]:i.DST_COLOR,[Xm]:i.DST_ALPHA,[Wm]:i.ONE_MINUS_SRC_COLOR,[Jh]:i.ONE_MINUS_SRC_ALPHA,[Ym]:i.ONE_MINUS_DST_COLOR,[jm]:i.ONE_MINUS_DST_ALPHA,[Zm]:i.CONSTANT_COLOR,[Jm]:i.ONE_MINUS_CONSTANT_COLOR,[$m]:i.CONSTANT_ALPHA,[Qm]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(U,pt,_t,Lt,ft,ot,zt,se,He,Ae){if(U===Ws){m===!0&&(At(i.BLEND),m=!1);return}if(m===!1&&(st(i.BLEND),m=!0),U!==Fm){if(U!==g||Ae!==M){if((v!==dr||x!==dr)&&(i.blendEquation(i.FUNC_ADD),v=dr,x=dr),Ae)switch(U){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case xd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _d:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,w=null,A=null,C.set(0,0,0),P=0,g=U,M=Ae}return}ft=ft||pt,ot=ot||_t,zt=zt||Lt,(pt!==v||ft!==x)&&(i.blendEquationSeparate(Be[pt],Be[ft]),v=pt,x=ft),(_t!==y||Lt!==_||ot!==w||zt!==A)&&(i.blendFuncSeparate(I[_t],I[Lt],I[ot],I[zt]),y=_t,_=Lt,w=ot,A=zt),(se.equals(C)===!1||He!==P)&&(i.blendColor(se.r,se.g,se.b,He),C.copy(se),P=He),g=U,M=!1}function rt(U,pt){U.side===ke?At(i.CULL_FACE):st(i.CULL_FACE);let _t=U.side===Gn;pt&&(_t=!_t),nt(_t),U.blending===_o&&U.transparent===!1?ct(Ws):ct(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Lt=U.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function et(U){U!==Dm?(st(i.CULL_FACE),U!==L&&(U===vd?i.cullFace(i.BACK):U===Um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),L=U}function vt(U){U!==D&&(V&&i.lineWidth(U),D=U)}function lt(U,pt,_t){U?(st(i.POLYGON_OFFSET_FILL),(O!==pt||K!==_t)&&(i.polygonOffset(pt,_t),O=pt,K=_t)):At(i.POLYGON_OFFSET_FILL)}function xt(U){U?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function ie(U){U===void 0&&(U=i.TEXTURE0+B-1),ht!==U&&(i.activeTexture(U),ht=U)}function te(U,pt,_t){_t===void 0&&(ht===null?_t=i.TEXTURE0+B-1:_t=ht);let Lt=J[_t];Lt===void 0&&(Lt={type:void 0,texture:void 0},J[_t]=Lt),(Lt.type!==U||Lt.texture!==pt)&&(ht!==_t&&(i.activeTexture(_t),ht=_t),i.bindTexture(U,pt||$[U]),Lt.type=U,Lt.texture=pt)}function R(){const U=J[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(U){Wt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Wt.copy(U))}function Zt(U){ue.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function Gt(U,pt){let _t=l.get(pt);_t===void 0&&(_t=new WeakMap,l.set(pt,_t));let Lt=_t.get(U);Lt===void 0&&(Lt=i.getUniformBlockIndex(pt,U.name),_t.set(U,Lt))}function wt(U,pt){const Lt=l.get(pt).get(U);c.get(pt)!==Lt&&(i.uniformBlockBinding(pt,Lt,U.__bindingPointIndex),c.set(pt,Lt))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,J={},f={},d=new WeakMap,p=[],u=null,m=!1,g=null,v=null,y=null,_=null,x=null,w=null,A=null,C=new Vt(0,0,0),P=0,M=!1,b=null,L=null,D=null,O=null,K=null,Wt.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:It,drawBuffers:Pt,useProgram:me,setBlending:ct,setMaterial:rt,setFlipSided:nt,setCullFace:et,setLineWidth:vt,setPolygonOffset:lt,setScissorTest:xt,activeTexture:ie,bindTexture:te,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Ot,texImage3D:ut,updateUBOMapping:Gt,uniformBlockBinding:wt,texStorage2D:mt,texStorage3D:Ft,texSubImage2D:q,texSubImage3D:at,compressedTexSubImage2D:Z,compressedTexSubImage3D:Bt,scissor:Tt,viewport:Zt,reset:ae}}function L2(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,S){return p?new OffscreenCanvas(R,S):xl("canvas")}function m(R,S,k){let q=1;const at=te(R);if((at.width>k||at.height>k)&&(q=k/Math.max(at.width,at.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(q*at.width),Bt=Math.floor(q*at.height);f===void 0&&(f=u(Z,Bt));const mt=S?u(Z,Bt):f;return mt.width=Z,mt.height=Bt,mt.getContext("2d").drawImage(R,0,0,Z,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Z+"x"+Bt+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function g(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,k,q,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),S===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){const Bt=at?gl:Se.getTransfer(q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=Bt===Ue?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,S){let k;return R?S===null||S===Pr||S===za?k=i.DEPTH24_STENCIL8:S===Yi?k=i.DEPTH32F_STENCIL8:S===Oa&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pr||S===za?k=i.DEPTH_COMPONENT24:S===Yi?k=i.DEPTH_COMPONENT32F:S===Oa&&(k=i.DEPTH_COMPONENT16),k}function w(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==di&&R.minFilter!==Mi?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),P(S),S.isVideoTexture&&h.delete(S)}function C(R){const S=R.target;S.removeEventListener("dispose",C),b(S)}function P(R){const S=n.get(R);if(S.__webglInit===void 0)return;const k=R.source,q=d.get(k);if(q){const at=q[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(R),Object.keys(q).length===0&&d.delete(k)}n.remove(R)}function M(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const k=R.source,q=d.get(k);delete q[S.__cacheKey],o.memory.textures--}function b(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let at=0;at<S.__webglFramebuffer[q].length;at++)i.deleteFramebuffer(S.__webglFramebuffer[q][at]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=R.textures;for(let q=0,at=k.length;q<at;q++){const Z=n.get(k[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[q])}n.remove(R)}let L=0;function D(){L=0}function O(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function K(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function B(R,S){const k=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,R,S);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function V(R,S){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$(k,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Y(R,S){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$(k,R,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function G(R,S){const k=n.get(R);if(R.version>0&&k.__version!==R.version){st(k,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const ht={[Fa]:i.REPEAT,[yr]:i.CLAMP_TO_EDGE,[au]:i.MIRRORED_REPEAT},J={[di]:i.NEAREST,[cg]:i.NEAREST_MIPMAP_NEAREST,[yc]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[Ql]:i.LINEAR_MIPMAP_NEAREST,[Vs]:i.LINEAR_MIPMAP_LINEAR},j={[dg]:i.NEVER,[_g]:i.ALWAYS,[pg]:i.LESS,[d0]:i.LEQUAL,[mg]:i.EQUAL,[xg]:i.GEQUAL,[gg]:i.GREATER,[vg]:i.NOTEQUAL};function yt(R,S){if(S.type===Yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Mi||S.magFilter===Ql||S.magFilter===yc||S.magFilter===Vs||S.minFilter===Mi||S.minFilter===Ql||S.minFilter===yc||S.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ht[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ht[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ht[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===di||S.minFilter!==yc&&S.minFilter!==Vs||S.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const q=S.source;let at=d.get(q);at===void 0&&(at={},d.set(q,at));const Z=K(S);if(Z!==R.__cacheKey){at[Z]===void 0&&(at[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),at[Z].usedTimes++;const Bt=at[R.__cacheKey];Bt!==void 0&&(at[R.__cacheKey].usedTimes--,Bt.usedTimes===0&&M(S)),R.__cacheKey=Z,R.__webglTexture=at[Z].texture}return k}function ue(R,S,k){return Math.floor(Math.floor(R/k)/S)}function re(R,S,k,q){const Z=R.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,q,S.data);else{Z.sort((ut,Tt)=>ut.start-Tt.start);let Bt=0;for(let ut=1;ut<Z.length;ut++){const Tt=Z[Bt],Zt=Z[ut],Gt=Tt.start+Tt.count,wt=ue(Zt.start,S.width,4),ae=ue(Tt.start,S.width,4);Zt.start<=Gt+1&&wt===ae&&ue(Zt.start+Zt.count-1,S.width,4)===wt?Tt.count=Math.max(Tt.count,Zt.start+Zt.count-Tt.start):(++Bt,Z[Bt]=Zt)}Z.length=Bt+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),Ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ut=0,Tt=Z.length;ut<Tt;ut++){const Zt=Z[ut],Gt=Math.floor(Zt.start/4),wt=Math.ceil(Zt.count/4),ae=Gt%S.width,U=Math.floor(Gt/S.width),pt=wt,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,ae,U,pt,_t,k,q,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function $(R,S,k){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const at=Wt(R,S),Z=S.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+k);const Bt=n.get(Z);if(Z.version!==Bt.__version||at===!0){e.activeTexture(i.TEXTURE0+k);const mt=Se.getPrimaries(Se.workingColorSpace),Ft=S.colorSpace===Hs?null:Se.getPrimaries(S.colorSpace),Ot=S.colorSpace===Hs||mt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ut=m(S.image,!1,s.maxTextureSize);ut=ie(S,ut);const Tt=r.convert(S.format,S.colorSpace),Zt=r.convert(S.type);let Gt=_(S.internalFormat,Tt,Zt,S.colorSpace,S.isVideoTexture);yt(q,S);let wt;const ae=S.mipmaps,U=S.isVideoTexture!==!0,pt=Bt.__version===void 0||at===!0,_t=Z.dataReady,Lt=w(S,ut);if(S.isDepthTexture)Gt=x(S.format===Ba,S.type),pt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Gt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ut.width,ut.height,0,Tt,Zt,null));else if(S.isDataTexture)if(ae.length>0){U&&pt&&e.texStorage2D(i.TEXTURE_2D,Lt,Gt,ae[0].width,ae[0].height);for(let ft=0,ot=ae.length;ft<ot;ft++)wt=ae[ft],U?_t&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,Zt,wt.data):e.texImage2D(i.TEXTURE_2D,ft,Gt,wt.width,wt.height,0,Tt,Zt,wt.data);S.generateMipmaps=!1}else U?(pt&&e.texStorage2D(i.TEXTURE_2D,Lt,Gt,ut.width,ut.height),_t&&re(S,ut,Tt,Zt)):e.texImage2D(i.TEXTURE_2D,0,Gt,ut.width,ut.height,0,Tt,Zt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Gt,ae[0].width,ae[0].height,ut.depth);for(let ft=0,ot=ae.length;ft<ot;ft++)if(wt=ae[ft],S.format!==Gi)if(Tt!==null)if(U){if(_t)if(S.layerUpdates.size>0){const zt=ap(wt.width,wt.height,S.format,S.type);for(const se of S.layerUpdates){const He=wt.data.subarray(se*zt/wt.data.BYTES_PER_ELEMENT,(se+1)*zt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,se,wt.width,wt.height,1,Tt,He)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ut.depth,Tt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Gt,wt.width,wt.height,ut.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ut.depth,Tt,Zt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Gt,wt.width,wt.height,ut.depth,0,Tt,Zt,wt.data)}else{U&&pt&&e.texStorage2D(i.TEXTURE_2D,Lt,Gt,ae[0].width,ae[0].height);for(let ft=0,ot=ae.length;ft<ot;ft++)wt=ae[ft],S.format!==Gi?Tt!==null?U?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Gt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?_t&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,Zt,wt.data):e.texImage2D(i.TEXTURE_2D,ft,Gt,wt.width,wt.height,0,Tt,Zt,wt.data)}else if(S.isDataArrayTexture)if(U){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Gt,ut.width,ut.height,ut.depth),_t)if(S.layerUpdates.size>0){const ft=ap(ut.width,ut.height,S.format,S.type);for(const ot of S.layerUpdates){const zt=ut.data.subarray(ot*ft/ut.data.BYTES_PER_ELEMENT,(ot+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ut.width,ut.height,1,Tt,Zt,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Zt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ut.width,ut.height,ut.depth,0,Tt,Zt,ut.data);else if(S.isData3DTexture)U?(pt&&e.texStorage3D(i.TEXTURE_3D,Lt,Gt,ut.width,ut.height,ut.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Zt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ut.width,ut.height,ut.depth,0,Tt,Zt,ut.data);else if(S.isFramebufferTexture){if(pt)if(U)e.texStorage2D(i.TEXTURE_2D,Lt,Gt,ut.width,ut.height);else{let ft=ut.width,ot=ut.height;for(let zt=0;zt<Lt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Gt,ft,ot,0,Tt,Zt,null),ft>>=1,ot>>=1}}else if(ae.length>0){if(U&&pt){const ft=te(ae[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Gt,ft.width,ft.height)}for(let ft=0,ot=ae.length;ft<ot;ft++)wt=ae[ft],U?_t&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Tt,Zt,wt):e.texImage2D(i.TEXTURE_2D,ft,Gt,Tt,Zt,wt);S.generateMipmaps=!1}else if(U){if(pt){const ft=te(ut);e.texStorage2D(i.TEXTURE_2D,Lt,Gt,ft.width,ft.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Zt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Tt,Zt,ut);g(S)&&v(q),Bt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function st(R,S,k){if(S.image.length!==6)return;const q=Wt(R,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const Z=n.get(at);if(at.version!==Z.__version||q===!0){e.activeTexture(i.TEXTURE0+k);const Bt=Se.getPrimaries(Se.workingColorSpace),mt=S.colorSpace===Hs?null:Se.getPrimaries(S.colorSpace),Ft=S.colorSpace===Hs||Bt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Ot=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!Ot&&!ut?Tt[ot]=m(S.image[ot],!0,s.maxCubemapSize):Tt[ot]=ut?S.image[ot].image:S.image[ot],Tt[ot]=ie(S,Tt[ot]);const Zt=Tt[0],Gt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),ae=_(S.internalFormat,Gt,wt,S.colorSpace),U=S.isVideoTexture!==!0,pt=Z.__version===void 0||q===!0,_t=at.dataReady;let Lt=w(S,Zt);yt(i.TEXTURE_CUBE_MAP,S);let ft;if(Ot){U&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ae,Zt.width,Zt.height);for(let ot=0;ot<6;ot++){ft=Tt[ot].mipmaps;for(let zt=0;zt<ft.length;zt++){const se=ft[zt];S.format!==Gi?Gt!==null?U?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,se.width,se.height,Gt,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,ae,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,se.width,se.height,Gt,wt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,ae,se.width,se.height,0,Gt,wt,se.data)}}}else{if(ft=S.mipmaps,U&&pt){ft.length>0&&Lt++;const ot=te(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ae,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ut){U?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Gt,wt,Tt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ae,Tt[ot].width,Tt[ot].height,0,Gt,wt,Tt[ot].data);for(let zt=0;zt<ft.length;zt++){const He=ft[zt].image[ot].image;U?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,He.width,He.height,Gt,wt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,ae,He.width,He.height,0,Gt,wt,He.data)}}else{U?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Gt,wt,Tt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ae,Gt,wt,Tt[ot]);for(let zt=0;zt<ft.length;zt++){const se=ft[zt];U?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,Gt,wt,se.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,ae,Gt,wt,se.image[ot])}}}g(S)&&v(i.TEXTURE_CUBE_MAP),Z.__version=at.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function At(R,S,k,q,at,Z){const Bt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),Ft=_(k.internalFormat,Bt,mt,k.colorSpace),Ot=n.get(S),ut=n.get(k);if(ut.__renderTarget=S,!Ot.__hasExternalTextures){const Tt=Math.max(1,S.width>>Z),Zt=Math.max(1,S.height>>Z);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Z,Ft,Tt,Zt,S.depth,0,Bt,mt,null):e.texImage2D(at,Z,Ft,Tt,Zt,0,Bt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,at,ut.__webglTexture,0,vt(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,at,ut.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const q=S.depthTexture,at=q&&q.isDepthTexture?q.type:null,Z=x(S.stencilBuffer,at),Bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=vt(S);lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Z,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,R)}else{const q=S.textures;for(let at=0;at<q.length;at++){const Z=q[at],Bt=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),Ft=_(Z.internalFormat,Bt,mt,Z.colorSpace),Ot=vt(S);k&&lt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Ft,S.width,S.height):lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,Ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);const at=q.__webglTexture,Z=vt(S);if(S.depthTexture.format===ka)lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(S.depthTexture.format===Ba)lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function me(R){const S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",at)};q.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?Pt(S.__webglFramebuffer[0],R):Pt(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),It(S.__webglDepthbuffer[q],R,!1);else{const at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Z)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,R,!1);else{const at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(R,S,k){const q=n.get(R);S!==void 0&&At(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&me(R)}function I(R){const S=R.texture,k=n.get(R),q=n.get(S);R.addEventListener("dispose",C);const at=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Bt=at.length>1;if(Bt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let Ft=0;Ft<S.mipmaps.length;Ft++)k.__webglFramebuffer[mt][Ft]=i.createFramebuffer()}else k.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)k.__webglFramebuffer[mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let mt=0,Ft=at.length;mt<Ft;mt++){const Ot=n.get(at[mt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&lt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<at.length;mt++){const Ft=at[mt];k.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);const Ot=r.convert(Ft.format,Ft.colorSpace),ut=r.convert(Ft.type),Tt=_(Ft.internalFormat,Ot,ut,Ft.colorSpace,R.isXRRenderTarget===!0),Zt=vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),It(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),yt(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ft=0;Ft<S.mipmaps.length;Ft++)At(k.__webglFramebuffer[mt][Ft],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ft);else At(k.__webglFramebuffer[mt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(S)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let mt=0,Ft=at.length;mt<Ft;mt++){const Ot=at[mt],ut=n.get(Ot);let Tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ut.__webglTexture),yt(Tt,Ot),At(k.__webglFramebuffer,R,Ot,i.COLOR_ATTACHMENT0+mt,Tt,0),g(Ot)&&v(Tt)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,q.__webglTexture),yt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ft=0;Ft<S.mipmaps.length;Ft++)At(k.__webglFramebuffer[Ft],R,S,i.COLOR_ATTACHMENT0,mt,Ft);else At(k.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,mt,0);g(S)&&v(mt),e.unbindTexture()}R.depthBuffer&&me(R)}function ct(R){const S=R.textures;for(let k=0,q=S.length;k<q;k++){const at=S[k];if(g(at)){const Z=y(R),Bt=n.get(at).__webglTexture;e.bindTexture(Z,Bt),v(Z),e.unbindTexture()}}}const rt=[],nt=[];function et(R){if(R.samples>0){if(lt(R)===!1){const S=R.textures,k=R.width,q=R.height;let at=i.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(R),mt=S.length>1;if(mt)for(let Ot=0;Ot<S.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Ft=R.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ot=0;Ot<S.length;Ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ot]);const ut=n.get(S[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,at,i.NEAREST),c===!0&&(rt.length=0,nt.length=0,rt.push(i.COLOR_ATTACHMENT0+Ot),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(Z),nt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ot=0;Ot<S.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ot]);const ut=n.get(S[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function vt(R){return Math.min(s.maxSamples,R.samples)}function lt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ie(R,S){const k=R.colorSpace,q=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Po&&k!==Hs&&(Se.getTransfer(k)===Ue?(q!==Gi||at!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Be,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=At,this.useMultisampledRTT=lt}function I2(i,t){function e(n,s=Hs){let r;const o=Se.getTransfer(s);if(n===ns)return i.UNSIGNED_BYTE;if(n===vf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===a0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===c0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===r0)return i.BYTE;if(n===o0)return i.SHORT;if(n===Oa)return i.UNSIGNED_SHORT;if(n===gf)return i.INT;if(n===Pr)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===l0)return i.ALPHA;if(n===h0)return i.RGB;if(n===Gi)return i.RGBA;if(n===ka)return i.DEPTH_COMPONENT;if(n===Ba)return i.DEPTH_STENCIL;if(n===_f)return i.RED;if(n===yf)return i.RED_INTEGER;if(n===u0)return i.RG;if(n===Mf)return i.RG_INTEGER;if(n===Sf)return i.RGBA_INTEGER;if(n===al||n===cl||n===ll||n===hl)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cu||n===lu||n===hu||n===uu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fu||n===du||n===pu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fu||n===du)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mu||n===gu||n===vu||n===xu||n===_u||n===yu||n===Mu||n===Su||n===bu||n===wu||n===Eu||n===Tu||n===Au||n===Ru)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_u)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Su)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Au)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ru)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cu||n===Pu||n===Lu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cu)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===Du||n===Uu||n===Nu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===za?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U2=`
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

}`;class N2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new A0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mn({vertexShader:D2,fragmentShader:U2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F2 extends Wo{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,u=null;const m=typeof XRWebGLBinding<"u",g=new N2,v={},y=e.getContextAttributes();let _=null,x=null;const w=[],A=[],C=new Q;let P=null;const M=new li;M.viewport=new we;const b=new li;b.viewport=new we;const L=[M,b],D=new Q1;let O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=w[$];return st===void 0&&(st=new yh,w[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=w[$];return st===void 0&&(st=new yh,w[$]=st),st.getGripSpace()},this.getHand=function($){let st=w[$];return st===void 0&&(st=new yh,w[$]=st),st.getHandSpace()};function B($){const st=A.indexOf($.inputSource);if(st===-1)return;const At=w[st];At!==void 0&&(At.update($.inputSource,$.frame,l||o),At.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<w.length;$++){const st=A[$];st!==null&&(A[$]=null,w[$].disconnect(st))}O=null,K=null,g.reset();for(const $ in v)delete v[$];t.setRenderTarget(_),p=null,d=null,f=null,s=null,x=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,It=null,Pt=null;y.depth&&(Pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Ba:ka,It=y.stencil?za:Pr);const me={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(me),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Cs(d.textureWidth,d.textureHeight,{format:Gi,type:ns,depthTexture:new Pf(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Cs(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y($){for(let st=0;st<$.removed.length;st++){const At=$.removed[st],It=A.indexOf(At);It>=0&&(A[It]=null,w[It].disconnect(At))}for(let st=0;st<$.added.length;st++){const At=$.added[st];let It=A.indexOf(At);if(It===-1){for(let me=0;me<w.length;me++)if(me>=A.length){A.push(At),It=me;break}else if(A[me]===null){A[me]=At,It=me;break}if(It===-1)break}const Pt=w[It];Pt&&Pt.connect(At)}}const G=new T,ht=new T;function J($,st,At){G.setFromMatrixPosition(st.matrixWorld),ht.setFromMatrixPosition(At.matrixWorld);const It=G.distanceTo(ht),Pt=st.projectionMatrix.elements,me=At.projectionMatrix.elements,Be=Pt[14]/(Pt[10]-1),I=Pt[14]/(Pt[10]+1),ct=(Pt[9]+1)/Pt[5],rt=(Pt[9]-1)/Pt[5],nt=(Pt[8]-1)/Pt[0],et=(me[8]+1)/me[0],vt=Be*nt,lt=Be*et,xt=It/(-nt+et),ie=xt*-nt;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ie),$.translateZ(xt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const te=Be+xt,R=I+xt,S=vt-ie,k=lt+(It-ie),q=ct*I/R*te,at=rt*I/R*te;$.projectionMatrix.makePerspective(S,k,q,at,te,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,At=$.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(At=g.depthFar)),D.near=b.near=M.near=st,D.far=b.far=M.far=At,(O!==D.near||K!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,K=D.far),D.layers.mask=$.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const It=$.parent,Pt=D.cameras;j(D,It);for(let me=0;me<Pt.length;me++)j(Pt[me],It);Pt.length===2?J(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),yt($,D,It)};function yt($,st,At){At===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ha*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return v[$]};let Wt=null;function ue($,st){if(h=st.getViewerPose(l||o),u=st,h!==null){const At=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let It=!1;At.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let I=0;I<At.length;I++){const ct=At[I];let rt=null;if(p!==null)rt=p.getViewport(ct);else{const et=f.getViewSubImage(d,ct);rt=et.viewport,I===0&&(t.setRenderTargetTextures(x,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(x))}let nt=L[I];nt===void 0&&(nt=new li,nt.layers.enable(I),nt.viewport=new we,L[I]=nt),nt.matrix.fromArray(ct.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ct.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(rt.x,rt.y,rt.width,rt.height),I===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(nt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=n.getBinding();const I=f.getDepthInformation(At[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Pt&&Pt.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<At.length;I++){const ct=At[I].camera;if(ct){let rt=v[ct];rt||(rt=new A0,v[ct]=rt);const nt=f.getCameraImage(ct);rt.sourceTexture=nt}}}}for(let At=0;At<w.length;At++){const It=A[At],Pt=w[At];It!==null&&Pt!==void 0&&Pt.update(It,st,l||o)}Wt&&Wt($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),u=null}const re=new k0;re.setAnimationLoop(ue),this.setAnimationLoop=function($){Wt=$},this.dispose=function(){}}}const cr=new is,O2=new _e;function z2(i,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,_0(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,y,_,x){v.isMeshBasicMaterial||v.isMeshLambertMaterial?r(g,v):v.isMeshToonMaterial?(r(g,v),f(g,v)):v.isMeshPhongMaterial?(r(g,v),h(g,v)):v.isMeshStandardMaterial?(r(g,v),d(g,v),v.isMeshPhysicalMaterial&&p(g,v,x)):v.isMeshMatcapMaterial?(r(g,v),u(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),m(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?c(g,v,y,_):v.isSpriteMaterial?l(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Gn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Gn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);const y=t.get(v),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,cr.copy(x),cr.x*=-1,cr.y*=-1,cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(cr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function c(g,v,y,_){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*y,g.scale.value=_*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function l(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function f(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function d(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,y){g.ior.value=v.ior,v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Gn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,v){v.matcap&&(g.matcap.value=v.matcap)}function m(g,v){const y=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k2(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=s[y.id];x===void 0&&(u(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const w=_.program;n.updateUBOMapping(y,w);const A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){const _=f();y.__bindingPointIndex=_;const x=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=x.length;A<C;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,b=P.length;M<b;M++){const L=P[M];if(p(L,A,M,w)===!0){const D=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let K=0;for(let B=0;B<O.length;B++){const V=O[B],Y=m(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+K,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,K),K+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,x,w){const A=y.value,C=_+"_"+x;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{const P=w[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return w[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function u(y){const _=y.uniforms;let x=0;const w=16;for(let C=0,P=_.length;C<P;C++){const M=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,L=M.length;b<L;b++){const D=M[b],O=Array.isArray(D.value)?D.value:[D.value];for(let K=0,B=O.length;K<B;K++){const V=O[K],Y=m(V),G=x%w,ht=G%Y.boundary,J=G+ht;x+=ht,J!==0&&w-J<Y.storage&&(x+=w-J),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=Y.storage}}}const A=x%w;return A>0&&(x+=w-A),y.__size=x,y.__cache={},this}function m(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function v(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:v}}class B2{constructor(t={}){const{canvas:e=Fg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const u=new Uint32Array(4),m=new Int32Array(4);let g=null,v=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=qn;let A=0,C=0,P=null,M=-1,b=null;const L=new we,D=new we;let O=null;const K=new Vt(0);let B=0,V=e.width,Y=e.height,G=1,ht=null,J=null;const j=new we(0,0,V,Y),yt=new we(0,0,V,Y);let Wt=!1;const ue=new Rf;let re=!1,$=!1;const st=new _e,At=new T,It=new we,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Be(){return P===null?G:1}let I=n;function ct(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pf}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const F="webgl2";if(I=ct(F,E),I===null)throw ct(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,nt,et,vt,lt,xt,ie,te,R,S,k,q,at,Z,Bt,mt,Ft,Ot,ut,Tt,Zt,Gt,wt,ae;function U(){rt=new Z_(I),rt.init(),Gt=new I2(I,rt),nt=new V_(I,rt,t,Gt),et=new P2(I,rt),nt.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),vt=new Q_(I),lt=new v2,xt=new L2(I,rt,et,lt,nt,Gt,vt),ie=new X_(x),te=new K_(x),R=new rv(I),wt=new H_(I,R),S=new J_(I,R,vt,wt),k=new ey(I,S,R,vt),ut=new ty(I,nt,xt),mt=new W_(lt),q=new g2(x,ie,te,rt,nt,wt,mt),at=new z2(x,lt),Z=new _2,Bt=new E2(rt),Ot=new B_(x,ie,te,et,k,p,c),Ft=new R2(x,k,nt),ae=new k2(I,vt,nt,et),Tt=new G_(I,rt,vt),Zt=new $_(I,rt,vt),vt.programs=q.programs,x.capabilities=nt,x.extensions=rt,x.properties=lt,x.renderLists=Z,x.shadowMap=Ft,x.state=et,x.info=vt}U();const pt=new F2(x,I);this.xr=pt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,Y,!1))},this.getSize=function(E){return E.set(V,Y)},this.setSize=function(E,F,W=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,Y=F,e.width=Math.floor(E*G),e.height=Math.floor(F*G),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*G,Y*G).floor()},this.setDrawingBufferSize=function(E,F,W){V=E,Y=F,G=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,F,W,X){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,F,W,X),et.viewport(L.copy(j).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,F,W,X){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,F,W,X),et.scissor(D.copy(yt).multiplyScalar(G).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){et.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,W=!0){let X=0;if(E){let z=!1;if(P!==null){const dt=P.texture.format;z=dt===Sf||dt===Mf||dt===yf}if(z){const dt=P.texture.type,Et=dt===ns||dt===Pr||dt===Oa||dt===za||dt===vf||dt===xf,Dt=Ot.getClearColor(),Ct=Ot.getClearAlpha(),Kt=Dt.r,$t=Dt.g,qt=Dt.b;Et?(u[0]=Kt,u[1]=$t,u[2]=qt,u[3]=Ct,I.clearBufferuiv(I.COLOR,0,u)):(m[0]=Kt,m[1]=$t,m[2]=qt,m[3]=Ct,I.clearBufferiv(I.COLOR,0,m))}else X|=I.COLOR_BUFFER_BIT}F&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ot.dispose(),Z.dispose(),Bt.dispose(),lt.dispose(),ie.dispose(),te.dispose(),k.dispose(),wt.dispose(),ae.dispose(),q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Wi),pt.removeEventListener("sessionend",ld),er.stop()};function _t(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=vt.autoReset,F=Ft.enabled,W=Ft.autoUpdate,X=Ft.needsUpdate,z=Ft.type;U(),vt.autoReset=E,Ft.enabled=F,Ft.autoUpdate=W,Ft.needsUpdate=X,Ft.type=z}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){const F=E.target;F.removeEventListener("dispose",ot),zt(F)}function zt(E){se(E),lt.remove(E)}function se(E){const F=lt.get(E).programs;F!==void 0&&(F.forEach(function(W){q.releaseProgram(W)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,X,z,dt){F===null&&(F=Pt);const Et=z.isMesh&&z.matrixWorld.determinant()<0,Dt=wm(E,F,W,X,z);et.setMaterial(X,Et);let Ct=W.index,Kt=1;if(X.wireframe===!0){if(Ct=S.getWireframeAttribute(W),Ct===void 0)return;Kt=2}const $t=W.drawRange,qt=W.attributes.position;let ge=$t.start*Kt,Ie=($t.start+$t.count)*Kt;dt!==null&&(ge=Math.max(ge,dt.start*Kt),Ie=Math.min(Ie,(dt.start+dt.count)*Kt)),Ct!==null?(ge=Math.max(ge,0),Ie=Math.min(Ie,Ct.count)):qt!=null&&(ge=Math.max(ge,0),Ie=Math.min(Ie,qt.count));const en=Ie-ge;if(en<0||en===1/0)return;wt.setup(z,X,Dt,W,Ct);let We,ze=Tt;if(Ct!==null&&(We=R.get(Ct),ze=Zt,ze.setIndex(We)),z.isMesh)X.wireframe===!0?(et.setLineWidth(X.wireframeLinewidth*Be()),ze.setMode(I.LINES)):ze.setMode(I.TRIANGLES);else if(z.isLine){let Yt=X.linewidth;Yt===void 0&&(Yt=1),et.setLineWidth(Yt*Be()),z.isLineSegments?ze.setMode(I.LINES):z.isLineLoop?ze.setMode(I.LINE_LOOP):ze.setMode(I.LINE_STRIP)}else z.isPoints?ze.setMode(I.POINTS):z.isSprite&&ze.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ze.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Yt=z._multiDrawStarts,Je=z._multiDrawCounts,Me=z._multiDrawCount,ni=Ct?R.get(Ct).bytesPerElement:1,Br=lt.get(X).currentProgram.getUniforms();for(let ii=0;ii<Me;ii++)Br.setValue(I,"_gl_DrawID",ii),ze.render(Yt[ii]/ni,Je[ii])}else if(z.isInstancedMesh)ze.renderInstances(ge,en,z.count);else if(W.isInstancedBufferGeometry){const Yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Je=Math.min(W.instanceCount,Yt);ze.renderInstances(ge,en,Je)}else ze.render(ge,en)};function He(E,F,W){E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=Gn,E.needsUpdate=!0,_c(E,F,W),E.side=As,E.needsUpdate=!0,_c(E,F,W),E.side=ke):_c(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),v=Bt.get(W),v.init(F),_.push(v),W.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(v.pushLight(z),z.castShadow&&v.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(v.pushLight(z),z.castShadow&&v.pushShadow(z))}),v.setupLights();const X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const dt=z.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){const Dt=dt[Et];He(Dt,W,z),X.add(Dt)}else He(dt,W,z),X.add(dt)}),v=_.pop(),X},this.compileAsync=function(E,F,W=null){const X=this.compile(E,F,W);return new Promise(z=>{function dt(){if(X.forEach(function(Et){lt.get(Et).currentProgram.isReady()&&X.delete(Et)}),X.size===0){z(E);return}setTimeout(dt,10)}rt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ae=null;function as(E){Ae&&Ae(E)}function Wi(){er.stop()}function ld(){er.start()}const er=new k0;er.setAnimationLoop(as),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(E){Ae=E,pt.setAnimationLoop(E),E===null?er.stop():er.start()},pt.addEventListener("sessionstart",Wi),pt.addEventListener("sessionend",ld),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(F),F=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,P),v=Bt.get(E,_.length),v.init(F),_.push(v),st.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ue.setFromProjectionMatrix(st,Ki,F.reversedDepth),$=this.localClippingEnabled,re=mt.init(this.clippingPlanes,$),g=Z.get(E,y.length),g.init(),y.push(g),pt.enabled===!0&&pt.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&Jl(dt,F,-1/0,x.sortObjects)}Jl(E,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ht,J),me=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,me&&Ot.addToRenderList(g,E),this.info.render.frame++,re===!0&&mt.beginShadows();const W=v.state.shadowsArray;Ft.render(W,E,F),re===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(v.setupLights(),F.isArrayCamera){const dt=F.cameras;if(z.length>0)for(let Et=0,Dt=dt.length;Et<Dt;Et++){const Ct=dt[Et];ud(X,z,E,Ct)}me&&Ot.render(E);for(let Et=0,Dt=dt.length;Et<Dt;Et++){const Ct=dt[Et];hd(g,E,Ct,Ct.viewport)}}else z.length>0&&ud(X,z,E,F),me&&Ot.render(E),hd(g,E,F);P!==null&&C===0&&(xt.updateMultisampleRenderTarget(P),xt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,F),wt.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(v=_[_.length-1],re===!0&&mt.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Jl(E,F,W,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ue.intersectsSprite(E)){X&&It.setFromMatrixPosition(E.matrixWorld).applyMatrix4(st);const Et=k.update(E),Dt=E.material;Dt.visible&&g.push(E,Et,Dt,W,It.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ue.intersectsObject(E))){const Et=k.update(E),Dt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),It.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(E.matrixWorld).applyMatrix4(st)),Array.isArray(Dt)){const Ct=Et.groups;for(let Kt=0,$t=Ct.length;Kt<$t;Kt++){const qt=Ct[Kt],ge=Dt[qt.materialIndex];ge&&ge.visible&&g.push(E,Et,ge,W,It.z,qt)}}else Dt.visible&&g.push(E,Et,Dt,W,It.z,null)}}const dt=E.children;for(let Et=0,Dt=dt.length;Et<Dt;Et++)Jl(dt[Et],F,W,X)}function hd(E,F,W,X){const z=E.opaque,dt=E.transmissive,Et=E.transparent;v.setupLightsView(W),re===!0&&mt.setGlobalState(x.clippingPlanes,W),X&&et.viewport(L.copy(X)),z.length>0&&xc(z,F,W),dt.length>0&&xc(dt,F,W),Et.length>0&&xc(Et,F,W),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function ud(E,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[X.id]===void 0&&(v.state.transmissionRenderTarget[X.id]=new Cs(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Fr:ns,minFilter:Vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));const dt=v.state.transmissionRenderTarget[X.id],Et=X.viewport||L;dt.setSize(Et.z*x.transmissionResolutionScale,Et.w*x.transmissionResolutionScale);const Dt=x.getRenderTarget(),Ct=x.getActiveCubeFace(),Kt=x.getActiveMipmapLevel();x.setRenderTarget(dt),x.getClearColor(K),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),me&&Ot.render(W);const $t=x.toneMapping;x.toneMapping=Xs;const qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),re===!0&&mt.setGlobalState(x.clippingPlanes,X),xc(E,W,X),xt.updateMultisampleRenderTarget(dt),xt.updateRenderTargetMipmap(dt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Ie=0,en=F.length;Ie<en;Ie++){const We=F[Ie],ze=We.object,Yt=We.geometry,Je=We.material,Me=We.group;if(Je.side===ke&&ze.layers.test(X.layers)){const ni=Je.side;Je.side=Gn,Je.needsUpdate=!0,fd(ze,W,X,Yt,Je,Me),Je.side=ni,Je.needsUpdate=!0,ge=!0}}ge===!0&&(xt.updateMultisampleRenderTarget(dt),xt.updateRenderTargetMipmap(dt))}x.setRenderTarget(Dt,Ct,Kt),x.setClearColor(K,B),qt!==void 0&&(X.viewport=qt),x.toneMapping=$t}function xc(E,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,dt=E.length;z<dt;z++){const Et=E[z],Dt=Et.object,Ct=Et.geometry,Kt=Et.group;let $t=Et.material;$t.allowOverride===!0&&X!==null&&($t=X),Dt.layers.test(W.layers)&&fd(Dt,F,W,Ct,$t,Kt)}}function fd(E,F,W,X,z,dt){E.onBeforeRender(x,F,W,X,z,dt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(x,F,W,X,E,dt),z.transparent===!0&&z.side===ke&&z.forceSinglePass===!1?(z.side=Gn,z.needsUpdate=!0,x.renderBufferDirect(W,F,X,z,E,dt),z.side=As,z.needsUpdate=!0,x.renderBufferDirect(W,F,X,z,E,dt),z.side=ke):x.renderBufferDirect(W,F,X,z,E,dt),E.onAfterRender(x,F,W,X,z,dt)}function _c(E,F,W){F.isScene!==!0&&(F=Pt);const X=lt.get(E),z=v.state.lights,dt=v.state.shadowsArray,Et=z.state.version,Dt=q.getParameters(E,z.state,dt,F,W),Ct=q.getProgramCacheKey(Dt);let Kt=X.programs;X.environment=E.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(E.isMeshStandardMaterial?te:ie).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",ot),Kt=new Map,X.programs=Kt);let $t=Kt.get(Ct);if($t!==void 0){if(X.currentProgram===$t&&X.lightsStateVersion===Et)return pd(E,Dt),$t}else Dt.uniforms=q.getUniforms(E),E.onBeforeCompile(Dt,x),$t=q.acquireProgram(Dt,Ct),Kt.set(Ct,$t),X.uniforms=Dt.uniforms;const qt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=mt.uniform),pd(E,Dt),X.needsLights=Tm(E),X.lightsStateVersion=Et,X.needsLights&&(qt.ambientLightColor.value=z.state.ambient,qt.lightProbe.value=z.state.probe,qt.directionalLights.value=z.state.directional,qt.directionalLightShadows.value=z.state.directionalShadow,qt.spotLights.value=z.state.spot,qt.spotLightShadows.value=z.state.spotShadow,qt.rectAreaLights.value=z.state.rectArea,qt.ltc_1.value=z.state.rectAreaLTC1,qt.ltc_2.value=z.state.rectAreaLTC2,qt.pointLights.value=z.state.point,qt.pointLightShadows.value=z.state.pointShadow,qt.hemisphereLights.value=z.state.hemi,qt.directionalShadowMap.value=z.state.directionalShadowMap,qt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,qt.spotShadowMap.value=z.state.spotShadowMap,qt.spotLightMatrix.value=z.state.spotLightMatrix,qt.spotLightMap.value=z.state.spotLightMap,qt.pointShadowMap.value=z.state.pointShadowMap,qt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=$t,X.uniformsList=null,$t}function dd(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=ul.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function pd(E,F){const W=lt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function wm(E,F,W,X,z){F.isScene!==!0&&(F=Pt),xt.resetTextureUnits();const dt=F.fog,Et=X.isMeshStandardMaterial?F.environment:null,Dt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Po,Ct=(X.isMeshStandardMaterial?te:ie).get(X.envMap||Et),Kt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),qt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,Ie=!!W.morphAttributes.color;let en=Xs;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(en=x.toneMapping);const We=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ze=We!==void 0?We.length:0,Yt=lt.get(X),Je=v.state.lights;if(re===!0&&($===!0||E!==b)){const Nn=E===b&&X.id===M;mt.setState(X,E,Nn)}let Me=!1;X.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Je.state.version||Yt.outputColorSpace!==Dt||z.isBatchedMesh&&Yt.batching===!1||!z.isBatchedMesh&&Yt.batching===!0||z.isBatchedMesh&&Yt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Yt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Yt.instancing===!1||!z.isInstancedMesh&&Yt.instancing===!0||z.isSkinnedMesh&&Yt.skinning===!1||!z.isSkinnedMesh&&Yt.skinning===!0||z.isInstancedMesh&&Yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Yt.instancingMorph===!1&&z.morphTexture!==null||Yt.envMap!==Ct||X.fog===!0&&Yt.fog!==dt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==mt.numPlanes||Yt.numIntersection!==mt.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==$t||Yt.morphTargets!==qt||Yt.morphNormals!==ge||Yt.morphColors!==Ie||Yt.toneMapping!==en||Yt.morphTargetsCount!==ze)&&(Me=!0):(Me=!0,Yt.__version=X.version);let ni=Yt.currentProgram;Me===!0&&(ni=_c(X,F,z));let Br=!1,ii=!1,Zo=!1;const $e=ni.getUniforms(),gi=Yt.uniforms;if(et.useProgram(ni.program)&&(Br=!0,ii=!0,Zo=!0),X.id!==M&&(M=X.id,ii=!0),Br||b!==E){et.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),$e.setValue(I,"projectionMatrix",E.projectionMatrix),$e.setValue(I,"viewMatrix",E.matrixWorldInverse);const Wn=$e.map.cameraPosition;Wn!==void 0&&Wn.setValue(I,At.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&$e.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&$e.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,ii=!0,Zo=!0)}if(z.isSkinnedMesh){$e.setOptional(I,z,"bindMatrix"),$e.setOptional(I,z,"bindMatrixInverse");const Nn=z.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),$e.setValue(I,"boneTexture",Nn.boneTexture,xt))}z.isBatchedMesh&&($e.setOptional(I,z,"batchingTexture"),$e.setValue(I,"batchingTexture",z._matricesTexture,xt),$e.setOptional(I,z,"batchingIdTexture"),$e.setValue(I,"batchingIdTexture",z._indirectTexture,xt),$e.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&$e.setValue(I,"batchingColorTexture",z._colorsTexture,xt));const vi=W.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&ut.update(z,W,ni),(ii||Yt.receiveShadow!==z.receiveShadow)&&(Yt.receiveShadow=z.receiveShadow,$e.setValue(I,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(gi.envMap.value=Ct,gi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(gi.envMapIntensity.value=F.environmentIntensity),ii&&($e.setValue(I,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&Em(gi,Zo),dt&&X.fog===!0&&at.refreshFogUniforms(gi,dt),at.refreshMaterialUniforms(gi,X,G,Y,v.state.transmissionRenderTarget[E.id]),ul.upload(I,dd(Yt),gi,xt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ul.upload(I,dd(Yt),gi,xt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&$e.setValue(I,"center",z.center),$e.setValue(I,"modelViewMatrix",z.modelViewMatrix),$e.setValue(I,"normalMatrix",z.normalMatrix),$e.setValue(I,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Nn=X.uniformsGroups;for(let Wn=0,$l=Nn.length;Wn<$l;Wn++){const nr=Nn[Wn];ae.update(nr,ni),ae.bind(nr,ni)}}return ni}function Em(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Tm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,W){const X=lt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=F,lt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const W=lt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Am=I.createFramebuffer();this.setRenderTarget=function(E,F=0,W=0){P=E,A=F,C=W;let X=!0,z=null,dt=!1,Et=!1;if(E){const Ct=lt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Ct.__webglFramebuffer===void 0)xt.setupRenderTarget(E);else if(Ct.__hasExternalTextures)xt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(Ct.__boundDepthTexture!==qt){if(qt!==null&&lt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(E)}}const Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Et=!0);const $t=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[F])?z=$t[F][W]:z=$t[F],dt=!0):E.samples>0&&xt.useMultisampledRTT(E)===!1?z=lt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?z=$t[W]:z=$t,L.copy(E.viewport),D.copy(E.scissor),O=E.scissorTest}else L.copy(j).multiplyScalar(G).floor(),D.copy(yt).multiplyScalar(G).floor(),O=Wt;if(W!==0&&(z=Am),et.bindFramebuffer(I.FRAMEBUFFER,z)&&X&&et.drawBuffers(E,z),et.viewport(L),et.scissor(D),et.setScissorTest(O),dt){const Ct=lt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,W)}else if(Et){const Ct=F;for(let Kt=0;Kt<E.textures.length;Kt++){const $t=lt.get(E.textures[Kt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Kt,$t.__webglTexture,W,Ct)}}else if(E!==null&&W!==0){const Ct=lt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(E,F,W,X,z,dt,Et,Dt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct){et.bindFramebuffer(I.FRAMEBUFFER,Ct);try{const Kt=E.textures[Dt],$t=Kt.format,qt=Kt.type;if(!nt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&W>=0&&W<=E.height-z&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Dt),I.readPixels(F,W,X,z,Gt.convert($t),Gt.convert(qt),dt))}finally{const Kt=P!==null?lt.get(P).__webglFramebuffer:null;et.bindFramebuffer(I.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,X,z,dt,Et,Dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct)if(F>=0&&F<=E.width-X&&W>=0&&W<=E.height-z){et.bindFramebuffer(I.FRAMEBUFFER,Ct);const Kt=E.textures[Dt],$t=Kt.format,qt=Kt.type;if(!nt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ge),I.bufferData(I.PIXEL_PACK_BUFFER,dt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Dt),I.readPixels(F,W,X,z,Gt.convert($t),Gt.convert(qt),0);const Ie=P!==null?lt.get(P).__webglFramebuffer:null;et.bindFramebuffer(I.FRAMEBUFFER,Ie);const en=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Og(I,en,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,dt),I.deleteBuffer(ge),I.deleteSync(en),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,W=0){const X=Math.pow(2,-W),z=Math.floor(E.image.width*X),dt=Math.floor(E.image.height*X),Et=F!==null?F.x:0,Dt=F!==null?F.y:0;xt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Et,Dt,z,dt),et.unbindTexture()};const Rm=I.createFramebuffer(),Cm=I.createFramebuffer();this.copyTextureToTexture=function(E,F,W=null,X=null,z=0,dt=null){dt===null&&(z!==0?(Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=z,z=0):dt=0);let Et,Dt,Ct,Kt,$t,qt,ge,Ie,en;const We=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(W!==null)Et=W.max.x-W.min.x,Dt=W.max.y-W.min.y,Ct=W.isBox3?W.max.z-W.min.z:1,Kt=W.min.x,$t=W.min.y,qt=W.isBox3?W.min.z:0;else{const vi=Math.pow(2,-z);Et=Math.floor(We.width*vi),Dt=Math.floor(We.height*vi),E.isDataArrayTexture?Ct=We.depth:E.isData3DTexture?Ct=Math.floor(We.depth*vi):Ct=1,Kt=0,$t=0,qt=0}X!==null?(ge=X.x,Ie=X.y,en=X.z):(ge=0,Ie=0,en=0);const ze=Gt.convert(F.format),Yt=Gt.convert(F.type);let Je;F.isData3DTexture?(xt.setTexture3D(F,0),Je=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(xt.setTexture2DArray(F,0),Je=I.TEXTURE_2D_ARRAY):(xt.setTexture2D(F,0),Je=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Me=I.getParameter(I.UNPACK_ROW_LENGTH),ni=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Br=I.getParameter(I.UNPACK_SKIP_PIXELS),ii=I.getParameter(I.UNPACK_SKIP_ROWS),Zo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,We.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,We.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);const $e=E.isDataArrayTexture||E.isData3DTexture,gi=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const vi=lt.get(E),Nn=lt.get(F),Wn=lt.get(vi.__renderTarget),$l=lt.get(Nn.__renderTarget);et.bindFramebuffer(I.READ_FRAMEBUFFER,Wn.__webglFramebuffer),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let nr=0;nr<Ct;nr++)$e&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,z,qt+nr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(F).__webglTexture,dt,en+nr)),I.blitFramebuffer(Kt,$t,Et,Dt,ge,Ie,Et,Dt,I.DEPTH_BUFFER_BIT,I.NEAREST);et.bindFramebuffer(I.READ_FRAMEBUFFER,null),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||lt.has(E)){const vi=lt.get(E),Nn=lt.get(F);et.bindFramebuffer(I.READ_FRAMEBUFFER,Rm),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,Cm);for(let Wn=0;Wn<Ct;Wn++)$e?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vi.__webglTexture,z,qt+Wn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vi.__webglTexture,z),gi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nn.__webglTexture,dt,en+Wn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nn.__webglTexture,dt),z!==0?I.blitFramebuffer(Kt,$t,Et,Dt,ge,Ie,Et,Dt,I.COLOR_BUFFER_BIT,I.NEAREST):gi?I.copyTexSubImage3D(Je,dt,ge,Ie,en+Wn,Kt,$t,Et,Dt):I.copyTexSubImage2D(Je,dt,ge,Ie,Kt,$t,Et,Dt);et.bindFramebuffer(I.READ_FRAMEBUFFER,null),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gi?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Je,dt,ge,Ie,en,Et,Dt,Ct,ze,Yt,We.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Je,dt,ge,Ie,en,Et,Dt,Ct,ze,We.data):I.texSubImage3D(Je,dt,ge,Ie,en,Et,Dt,Ct,ze,Yt,We):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,dt,ge,Ie,Et,Dt,ze,Yt,We.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,dt,ge,Ie,We.width,We.height,ze,We.data):I.texSubImage2D(I.TEXTURE_2D,dt,ge,Ie,Et,Dt,ze,Yt,We);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ni),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Br),I.pixelStorei(I.UNPACK_SKIP_ROWS,ii),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zo),dt===0&&F.generateMipmaps&&I.generateMipmap(Je),et.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?xt.setTextureCube(E,0):E.isData3DTexture?xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?xt.setTexture2DArray(E,0):xt.setTexture2D(E,0),et.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,et.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}function hc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let u=0;u<p.count;++u)f.push(p.getX(u)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Lp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){const p=[];for(let m=0;m<o[h].length;++m)p.push(o[h][m][d]);const u=Lp(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(u)}}return c}function Lp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new wn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let d=0,p=h.count;d<p;d++)for(let u=0;u<e;u++){const m=h.getComponent(d,u);a.setComponent(d+f,u,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const cn=64,Aa=60,es=cn*Aa,zl=Math.PI*2,Of=i=>Math.min(1,Math.max(0,i));function Ir(i){const t=i/es*zl,e=7.6*Math.sin(t*9)+5.8*Yn(i,29,5),n=Of(.31+.66*Yn(i,17,7)+.39*Math.sin(t*12-2.6)),s=Math.max(22.65+Math.abs(e),26+n*25+Yn(i,44,2)*4+Yn(i,149,12)*1.7),r=-3.25+.72*Math.sin(t*33)+.41*Yn(i,55,8),o=70-36*n+18*Yn(i,27,3)+10*Yn(i,69,8);return{center:e,width:s,floor:r,ridge:o}}function zf(i){const t=i/es*zl;return Math.sin(t*13)*10+Math.sin(t*28+.8)*4+Yn(i,74,6)*2}function Bi(i,t){const e=Ir(i),n=i/es*zl,s=(t-e.center)/e.width,r=Math.abs(t-zf(i));return e.floor+.38*Math.sin(n*93+s*7)+.23*Math.cos(n*57-s*5)+Math.pow(Math.abs(s),4)*.91-1.45*Of((7-r)*.24)}const H2=["approach terrace arch industrial wide bridge trench relay terrace arch","wide industrial relay trench bridge approach terrace arch trench wide","trench arch terrace wide relay industrial bridge terrace wide approach","industrial trench bridge relay terrace arch wide wide terrace bridge","approach arch industrial terrace trench wide bridge relay trench arch","wide relay terrace trench industrial arch approach bridge wide trench"].join(" ").split(" ");function Xu(i){return H2[(i%Aa+Aa)%Aa]}function Yn(i,t,e){const n=i/es*t,s=Math.floor(n),r=n-s;function o(a){const c=Math.sin((a%t+t)%t*48.631+e*91.7)*17561.387;return 2*(c-Math.floor(c))-1}return o(s)+(o(s+1)-o(s))*r*r*(3-2*r)}function G2(i,t){const e=Ir(i),n=e.center+t*e.width,s=[0,3,4.2,2.3,2.5,6.8,7.4,5.1,6.4,12,11,13.5,25],r=[0,.085,.14,.17,.31,.34,.39,.42,.65,.68,.89,.975,1],o=Yn(i,66,t*4),a=i+o*6,c=Math.pow(1-Math.abs(Yn(a,99,t*11)),6),l=Yn(a,44,t*9)*5+o*3+c*5,h=Of(.22+.65*Math.sin(i/es*zl*11+t*1.78)+.43*Yn(i,25,t*5)),f=Math.max(16,e.ridge*(1-h*.74)+Yn(a,102,t*7)*6),d=Bi(i,n);return s.map((p,u)=>{if(!u)return{x:n,y:d};const m=r[u],g=Yn(i,116,t*(u+17));return{x:t*Math.max(22.6,t*n+p+Math.min(1,m*4)*(l+g*1.5+h*9)),y:d+(f-d)*m+Math.min(f*.009,.63)*g}})}const Ip=new Map;function po(i,t){const e=(i%es+es)%es,n=e*2+(t>0?1:0);let s=Ip.get(n);return s||(s=G2(e,t),Ip.set(n,s)),s}function W0(i,t,e){const n=Math.floor(i/4)*4,s=(i-n)/4,r=po(n,e),o=po(n+4,e);let a=r[0].x*(1-s)+o[0].x*s,c=r[0].y*(1-s)+o[0].y*s;for(let l=1;l<r.length;l++)for(let h=l-1;h<=l;h++){const f=r[l].x*(1-s)+o[h].x*s,d=r[l].y*(1-s)+o[h].y*s;if(t<=d&&d>c)return a+(f-a)*Math.max(0,(t-c)/(d-c));a=f,c=d}return a}class le{parts=[];add(t,e,n,s,r,o=0){const a=t.index?t.toNonIndexed():t,c=new Vt(e),l=new Float32Array(a.attributes.position.count*3);for(let h=0;h<l.length;h+=3)c.toArray(l,h);a.setAttribute("color",new wn(l,3)),a.rotateZ(o),a.translate(n,s,r),this.parts.push(a)}beam(t,e,n,s,r,o,a,c=0){this.add(new de(s,r,o),a,t,e,n,c)}pipe(t,e,n,s,r,o,a="y"){const c=new Ye(s,s,r,9);a==="x"&&c.rotateZ(Math.PI/2),a==="z"&&c.rotateX(Math.PI/2),this.add(c,o,t,e,n)}build(t){const e=hc(this.parts);for(const s of this.parts)s.dispose();const n=new St(e,t);return n.castShadow=n.receiveShadow=!0,n}}const hn=3292493,jn=13323042,Oi=15128499,Kn=1514278,Sr=9212817,ju=16741671;function V2(i){const t=new le;for(const e of[-35,-29]){t.beam(0,24.9,e,86,.55,1,jn),t.beam(0,27.4,e,86,.31,.42,hn);for(let n=-10;n<=10;n++)t.beam(n*4,26.1,e,.2,2.6,.34,Sr);for(const n of[-1,1]){t.beam(n*33,19,e,4,49,4,hn),t.beam(n*33,37.5,e,4.3,12,4.3,jn),t.beam(n*33,41,e,4.45,1.4,4.45,Oi);for(let s=0;s<5;s++){const r=7+s*6,o=10+1.8*s;t.beam(n*(33-r/2),25+o/2,e,Math.hypot(r,o),.24,.24,Oi,n*Math.atan2(o,r)),t.beam(n*(33-r),25,e,1,.96,.82,Kn)}}}for(const e of[-1,1])t.beam(e*33,43,-32,5,1.6,11,Kn),t.beam(e*33,44,-32,5.2,.5,11.2,ju);return t.build(i)}function W2(i,t){const e=new jt,n=new le,s=new le;for(const r of[-1,1]){const o=r*35;n.beam(o,13,-21,7,36,10,hn),n.beam(o,1.5,-21,9,13,12,Kn),n.beam(o,28,-21,13,8,14,jn),n.beam(o,32.5,-21,14,1,15,hn),n.beam(o,34.5,-21,11,3,12,Oi),n.beam(o,36,-21,12,.7,13,Kn),n.beam(o,34.6,-14.98,10,1.7,.17,Kn),n.beam(r*29.5,34.6,-21,.16,1.7,11,Kn);for(let c=-3;c<=3;c++)s.beam(o+c*1.36,34.6,-14.84,1.1,.96,.18,16757847),s.beam(r*29.36,34.6,-21+c*1.42,.18,.96,1.1,16757847),n.beam(o+c*1.54,25.6,-13.98,.65,2.4,.18,Oi,-.48);for(let c=0;c<3;c++){const l=o+r*(c*1.7-1.7);n.pipe(l,9,-15,.67,30,c===1?ju:Sr);for(let h=0;h<4;h++)n.pipe(l,4+h*5,-15,.85,.42,Kn);n.pipe(l,24,-32,.67,35,c===1?ju:Sr,"z"),n.pipe(l,15,-49,.67,19,Sr),n.beam(l,24,-15,1.65,1.65,1.65,hn),n.beam(l,24,-49,1.65,1.65,1.65,hn)}n.beam(o,3,-49,9,16,7,hn),n.beam(o,11,-49,10,1,8,jn);const a=r*32;n.pipe(a,15,-47,1.38,7,hn),n.pipe(a,18,-47,1.5,.68,jn),n.pipe(a,18.55,-47,1.49,.4,Kn),n.pipe(a,16.72,-47,1.41,.53,Oi)}for(const r of[-22.2,-19.8]){n.beam(0,29,r,66,.56,.55,Kn),n.beam(0,31.8,r,66,.48,.5,jn);for(let o=-10;o<10;o++)n.beam(3*o+1.5,30.4,r,4.1,.32,.38,hn,o%2?.75:-.75),o%3===0&&s.beam(3*o,29.1,r+.28,1.2,.17,.15,16758380)}return n.pipe(0,31.1,-21,.46,64,Sr,"x"),e.add(n.build(i),s.build(t)),e}class X2{yards=[];wheels=[];lifts=[];beacons=new Jt({color:16730394,toneMapped:!1});constructor(t,e){const n=new Ve({vertexColors:!0,metalness:.34,roughness:.58,flatShading:!0,envMap:e.env.texture,envMapIntensity:.35}),s=new Jt({vertexColors:!0,toneMapped:!1}),r=V2(n),o=W2(n,s),a=new le;for(let u=0;u<16;u++){const m=u*Math.PI/8;a.beam(Math.cos(m)*11,Math.sin(m)*11,0,18,1.5,1.7,u%4===0?jn:hn,m),a.beam(Math.cos(m)*19,Math.sin(m)*19,0,2.4,6.8,3,u%4===0?Oi:jn,m),a.beam(Math.cos(m+.09)*21,Math.sin(m+.09)*21,0,3.8,2.2,3.5,Kn,m+.18),a.beam(Math.cos(m)*13,Math.sin(m)*13,1.1,1.5,2,.56,Oi,m),a.pipe(Math.cos(m)*4,Math.sin(m)*4,3,.26,.7,Sr,"z")}for(const u of[-1,1])a.add(new pi(16,.57,5,48),hn,0,0,u);a.add(new pi(10,.3,5,48),jn,0,0,1),a.pipe(0,0,0,5,6,Kn,"z"),a.pipe(0,0,0,3.2,6.8,jn,"z"),a.pipe(0,0,0,1.85,7.1,hn,"z"),a.pipe(0,0,0,1.22,7.3,Oi,"z");const c=a.build(n),l=new le;for(const u of[-1,1]){l.beam(u*3,20,0,2.1,51,5,hn,-u*.065);for(let m=0;m<7;m++)l.beam(0,m*6,0,10,.64,1,jn,u*.58);l.pipe(u*3.5,17,2.6,.42,44,Sr)}l.beam(0,42,0,10,7,7,Kn),l.beam(0,45.6,0,12,.7,8,Oi),l.beam(0,52,0,.4,13,.4,hn),l.beam(-6.5,43,0,15,3.4,5.4,jn),l.beam(-6.5,38,0,16.5,1.8,3,hn,.66),l.pipe(-13,44,3.8,1.8,8,hn,"z");const h=l.build(n),f=new le;f.beam(0,0,0,8,3,3,jn),f.beam(0,1.7,0,8.4,.62,3.2,Kn),f.beam(0,-1.52,0,7.1,.5,2.6,hn),f.beam(0,1.04,1.5,8,.4,.18,Oi);for(let u=-3;u<=3;u++)f.beam(u,0,1.56,.18,2.9,.13,hn);for(const u of[-1,1]){f.beam(u*2,2.53,0,.42,1.95,.5,Oi,-u*.42),f.beam(u*2.3,3.3,0,1.7,.54,3.5,Kn);for(const m of[-1.2,1.2])f.pipe(u*2.3,3.7,m,.5,.68,jn,"z");f.add(new oc(1.29),hn,u*1.26,1.48,0)}const d=f.build(n),p=new ei(.48,6,4);t.forEach((u,m)=>{const g=Ir(m*cn+41);if(Xu(m)==="bridge"&&u.add(r.clone()),[1,4,8,11,16,18,23,27,30,36,42,45,50,54,58].includes(m)){const v=m%2?-1:1,y=h.clone();y.scale.x=v,y.position.set(v*Math.max(36,g.width+v*g.center-3),0,-49),u.add(y);const _=c.clone();_.position.copy(y.position),_.position.y=44,_.position.z+=8,_.position.x-=v*13,_.rotation.y=-v*.2,_.scale.setScalar(m%3===0?.78:.94),_.userData.spin=v*(.21+.021*m),u.add(_),this.wheels.push(_);const x=new St(p,this.beacons);x.position.set(y.position.x,58.5,-49),u.add(x)}if([1,7,13,18,22,25,33,38,43,47,51,56].includes(m)){this.yards.push(u),u.add(o.clone());const v=d.clone();v.position.set(0,25.5,-21),u.add(v),this.lifts.push(v)}})}update(t,e){for(const n of this.wheels)n.rotation.z+=t*n.userData.spin;this.lifts.forEach((n,s)=>{n.position.x=Math.sin(e*.41+s*2)*28}),this.beacons.color.setHex(e%1.35<.16?16744786:6101521)}}const j2=new Ve({vertexColors:!0,roughness:.48,metalness:.55,flatShading:!0}),q2=new Jt({vertexColors:!0,toneMapped:!1}),Qc=6289407,qu=16759114,Yu=16446952,Ku=1518401,Oh=7439512,zh=10963238,Y2=new Ve({color:731197,roughness:.22,metalness:.75});function kf(i,t){const e=new jt;return e.add(i.build(j2),t.build(q2)),e}function zs(i,t,e,n){const s=new de(i,t,e),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getZ(o)<0&&(r.setX(o,r.getX(o)*n),r.setY(o,r.getY(o)*.67));return s.computeVertexNormals(),s}function kh(i,t,e){const n=new le,s=new le,r=[[-i,-t*.62],[-i*.78,-t],[i*.78,-t],[i,-t*.62],[i,t*.62],[i*.78,t],[-i*.78,t],[-i,t*.62]];for(let o=0;o<8;o++){const a=r[o],c=r[(o+1)%8],l=c[0]-a[0],h=c[1]-a[1],f=(a[0]+c[0])/2,d=(a[1]+c[1])/2,p=Math.atan2(h,l),u=Math.hypot(l,h);n.beam(f,d,0,u+.15,.98,1.65,Ku,p),s.beam(f,d,.86,u+.12,.46,.13,e,p);for(let m=0;m<3;m++)s.beam(a[0]+l*(m+.5)/3,a[1]+h*(m+.5)/3,1.04,.43,.52,.11,Yu,p)}return kf(n,s)}function Dp(){const i=new le,t=new le;i.beam(0,0,0,1,19,2.8,2439239),i.beam(0,8.8,.8,1,.85,1.4,4807015),i.beam(0,-8.8,.8,1,.85,1.4,4807015);for(let e=0;e<5;e++){const n=-7+3.5*e;i.beam(0,n,1.3,.94,2.9,.6,e%2?3426395:2109500),t.beam(0,n+.8,1.66,.9,.14,.08,16726821)}for(let e=0;e<7;e++){const n=-.42+e*.14;t.beam(n,7,1.75,.065,.65,.09,16754503,-.4),t.beam(n,-7,1.75,.065,.65,.09,16754503,-.4)}return kf(i,t)}function K2(){const i=new le,t=new le;i.add(zs(23,5,52,.35),Oh,0,0,-6),i.add(zs(15,6,43,.52),Ku,0,3,-5),i.add(zs(23,.65,46,.45),11579312,0,6,-5),i.beam(0,6.7,-4,4,.9,27,zh);for(const o of[-1,1]){i.add(zs(10,5,35,.58),Ku,o*13,1,-2),i.add(zs(12,1.3,29,.42),Oh,o*16,4,-6),i.add(zs(10,2.2,24,.47),4281705,o*18,-.4,-7),i.add(zs(2,9,11,.6),zh,o*16,7,7,o*.18);for(let a=0;a<5;a++)i.beam(o*12.2,2.4,12-a*4,1.2,1.6,2.5,2440266),t.beam(o*12.9,2.4,12-a*4,.12,.5,1.6,a===0?qu:11525869);for(const a of[o*11,o*16]){i.pipe(a,.5,16.5,2.8,5,4938597,"z"),i.pipe(a,.5,19,2.35,1.1,1185828,"z"),t.pipe(a,.5,19.7,1.78,.32,qu,"z"),t.pipe(a,.5,19.9,1.15,.34,Yu,"z");for(let c=0;c<8;c++){const l=c*Math.PI/4;i.beam(a+Math.cos(l)*2.46,.5+Math.sin(l)*2.46,18.9,.7,.46,1.8,Oh,l)}}for(let a=0;a<6;a++)t.beam(o*(3+a*2.6),5.7,17,.55,.24,.22,a===5?16725273:Yu)}i.beam(0,-2.8,4,12,1.35,22,1054756),i.beam(0,-3.65,8,9,.35,13,4806500);for(let o=0;o<5;o++)i.beam(0,-4,3+o*2.2,9,.22,.58,zh);i.add(zs(5,2.8,13,.7),2309460,0,8.5,-10),t.beam(0,9.2,-4,4.3,.7,.15,10877695);const e=kf(i,t),n=new St(new de(4.2,1.5,5),Y2);n.position.set(0,9.1,-10),e.add(n);const s=new jt;for(const o of[-1,1])for(const a of[11,16]){const c=new St(new Fl(1.6,18,8,1,!0),new Jt({color:16755525,transparent:!0,opacity:.29,blending:yn,depthWrite:!1,side:ke,toneMapped:!1}));c.rotation.x=Math.PI/2,c.position.set(o*a,.5,28),s.add(c)}e.add(s);const r=new jt;for(const o of[-1,1]){const a=new St(new ei(1.4,12,6),new Jt({color:16729139,toneMapped:!1}));a.position.set(o*7,-2.2,18.7),r.add(a)}return e.add(r),{g:e,vents:s,tailLights:r}}class Z2{root=new jt;ship=K2();gates=[kh(8,4.2,Qc),kh(6.5,3.4,qu)];tagRing=kh(6.5,3.6,Qc);bulkhead=new jt;panels=[Dp(),Dp()];aperture=[new St(new de(.38,19,3.2),new Jt({color:Qc,toneMapped:!1})),new St(new de(.38,19,3.2),new Jt({color:Qc,toneMapped:!1}))];nearLights;clouds;matrix=new _e;dummy=new Oe;constructor(t){this.bulkhead.add(...this.panels,...this.aperture),this.bulkhead.visible=!1,this.root.add(this.ship.g,...this.gates,this.tagRing,this.bulkhead),this.nearLights=new En(new de(.1,.1,8),new Jt({color:11004415,transparent:!0,opacity:.44,depthWrite:!1,blending:yn}),56),this.nearLights.frustumCulled=!1,this.root.add(this.nearLights);const e=new Ve({color:8623276,roughness:1,flatShading:!0,transparent:!0,opacity:.62,depthWrite:!1});this.clouds=new En(new cc(1,1),e,38),this.clouds.frustumCulled=!1,this.root.add(this.clouds),t.add(this.root),this.root.visible=!1}update(t,e,n){this.root.visible=!0;const s=this.ship.g,r=Math.max(34,t.gap<250?t.gap:250+Math.sqrt((t.gap-250)*36));s.position.set(Math.sin(t.time*.29)*Math.min(7,r*.025),24+Math.sin(t.time*.48)*1.3,-r-19),t.tagged&&(s.position.z=-44+Math.min(2.8,t.escapeAge)*15,s.position.y=24+t.escapeAge*2.5),s.rotation.z=Math.sin(t.time*.45)*(t.intercept?.09:.035),this.ship.vents.children.forEach((h,f)=>{const d=t.surging?2.5:t.charging?1.6:t.intercept?.43+.3*Math.sin(e*11+f):.95;h.scale.set(1+.08*Math.sin(e*13+f),Math.max(.14,d+.12*Math.sin(e*21+f)),1),h.material instanceof Jt&&(h.material.opacity=t.surging?.68:t.intercept?.16:.33)}),this.ship.tailLights.visible=t.tailWarning&&Math.sin(e*21)>-.25;const o=(pl[t.barrierIndex]??99999)-t.distance;if(this.bulkhead.visible=!t.tagged&&o<245&&o>=0,this.bulkhead.visible){const h=df(t.barrierIndex,t.time,t.difficulty),f=h.x-h.half,d=h.x+h.half;this.bulkhead.position.set(0,9,-o),this.panels[0].position.x=(-29+f)/2,this.panels[0].scale.x=f+29,this.panels[1].position.x=(29+d)/2,this.panels[1].scale.x=29-d,this.aperture[0].position.x=f,this.aperture[1].position.x=d}const a=t.gateIndex<Hi.length?Hi[t.gateIndex]-t.distance:9999,c=Ul(t.gateIndex);for(const[h,f]of["safe","hot"].entries()){const d=c[f],p=this.gates[h];p.visible=!t.tagged&&a<240,p.position.set(d.x,d.y,-a)}this.tagRing.visible=t.ready&&!t.tagged,this.tagRing.position.set(0,7,-Math.max(8,Math.min(48,t.gap-18))),this.tagRing.scale.setScalar(1+Math.sin(e*5)*.025),this.nearLights.visible=t.speed>65;const l=this.dummy;for(let h=0;h<this.nearLights.count;h++){const f=h%2?1:-1,d=-((h*21+t.distance*-1.45)%230+230)%230;l.position.set(f*(23+h%7*4.2),2+h*13%20,d),l.scale.set(1,1,Math.max(.55,(t.speed-50)/22)),l.rotation.set(0,0,0),l.updateMatrix(),this.nearLights.setMatrixAt(h,l.matrix)}this.nearLights.instanceMatrix.needsUpdate=!0,this.clouds.visible=t.distance>3100*Ei;for(let h=0;h<this.clouds.count;h++){const f=h%2?1:-1,d=-((h*45-t.distance*.67)%840+840)%840;l.position.set(f*(57+h%5*14),-15+h%4*7,d),l.rotation.set(0,h*.9,.15),l.scale.set(28+h%3*12,7+h%5*3,35+h%4*10),l.updateMatrix(),this.clouds.setMatrixAt(h,l.matrix)}this.clouds.instanceMatrix.needsUpdate=!0}hide(){this.root.visible=!1}}const X0=[{name:"Arcade",density:1,speed:1,warn:1.8,score:1},{name:"Veteran",density:1.4,speed:1.2,warn:1.4,score:1.5},{name:"Ace",density:1.8,speed:1.45,warn:1.1,score:2.5}];function J2(i){return i<=.15?4:i<=.4?3:i<=.7?2:1}const $2={swarm:1,lancer:3,artillery:5,hunter:4,bulwark:7,suppressor:4};class j0{sector=0;next=1;index=0;low=0;still=0;rest=0;lastX=0;lastY=0;lastHull=100;rush=!1;debt=0;streak=0;ramTime=0;rating=0;get mode(){return X0[this.rating]}ram(){return this.ramTime=9,++this.streak<3?!1:(this.streak=0,!0)}decide(t,e,n,s){if(e!==this.sector&&(this.sector=e,this.next=e===3?3:1,this.index=this.low=this.still=0,this.lastHull=s.hull),this.ramTime-=t,this.ramTime<=0&&(this.streak=0),this.low=s.y<3.2?this.low+t:0,Math.hypot(s.x-this.lastX,s.y-this.lastY)>2?(this.still=0,this.lastX=s.x,this.lastY=s.y):this.still+=t,(this.lastHull-s.hull>=10||s.hull<30&&s.hull<this.lastHull)&&(this.rest=4.5),this.lastHull=s.hull,this.rest-=t,s.drive||(this.rush=!1),s.blocked||this.rest>0)return;if(s.drive&&!this.rush)return this.rush=!0,this.next=n+3.6,"swarm";if(n<this.next)return;const r=s.combo>=5&&s.hull>60;this.next=n+(r?4.3:6.1)/Math.sqrt(this.mode.density)/(1+.1*(s.phase-1));const o=e===1?["swarm","lancer","artillery","bulwark","suppressor","hunter"]:e===2?["lancer","suppressor","hunter","artillery","bulwark","swarm"]:["hunter","lancer","bulwark","artillery","swarm"],a=o[this.index++%o.length];if(this.index%2===0){if(this.low>4)return this.low=0,"artillery";if(this.still>4)return this.still=0,"hunter";if(r)return"lancer"}return a}number(t){const e=t==="swarm"?8:t==="suppressor"?3:t==="artillery"?1:2;this.debt+=e*(this.mode.density-1)/2;const n=Math.floor(this.debt);return this.debt-=n,e+n}}const Zu=new Ve({color:2303544,metalness:.73,roughness:.36}),Bh=new Jt({color:16728346}),Ju=new Jt({color:16764236}),Q2=new de,tM=new pi(3,.14,6,24),eM=new Jt({color:15560959});function gs(i,t,e,n,s,r,o,a){const c=new St(Q2,a);return c.position.set(t,e,n),c.scale.set(s,r,o),i.add(c),c}function Bf(i,t){if(t==="swarm"){i.scale.multiplyScalar(.74);return}if(t==="suppressor"){i.add(new St(tM,eM));return}for(const e of[-1,1])t==="lancer"&&(gs(i,e*1.3,0,-2,.35,.4,5,Bh).rotation.y=-e*.22),t==="artillery"&&(gs(i,e*1.6,1,-1,1.15,1,4,Zu),gs(i,e*1.6,1,-3,.9,.7,.15,Bh)),t==="bulwark"&&(gs(i,e*1.5,0,-1.9,2.6,3,.48,Zu).rotation.y=-e*.4,gs(i,e*1.6,0,-2.55,.35,2.5,.17,Ju).rotation.z=e*.44),t==="hunter"&&(gs(i,e*2.2,1,0,.28,3,.7,Bh).rotation.z=-e*.48)}class nM extends jt{arms=[];pulse=0;constructor(){super();for(const t of[-1,1]){const e=new jt;this.add(e),this.arms.push(e);for(let n=0;n<3;n++){const s=Math.cos(n*2.094)*.19,r=Math.sin(n*2.094)*.19;gs(e,s,r,0,.18,.18,3.1,Zu),gs(e,s,r,-1.46,.19,.19,.31,Ju)}gs(e,0,0,1.32,.62,.56,.23,Ju),e.position.set(t*2.5,.4,-.6)}}step(t,e,n){this.pulse=kt.damp(this.pulse,+e,10,t),this.visible=this.pulse>.01,this.arms.forEach((s,r)=>{s.rotation.z+=t*(n?35:7),s.position.x=(r?1:-1)*(2.3+this.pulse*.92),s.position.y=.19+this.pulse*.51,s.scale.setScalar(this.pulse)})}}const Up="uniform sampler2D cloud;uniform float phase,drift,flash;uniform vec3 pilot;varying vec3 P;",iM=`
void main(){
 vec3 d=normalize(P-cameraPosition);
 float y=max(0.,d.y);
 vec2 uv=d.xz/(y+.048)*.074+vec2(phase*.002,0.);
 vec2 n=texture2D(cloud,uv).rg;
 float f=n.r*.77+.23*texture2D(cloud,uv*2.8-.003*phase).r;
 float light=clamp((.67-f)*2.4+.27*n.g,.0,1.);
 vec3 high=mix(vec3(.006,.014,.034),vec3(.078,.195,.323),light*light);
 float glow=exp(-abs(d.x+.38)*3.);
 vec3 sunset=mix(vec3(.21,.32,.41),vec3(2.,.48,.105),glow);
 vec3 col=mix(sunset,high,smoothstep(.003,.115,y+(.51-f)*-.37));
 col+=vec3(5.,1.9,.22)*(1.-smoothstep(.048,.051,length(d.xy-vec2(-.38,.047))));
 col+=vec3(2.7,.63,.12)*glow*exp(-y*28.);
 float u=d.x-.41+y*.36;
 float jag=(texture2D(cloud,vec2(y*4.,.23)).r-.5)*.23;
 col+=flash*vec3(.48,.7,1.)*(exp(-abs(u)*4.)*.65+(1.-smoothstep(.1,.4,y))*exp(-abs(u+jag)*550.)*6.);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,sM=`uniform vec3 ship;uniform float skim;
void main(){
 vec2 q=P.xz-vec2(0.,drift);
 vec2 a=texture2D(cloud,q*vec2(.018,.052)+phase*.008).rg;
 vec2 b=texture2D(cloud,q*vec2(.008,.013)-phase*.013).rg;
 vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 if(N.y<0.)N=-N;
 N=normalize(N+vec3((a.g-.5)*.55,0.,(b.g-.5)*.75+(a.r-.5)*.38));
 vec3 V=normalize(cameraPosition-P);
 vec3 R=reflect(-V,N);
 float fres=pow(1.-max(0.,dot(V,N)),3.);
 vec3 c=mix(vec3(.003,.031,.053),vec3(.014,.13,.165),clamp(.35+P.y*.56+.35*N.z,0.,1.));
 c+=vec3(.1,.25,.38)*(.08+fres)*(.41+N.z);
 c+=vec3(1.95,.64,.21)*pow(max(0.,dot(R,normalize(vec3(-.38,.09,-1.)))),48.);
 c+=vec3(.58,.83,1.)*pow(max(0.,dot(R,normalize(vec3(.41,.22,-1.)))),14.)*flash;
 float foam=smoothstep(.61,.77,a.r*.38+b.r*.46+P.y*.26);
 foam*=.25+.75*texture2D(cloud,q*vec2(.23,.44)).g;
 float aft=P.z-pilot.z;
 float dx=abs(P.x-pilot.x);
 float track=abs(dx-2.3-aft*.53);
 float white=(1.-smoothstep(.15,1.6,track)) * smoothstep(-2.,2.,aft)*skim;
 c+=vec3(.33,.86,1.)*white*(.4+a.g)*1.4;
 c*=1.-.61*exp(-.1*dx*dx-.08*aft*aft);
 float hull=abs(P.x-ship.x);
 float bow=abs(P.z-ship.z);
 if(ship.y>0.){
  float nearHull=(1.-smoothstep(ship.y,ship.y+6.,hull))*(1.-smoothstep(2.,17.,bow));
  c*=1.-.76*nearHull;
  c+=nearHull*vec3(.87,.09,.03)*smoothstep(.35,.78,a.g);
  foam+=nearHull*(1.-smoothstep(0.,6.,bow))*a.g*2.;
 }
 c+=vec3(.49,.8,.92)*foam;
 c=mix(c,vec3(.19,.29,.36),smoothstep(60.,310.,-P.z));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;class rM extends jt{u;rain;burst;sky;constructor(t,e){super();const n=this.u={cloud:{value:t},phase:{value:0},drift:{value:0},flash:{value:0},pilot:{value:new T},ship:{value:new T},skim:{value:0}},s=(h,f)=>new Mn({uniforms:n,side:ke,vertexShader:Up+"void main(){vec3 p=position;"+h+" P=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:Up+f});this.sky=new St(new ei(610,32,20),s("",iM)),this.sky.material.depthWrite=!1,this.sky.renderOrder=-999,this.add(this.sky);const r=new os(1,1,e?138:206,e?156:238),o=new St(r,s(`
   float k=uv.y;
   p.z=30.-85.*k-310.*pow(k,5.);
   float x=uv.x-.5;p.x=x*(108.+k*k*205.+x*x*(380.+3200.*k*k));
   vec2 r=p.xz-vec2(0.,drift);
   p.y=.34*sin(.44*r.y+.18*r.x+phase)+.31*sin(.81*r.x-.63*r.y+1.2*phase)+.15*sin(1.72*r.y+.91*r.x+phase*2.);
   p.y*=.6+smoothstep(7.,52.,-p.z);
  `,sM));o.frustumCulled=!1,this.add(o);const a=[],c=[];for(let h=0;h<(e?440:900);h++){const f=Math.random()*96-48,d=Math.random()*46,p=16-Math.random()*110;a.push(f,d,p,f+.18,d-.97,p+.55);const u=Math.random()*12;c.push((h%2?-1:1)*(2.3+u*.53+Math.random()*1.3),Math.random()*Math.sqrt(u)*.78,u)}const l=h=>new Le().setAttribute("position",new ne(h,3));this.rain=new m1(l(a),new E0({color:13232639,transparent:!0,opacity:.18,depthWrite:!1})),this.burst=new g1(l(c),new T0({size:.105,color:15662335,transparent:!0,depthWrite:!1})),this.add(this.rain,this.burst)}step(t,e,n,s,r){const o=this.u,a=o.phase.value+=t;o.drift.value+=t*e,o.pilot.value.copy(n),o.skim.value=1-kt.smoothstep(n.y,2.8,4.4);const c=a%8.7;o.flash.value=r?0:(s?1:.3)*Math.exp(-c*5)*(.7+.3*Math.cos(c*34)),this.rain.position.y=-(a*27%22),this.rain.position.z=a*34%14,this.rain.material.opacity=s?.25:.09,this.burst.position.set(n.x,0,a*19%1),this.burst.material.opacity=o.skim.value*.76}}const _n=2504522,Zi=6386816,qi=1055014,Do=12899023,zi=16751127,wl=12990234,un=16724498,Dr=16768673,oM=new Ve({vertexColors:!0,roughness:.52,metalness:.32,flatShading:!0}),q0=new Jt({vertexColors:!0,toneMapped:!1});function vs(i,t){const e=new jt;return e.add(i.build(oM),t.build(q0)),e.children[1].castShadow=!1,e}function Y0(i,t,e,n,s,r){for(let o=0;o<4;o++){const a=r*(o===3?9:7-o),c=n+r*2.3*o;i.beam(e,c,s,a,2.4*r,6*r,o===3?Zi:_n),i.beam(e,c+r,s,a+r,.24*r,7*r,qi);for(let l=-3;l<=3;l++)t.beam(e+l*a/8,c+.42*r,s+3.04*r,a/10,.31*r,.12,o===3?un:Dr)}for(const o of[-1,0,1]){const a=e+o*2*r,c=r*(o===0?9:5);i.pipe(a,n+r*8+c/2,s,.15*r,c,Zi),t.pipe(a,n+r*8+c,s,.19*r,.35*r,un)}i.beam(e,n+13*r,s,6*r,.45*r,.65*r,qi),i.beam(e,n+15*r,s,3*r,1.3*r,.33*r,Do)}function aM(){const i=new le,t=new le;for(const e of[-1,1]){const n=e*37;for(const s of[-1,1]){i.pipe(n+s*5,10,0,1.8,29,_n),i.pipe(n+s*5,7,0,2,5,zi);for(let r=0;r<4;r++)i.beam(n,3+r*6,0,.65,12,1,zi,s*1.04);i.pipe(n+s*5,14,0,2,.65,Do)}i.beam(n,23,0,24,3.5,15,_n),i.beam(n,24.6,0,25,.5,16,zi);for(let s=-5;s<=5;s++)t.beam(n+s*2,23,7.6,1.3,.31,.12,s%4?Dr:un),i.beam(n+2*s,26,0,1.95,2,6,s%3?wl:Do);i.pipe(n,32,0,1.3,13,zi);for(const s of[-1,1])i.beam(n,36,0,36,.44,.65,zi,.36*e+s*.032);for(let s=-8;s<9;s++)i.beam(n+s*1.85,36+s*.7*e,0,.24,1.4,.54,_n,.55*(s%2?1:-1));t.pipe(n+e*16,42,0,.32,.66,un),i.pipe(n+e*8,34,-3,.68,17,_n),t.pipe(n+e*8,43,-3,.55,1.5,16744745)}for(let e=-7;e<=7;e++)i.beam(e*4,23,0,.4,5.8,.65,zi,e%2?.8:-.8),t.beam(e*4,20.8,.5,1.1,.2,.3,Dr);for(const e of[21,25])i.pipe(0,e,0,.69,62,_n,"x");return vs(i,t)}function Hh(i){const t=new le,e=new le,n=i?22:56,s=i?14:6,r=i?60:11;for(let o=0;o<5;o++){const a=n*(.77+o*.051),c=new de(a,s*.24,r),l=c.attributes.position;for(let h=0;h<l.count;h++)l.getZ(h)>0&&l.setX(h,l.getX(h)*(i?.62:.86));t.add(c,[wl,qi,_n,Zi,_n][o],0,o*s*.23,0)}t.beam(0,s,0,n,.54,r,Do);for(let o=-4;o<=4;o++)t.beam(o*n*.084,s*.68,r*.5,n*.044,s*.52,.74,qi,-.24),e.beam(o*n*.084,s*.92,r*.5+.4,n*.052,.19,.1,o%2?un:Dr);Y0(t,e,0,s+1,-r*.16,i?2.15:1);for(let o of[-1,1]){const a=o*n*.3;for(let c=-1;c<=1;c++)t.pipe(a,s+2,c*2,1.2,5,Zi),t.pipe(a,s+4,c*2,1.26,1,qi);if(i){t.beam(a,17,10,5,7,12,_n),t.beam(a,22,9,4,4,7,Zi),t.beam(a,21,9,4.2,.8,7.2,wl);for(let c=0;c<8;c++)e.beam(a,19,5+c*3,3,.15,.25,un);for(let c=0;c<6;c++)t.beam(a,13,23+c,1.2,7,.7,c%2?qi:zi)}}if(i){t.beam(0,16,22,10,4,10,_n);for(let o=-1;o<=1;o++)t.pipe(o*2,17,29,.74,12,qi,"z"),e.pipe(o*2,17,35,.55,.3,un,"z")}return vs(t,e)}function co(i=!1){const t=new le,e=new le;if(i){for(let n=0;n<24;n++){const s=Math.PI*n/12,r=Math.cos(s),o=Math.sin(s);t.beam(r*4.8,o*4.8,0,5,1.18,.84,n%2?Zi:_n,s+.34),e.beam(r*5.4,o*5.4,.5,3.4,.22,.1,un,s+.34)}t.pipe(0,0,-1.2,7.6,1.5,qi,"z");for(const n of[3.5,7.25])e.add(new pi(n,.22,6,48),un,0,0,.7)}else{t.beam(0,0,0,6,3,2,qi),t.beam(0,1.55,0,5,.48,2.4,Do);for(let n=-3;n<=3;n++)e.beam(n*.72,0,1.1,.43,2,.1,un,.21)}return e.pipe(0,0,.9,i?2.6:1,1,un,"z"),e.pipe(0,0,1.46,i?1.55:.57,.12,Dr,"z"),vs(t,e)}class cM extends jt{rigs=[];halves=[Hh(!0),Hh(!0)];escort=Hh(!1);guns=[];doors=[];bridge=new jt;mast=new jt;pumps=new jt;targets={escort:co(),port:co(),starboard:co(),pump:co(),mast:co(),intake:co(!0)};crossing=new jt;wreck=new jt;markers=new jt;salvo=new jt;guide=new jt;splash=new jt;spray=0;constructor(){super();const t=aM();for(let u=0;u<7;u++){const m=t.clone();this.rigs.push(m),this.add(m)}this.escort.scale.set(1.22,1.32,1.02);for(const u of this.halves)u.scale.set(1.21,1.18,1);this.add(this.escort,...this.halves,this.bridge,this.mast,this.markers,this.salvo,this.guide,this.splash);for(const u of[-1,1]){const m=new le,g=new le;m.beam(0,0,0,7,4,4,Zi),m.beam(0,-1.6,0,8,1.2,5,qi);for(const w of[-1,1])m.pipe(w,0,3,.55,6,_n,"z"),g.pipe(w,0,6,.42,.14,un,"z");const v=vs(m,g);this.add(v),this.guns.push(v);const y=new le,_=new le;y.beam(0,0,0,7.9,16,1.1,_n);for(let w=-4;w<=4;w++)y.beam(0,w*1.65,1,7.8,1.26,1,Zi,.09*u);_.beam(-3.8*u,0,1.6,.22,15,.12,un);const x=vs(y,_);this.add(x),this.doors.push(x)}const e=new le,n=new le;e.beam(0,0,0,36,4,5,_n);for(let u=-8;u<=8;u++)e.beam(u*2,0,3,.56,5,.55,Zi,.47),n.beam(u*2,2,3,1.5,.27,.34,un);this.bridge.add(vs(e,n));const s=new le,r=new le;for(const u of[-1,1]){s.pipe(0,0,u,1,62,u>0?zi:_n,"x"),s.beam(26*u,0,0,2,13,3,_n);for(let m=0;m<8;m++)s.beam(u*26,m*1.6-5,0,2.4,.65,3.1,zi,.25)}for(let u=-9;u<=9;u++)r.beam(u*3,0,2,.85,.31,.12,Dr);this.crossing.add(vs(s,r)),this.add(this.crossing),this.wreck.add(this.targets.intake.clone()),this.add(this.wreck);const o=new le,a=new le;Y0(o,a,0,1,0,1.5),this.mast.add(vs(o,a));const c=new le,l=new le;c.beam(0,1,0,24,4,12,_n),c.beam(0,3,0,24,.6,13,zi);for(let u=-2;u<=2;u++)c.pipe(4*u,5,0,1.8,8,u%2?wl:Zi),c.pipe(4*u,7,0,1.9,.6,Do),c.pipe(4*u,5.4,4,1.15,8,_n,"z"),l.pipe(4*u,5.4,8,.76,.2,un,"z");c.pipe(0,9.4,0,1.3,24,zi,"x"),this.pumps.add(vs(c,l)),this.add(this.pumps);const h=new le,f=new le,d=new le,p=new le;for(let u=-14;u<=14;u++){h.beam(u*2.2,0,0,1.5,.2,.5,un),f.beam(u*2.2,0,0,.33,.44,6,un),f.beam(u*2.2,0,3,.22,.32,1,Dr),f.beam(u*2.2,3,0,.29,.41,4,un),f.beam(u*2.2,-3,0,.29,.41,4,un);const m=u*2.4;p.beam(Math.sin(m)*2,1.4+Math.cos(m),Math.cos(m)*2,.19,4+Math.cos(m)*2,.23,12054527,-Math.sin(m)*.68)}for(let u=0;u<6;u++)for(const m of[-1,1])d.beam(m*.58,0,-u*4,1.42,.13,.4,6814463,m*.24);for(const[u,m]of[[this.markers,h],[this.salvo,f],[this.guide,d],[this.splash,p]])u.add(m.build(q0))}}class K0{meltdown=!1;crossed=!1;sink=0;skim=0;grace=0;skips=0;sunk=!1;route=0;sabotage=!1;escape=0;entered=0;opened=-1;next=8;high=!0;wave=1;lastBeat=-1;disarmed=0;resolved=-1;salvos=0;get ready(){return this.grace>0}get window(){return this.sabotage&&!this.route?8:6}get silent(){return this.sabotage&&!!this.route}get open(){return this.meltdown||this.opened>=0&&this.opened<this.window}fly(t,e){const n=this.ready;return t<2.8?(this.skim+=e,this.skim>=.45&&(this.grace=.25)):(this.skim=0,this.grace=Math.max(0,this.grace-e)),this.ready&&!n}advance(t){this.opened>=0&&(this.opened=(this.opened+t)%(this.window+3))}safe(t){return this.high?t<6:t>9}enter(t){this.sink=0,this.entered=t,this.wave=t===3&&this.silent?19:t===3?8:1,this.next=t===3?7:t===2?this.sunk?18:10:8,this.high=t!==2||!this.route,this.lastBeat=-1,this.salvos=0,this.resolved=-1}}const Ur=7,Z0=Ur+1.35,lM=[5,18,31],ys=44,Hf=49;class J0{time=0;nextEscort=.25;strike=!1;broken=!1;exitAge=0;rally=!1;surged=!1;blasts=0;step(t,e,n){if(this.strike||this.time>=ys){this.exitAge+=t,this.time=ys+Math.min(5,this.exitAge*(this.broken?1.25:this.strike?5/Z0:1));return}const s=this.time<5?-1:this.time<18?0:this.time<31?1:2,r=s<0?n&&this.time>1.5:e[s]&&this.time>lM[s]+2;this.time+=t*(r?n?4:2.2:1),e.every(Boolean)?(this.strike=!0,this.time=ys):this.time>=ys&&(this.time=ys)}wreck(){this.broken=!0,this.exitAge=0}escort(t,e,n,s,r){if(r||(this.surged=!1),this.time>=41||e>=4||t<this.nextEscort&&!(r&&!this.surged&&e<2)||s<30&&e>0)return 0;const o=r&&!this.surged;o&&(this.surged=!0);const a=!o&&n>=8&&!this.rally&&s>=30;return a&&(this.rally=!0),this.nextEscort=t+(s<30?6.2:r?3.2:4.4),o?5:a?4:3}}const kl=[["RETURN","Roll collected fire into an enemy"],["FORGE","Boost through a wreck trail, roll, then launch"],["RAM","Hit a fighter with a charged shield"],["DRIVE","Mix attacks and near misses for Overdrive"],["EVADE","Clear a full laser sweep"]];class $0{skills=new Set;kit=[];practice=!1;claim(t){return this.skills.has(t)?!1:(this.skills.add(t),!0)}get report(){return kl.map(([t])=>(this.skills.has(t)?"◆ ":"◇ ")+t).join("   ")}grade(t,e,n){const s=this.skills.size+Number(e)+Number(n);return t?s>=6?"S":s>=4?"A":"B":s>=3?"C":"D"}}function hM(i,t,e){return!(i==="Field repairs"&&t>=100||i==="Chain reaction"&&e)}function uM(i,t,e,n){return!e&&!n&&t-i>=3.52}const Gf={guns:[9,12,15],engine:21,warden:225},fM=1.8,Np=1.35,Gh=5;class dM{warning=fM;next=Gh;direction=1;height=0;x=0;hit=!1;charging=!1;firing=!1;intensity=0;reset(){this.next=Gh,this.direction=1,this.height=this.x=this.intensity=0,this.hit=this.charging=this.firing=!1}advance(t,e,n){if(t>=this.next+Np&&(this.next+=Gh,this.direction*=-1,this.charging=this.firing=this.hit=!1),t<this.next-this.warning-1e-8||(!this.charging&&!this.firing&&(this.height=n,this.x=-27*this.direction),this.charging=t<this.next-1e-8,this.firing=!this.charging,this.intensity=Math.min(1,Math.max(0,1+(t-this.next)/this.warning)),!this.firing))return!1;const s=this.x;return this.x=this.direction*54*((t-this.next)/Np-.5),this.hit||Math.abs(n-this.height)>2.25||e<Math.min(s,this.x)-2||e>Math.max(s,this.x)+2?!1:(this.hit=!0,!0)}}const ca=(i,t=1)=>new Jt({color:i,transparent:!0,opacity:t,depthWrite:!1,fog:!1,blending:yn});class pM{root=new jt;emitter=new jt;beam=new jt;lane=new jt;target=new T;axis=new T(0,1,0);ring=new St(new pi(1,.078,5,40),ca(16745006));core=new St(new cc(1,1),ca(16772026));halo=new St(new ei(1,14,10),ca(16720390,.22));ticks=new jt;constructor(t){this.root.add(this.emitter,this.lane,this.beam),this.emitter.add(this.ring,this.core,this.halo,this.ticks);const e=new de(.28,2.4,.14),n=ca(16737060);for(let o=0;o<12;o++){const a=o*Math.PI/6,c=new St(e,n);c.position.set(3*Math.sin(a),3*Math.cos(a),0),c.rotation.z=-a,this.ticks.add(c)}for(const[o,a,c]of[[.44,16775115,1],[.92,16721930,.85],[1.65,16719105,.21]]){const l=new Ye(o,o,1,8);l.translate(0,.5,0);const h=new St(l,ca(a,c));h.frustumCulled=!1,this.beam.add(h)}const s=new de(1.28,.105,.08),r=new Jt({color:16726305,transparent:!0,opacity:.88,fog:!1});for(let o=-14;o<=14;o++){const a=new St(s,r);a.position.x=o*2,this.lane.add(a)}t.add(this.root),this.hide()}hide(){this.root.visible=!1}update(t,e,n){if(this.root.visible=t.charging||t.firing,!this.root.visible)return;const s=t.intensity;this.lane.position.set(0,t.height,-1),this.emitter.position.copy(e),this.emitter.position.z+=7,this.core.scale.setScalar(.7+s*2.25),this.halo.scale.setScalar(2.6+s*3.8+.26*Math.sin(n*21)),this.ring.scale.setScalar(14-10*s),this.ticks.scale.setScalar(3.9-2.45*s),this.ticks.rotation.z=n*3,this.beam.visible=t.firing,t.firing&&(this.beam.position.copy(this.emitter.position),this.target.set(t.x,t.height,0).sub(this.beam.position),this.beam.scale.y=this.target.length()+5,this.beam.quaternion.setFromUnitVectors(this.axis,this.target.normalize()))}}class Q0{replied=!1;sector=0;armour=6;hull=18;escaped=!1;next=0;aimX=0;aimY=0;armed=!1;bursts=0;get strength(){return this.sector===1?this.armour:this.armour+this.hull}get limit(){return this.sector===1?4.4:this.sector===2?10:7}due(t,e){return t>this.sector&&t<=3&&this.hull>0&&e>=[1/0,1.45,1.3,3.5][t]}enter(t){this.sector=t,this.escaped=!1,this.next=1,this.armed=!1,this.bursts=0}damage(t){const e=Math.min(t,this.armour);this.armour-=e,this.sector>1&&(this.hull=Math.max(0,this.hull-(t-e)))}attack(t,e,n,s){return!this.armed&&t>=this.limit-1.65||t<this.next?"":this.armed?(this.armed=!1,this.bursts++,this.next=t+1.86,"fire"):(this.aimX=e,this.aimY=n,this.armed=!0,this.next=t+(s?.55:.82),"mark")}}const mM=[[-.6,.62],[.6,.62],[1,.25],[.88,-.37],[.48,-.6],[-.48,-.6],[-.88,-.37],[-1,.25]];function an(i,t=mM){const e=[],n=[],s=t.length;for(const o of i)for(const[a,c]of t)e.push(a*o.w,(o.y??0)+c*o.h,o.z);for(let o=0;o<i.length-1;o++)for(let a=0;a<s;a++){const c=o*s+a,l=o*s+(a+1)%s;n.push(c,c+s,l,l,c+s,l+s)}for(let o=1;o<s-1;o++){n.push(0,o,o+1);const a=(i.length-1)*s;n.push(a,a+o+1,a+o)}const r=new Le;return r.setAttribute("position",new ne(e,3)),r.setIndex(n),r.computeVertexNormals(),r}function $u(i,t=.16,e=.06){const n=new ac;return i.forEach(([s,r],o)=>o?n.lineTo(s,r):n.moveTo(s,r)),n.closePath(),new Xo(n,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,steps:1,curveSegments:1})}function ee(i,t,e,n=0,s=0,r=0){const o=new St(t,e);return o.position.set(n,s,r),i.add(o),o}function Zn(i,t,e,n,s=.14,r=.06){const o=ee(i,$u(t,s,r),e,0,n,0);return o.rotation.x=Math.PI/2,o}function gM(){const i=new jt,t=new jt,e=a=>new Ve({color:a,roughness:.38,metalness:.42,flatShading:!0,side:ke}),n=e(13110569),s=e(16770490),r=e(1644331),o=new Jt({color:16726049});ee(i,an([{z:-4,w:.48,h:.5},{z:-1,w:1.55,h:1.3},{z:1,w:1.2,h:.97},{z:5,w:.05,h:.07}]),r),ee(i,new qa(1),o,0,.66,1).scale.set(.62,.62,1.65);for(const a of[-1,1]){Zn(i,[[0,1],[a*3.8,-1],[a*5.6,2],[a*4.1,-3.75],[a*1,-2.7]],n,0,.42),Zn(i,[[a*3,-2],[a*5.6,2],[a*4.1,-3.8]],s,.28),Zn(i,[[a*.35,1],[a*1.7,-1],[a*.85,-3.9]],s,.76,.24).rotation.z=a*.08;for(let c=0;c<3;c++)ee(i,new de(.19,.48,1.1),r,a*(2+c*.44),.07,-2.38).rotation.y=a*.37;ee(i,new Ye(.46,.27,3,8),r,a*2.2,.04,0).rotation.x=Math.PI/2,ee(i,new qa(.48),o,a*2.2,.04,1.6).scale.z=2,Zn(t,[[a*1,1],[a*2.5,3],[a*3,-2],[a*1,-3.3]],n,.45,.35),Zn(t,[[a*1,1],[a*2.5,3],[a*2.7,1.4]],s,.86),ee(t,new de(.27,2,1.55),s,a*2.56,1,-1.4).rotation.z=-a*.54}return i.add(t),{jet:i,shell:t,lamps:o}}const Ji=4673127,Sn=1513769,Ra=13185825,br=16112043,mo=16750625,Fp=16.4,Qu=[-71,-51,-31],Ni=kt.smoothstep;function Op(i){return 117*(1-Ni(i,1.3,4.95))-14*Ni(i,14,18)-10*Ni(i,27,31)+4*Math.sin(i*.52)-410*Ni(i,44,49)}function vM(i){return Math.floor(i/3)}function go(i,t,e,n,s,r,o){const a=an([{z:-r/2,w:n*.74,h:s*.68},{z:-r*.32,w:n,h:s},{z:r*.4,w:n,h:s},{z:r*.5,w:n*.85,h:s*.83}]);a.setAttribute("uv",new wn(new Float32Array(a.attributes.position.count*2),2)),i.add(a,o,0,e,t)}function zp(i){const t=new le;go(t,0,1.6,3.2,1.55,18.8,Sn),t.beam(0,2.5,0,6.6,.43,19.2,Ji),t.beam(0,1.82,9.94,1.66,1.22,1.4,Sn);for(const e of[-1,1]){t.beam(e*3,2.7,0,.6,.52,17,mo);for(const n of[-6,6]){t.beam(e*2,1,n,1.5,1.2,5,Sn);for(const s of[-1.25,1.25])t.pipe(e*2.6,.88,n+s,1.04,.76,Ji,"x"),t.pipe(e*3,.88,n+s,.55,.13,Sn,"x"),t.pipe(e*3.1,.88,n+s,.25,.16,mo,"x")}t.pipe(e*3.23,1.93,0,.19,16,br,"z");for(let n=-3;n<=3;n++){const s=n*2.3;t.beam(e*3.22,2.68,s,.34,.94,.29,Sn),t.beam(e*2.8,3.15,s,.88,.3,1.7,n%2?Ra:br)}for(let n=0;n<6;n++)t.beam(e*(.45+n*.44),2.9,9.36,.27,.78,.13,n%2?mo:Sn,-e*.4)}if(i){go(t,-1,4.33,3.35,3.1,16,Ra),go(t,2,6.5,2.75,1.12,7,Sn),t.beam(0,7.2,2,5.6,.32,7.4,br);for(const e of[-1,1]){t.pipe(e*1.67,6.8,-4,1.05,3.5,Ji),t.pipe(e*1.67,8.4,-4,1.13,.6,Sn),t.pipe(e*1.67,7.9,-4,1.09,.4,mo);for(let n=0;n<5;n++)t.beam(e*3.19,4,-5+1.4*n,.3,2.9,.52,Sn)}}else{t.pipe(0,2.98,0,2.73,.83,Sn),t.pipe(0,3.42,0,2.27,.18,Ji);for(const e of[-1,1]){go(t,e*6.15,3.28,2.85,1.12,5.4,Ra);for(let n=-2;n<=2;n++)t.beam(n*.82,4,e*6,.51,.15,3.7,Sn);t.beam(0,3.9,e*8.38,5.3,.2,.33,br)}}return t}function xM(){const i=new le;i.pipe(0,-1.29,0,2,.68,Ji),go(i,0,-.17,2.44,2.32,4.1,Ra),i.beam(0,.66,1.54,3.5,.48,1.3,Sn);for(const t of[-1,1])i.beam(t*1.9,0,0,.86,2.85,3.57,br,-t*.2),i.beam(t*1.95,.1,1.83,.73,1.46,.22,Ra,-t*.2),i.pipe(t*.92,0,2.4,.57,3.5,Sn,"z"),i.pipe(t*.92,0,4.44,.33,2.4,Ji,"z"),i.pipe(t*.92,0,5.42,.49,.81,Sn,"z"),i.pipe(t*.92,0,5.84,.32,.08,mo,"z");return i}class _M{body=new jt;guns=[];down=[!1,!1,!1];lamps=[];ruins=[];gates=[];track=new jt;sleepers;cursor=new Oe;heart=new jt;cars=[];road;drive=0;x=Fp;z=0;constructor(t){const e=new Ve({vertexColors:!0,roughness:.47,metalness:.48,flatShading:!0}),n=new Jt({vertexColors:!0}),s=zp(!0).build(e),r=zp(!1).build(e),o=new jt,a=new le,c=new le;this.cars.push(s);const l=new Jt({color:16726288}),h=new pi(1.65,.21,6,18);for(let _=0;_<3;_++){const x=new St(h,l);x.position.z=_*.68,this.heart.add(x)}for(const _ of[-1,1]){const x=new St(new Ye(.17,.31,4.5,6),l);x.position.set(_*.88,-2.45,0),this.heart.add(x)}this.heart.add(new St(new qa(1.26),new Jt({color:16772764}))),s.position.z=-91,o.add(s);for(let _=0;_<6;_++){const x=r.clone();x.position.z=-71+_*20,o.add(x),this.cars.push(x);for(const w of[-1,1])a.beam(w*2.44,3.33,x.position.z+9.24,.67,.32,.28,16729367),a.beam(w*3.33,2.34,x.position.z,.12,.18,15.8,16746513)}for(let _=0;_<6;_++){const x=-71+_*20;for(const w of[-1,1])for(const A of[-1,1])for(let C=0;C<2;C++){const P=new de(2.15,.1,.42);P.rotateY(-w*.42),a.add(P,br,w*.97,4.16,x+A*6+C-.4)}}a.beam(0,6.51,-85.88,3.8,.38,.42,16758086),o.add(a.build(n));for(const _ of[-1,1])c.beam(_*2.36,-.27,-179,.48,.74,410,Ji),c.beam(_*2.36,.12,-179,.29,.06,410,br),c.beam(_*2,-.95,-179,1.02,1.33,410,Sn);this.track.add(c.build(e));const f=new le;f.beam(0,-.64,0,6.52,.4,.77,Ji);for(const _ of[-1,1])f.beam(_*2,-4,0,.86,6.5,.7,Sn);const d=f.build(e).geometry;this.sleepers=new En(d,e,140),this.sleepers.frustumCulled=!1,this.sleepers.instanceMatrix.setUsage(Rs),this.track.add(this.sleepers);const p=xM().build(e),u=new de(2.5,.42,.15),m=new le;m.pipe(0,3.72,0,1.72,.57,Sn);for(let _=-2;_<=2;_++)m.beam(_*.6,4.1,_%2,.34,1.3,.42,Ji,_*.45);const g=m.build(e),v=new le;go(v,0,4.03,2.48,1.34,5.4,Ji),v.beam(0,4.91,0,.53,.12,4.78,mo);const y=v.build(e);for(const _ of Qu){const x=new jt,w=new Jt({color:16717368}),A=new St(u,w);A.position.set(0,.69,2.23);for(const M of[-1,1]){const b=new St(u,w);b.position.set(M*1.82,1.54,.18),b.rotation.y=Math.PI/2,x.add(b)}x.add(p.clone(),A),this.guns.push(x),this.lamps.push(w);const C=g.clone(),P=y.clone();C.position.z=P.position.z=_,o.add(C,P),this.ruins.push(C),this.gates.push(P)}this.road=o,this.body.add(o,this.track),t.add(this.body),this.reset()}reset(){this.body.visible=!1,this.drive=0,this.heart.removeFromParent();for(const t of this.cars)t.rotation.set(0,0,0),t.position.x=t.position.y=0;for(const t of this.road.children)t.visible=!0;for(let t=0;t<3;t++)this.down[t]=!1,this.ruins[t].visible=!1,this.gates[t].visible=!0,this.guns[t].removeFromParent()}deploy(t){return this.gates[t].visible=!1,this.position(t),this.guns[t]}stow(t){this.gates[t].visible=!0}destroy(t){this.down[t]=!0,this.ruins[t].visible=!0}get destroyed(){return Number(this.down[0])+Number(this.down[1])+Number(this.down[2])}position(t){this.guns[t].position.set(this.x,5.07,this.z+Qu[t])}aim(t,e,n,s){this.position(t);const r=this.guns[t];r.rotation.y=Math.atan2(e-this.x,-r.position.z),r.rotation.x=-Math.atan2(n-r.position.y,-r.position.z),this.lamps[t].color.setRGB(2+s*6,.012+s*.7,.046)}enginePoint(t){return t.copy(this.cars[0].position).add(this.road.position).add(this.body.position)}advance(t,e,n,s,r=0,o=-1){if(this.x=s*Fp,this.z=Op(t),r>0&&(this.z=Op(44)+62*Ni(r,0,1.55)-380*Ni(r,Ur,Z0)),o>=0){this.z+=148*Ni(o,0,3.6);const a=Ni(o,.16,2.96),c=this.cars[0];c.position.x=-s*29*a,c.position.y=22*Math.sin(a*Math.PI),c.rotation.set(3.7*a,s*1.6*a,s*4.8*a);for(let l=1;l<this.cars.length;l++){const h=this.cars[l],f=Ni(o-l*.22,0,1.4);h.rotation.z=s*(l%2?1:-1)*f*1.42,h.rotation.y=s*f*.55,h.position.x=s*f*(l%2?4:-5),h.position.y=f*3}for(const l of this.road.children)this.cars.includes(l)||(l.visible=!1)}this.body.visible=t<49,this.body.position.x=this.x,this.road.position.z=this.z,this.track.position.y=-7*(1-Ni(t,0,.7))-7*Ni(t,47,49),this.drive=(this.drive+n*e)%3;for(let a=0;a<140;a++)this.cursor.position.set(0,0,21-a*3+this.drive),this.cursor.updateMatrix(),this.sleepers.setMatrixAt(a,this.cursor.matrix);this.sleepers.instanceMatrix.needsUpdate=!0}}class yM{count=0;captures=0;released=0;hits=0;lockout=0;pending=0;gap=0;reset(){this.count=this.captures=this.released=this.hits=this.lockout=this.pending=this.gap=0}advance(t){this.lockout=Math.max(0,this.lockout-t),this.gap-=t}catchRound(t,e){return e||t<1.6||t>=3.4||this.count>=3||this.lockout>1e-6?!1:(this.count++,this.captures++,this.lockout=.15,!0)}roll(t){this.pending=t?this.count:0,this.gap=0}get due(){return this.pending>0&&this.gap<=1e-6}take(t){return this.due?t?(this.pending--,this.gap+=.065,this.released++,--this.count):(this.pending=0,-1):-1}}const MM=[{at:5,side:1,offset:2.5},{at:9,side:-1,offset:2.5},{at:13,side:1,offset:2.5},{at:18,side:-1,offset:4.4},{at:22,side:1,offset:4.4},{at:26,side:-1,offset:4.8},{at:31,side:1,offset:4.8},{at:35,side:-1,offset:5},{at:39,side:1,offset:5}];function SM(i,t,e,n,s){return e<-7&&i*i+t*t+e*e<=1e4&&(s||n>=Math.cos(Math.PI/12))}const Ii="#59ffde",la="#ff354e",ks="#08182a",lo="#efffff",bM=kt.clamp;class wM{constructor(t,e){this.ship=t,this.canvas=e.getContext("2d");const n=new Ye(.23,.28,.54,6),s=new Ve({color:1846080,metalness:.7,roughness:.34}),r=new Ye(.16,.17,.52,6);for(let o=0;o<3;o++){const a=new St(n,s);a.position.set((o-1)*.54,.74,1.54),a.rotation.x=.51,t.add(a);const c=new St(r,new Jt({color:4354428}));c.position.y=.15,a.add(c),this.cells.push(c)}}ship;cells=[];arcs=Array.from({length:3},()=>({start:new T,age:1}));p=new T;v=new T;canvas;signal=0;flash=0;reset(){this.signal=this.flash=0;for(const t of this.arcs)t.age=1}collect(t,e){const n=this.arcs[e];n.start.copy(t),n.age=0,this.signal=1.7}muzzle(t){return this.arcs[t].age=1,this.flash=.48,this.cells[t].getWorldPosition(new T)}update(t,e,n){this.signal-=t,this.flash-=t;for(let s=0;s<3;s++){const r=this.cells[s],o=this.arcs[s];o.age+=t;const a=s<e&&o.age>.085;r.position.y=kt.damp(r.position.y,a?.56:.12,32,t),r.material.color.setHex(a?3473371:2640221),a&&r.material.color.multiplyScalar(e===3?2+.7*Math.sin(n*14):1.55)}}draw(t,e,n,s,r,o,a,c,l){const h=this.canvas,f=innerWidth,d=innerHeight,p=f<600||d<500,u=M=>(this.p.copy(M).project(r),{x:(1+this.p.x)*f*.5,y:(1-this.p.y)*d*.5}),m=u(this.ship.position);h.save(),h.globalAlpha=1,h.lineCap="round",h.lineJoin="round";const g=(M,b,L=0)=>{h.strokeStyle=M,h.shadowColor=M,h.shadowBlur=L,h.lineWidth=b,h.stroke(),h.shadowBlur=0},v=(M,b)=>{h.beginPath(),h.moveTo(M.x,M.y),h.lineTo(b.x,b.y)},y=(M,b,L)=>{h.beginPath(),h.arc(M.x,M.y,b,0,Math.PI*2),h.fillStyle=lo,h.shadowBlur=10,h.shadowColor=L,h.fill(),h.shadowBlur=0,g(L,1.8)};let _=!1,x=!1,w=!1,A=0;for(const M of e){const b=M.obj.position;if(M.returned){const G=u(b),ht=u(this.v.copy(b).addScaledVector(M.v,-.046));v(G,ht),g(Ii,p?4:6,9),g(lo,1.6),y(G,3,Ii);continue}if(!M.hostile||b.z>0||b.z<-61||M.v.z<=0)continue;const L=-b.z/M.v.z,D=this.v.copy(b).addScaledVector(M.v,L),O=D.distanceTo(this.ship.position);if(O>7)continue;w=!0;const K=O>=1.6&&O<3.4;O<1.6?_=!0:K&&(x=!0);const B=u(b),V=u(D),Y=K?Ii:la;if(!A&&O>=3.4&&Math.abs(D.x-this.ship.position.x)>3.35&&(A=Math.sign(V.x-m.x),!t.count)){const G=V.x+A*13;h.beginPath(),h.moveTo(G-A*6,V.y-5),h.lineTo(G,V.y),h.lineTo(G-A*6,V.y+5),g(ks,6),g(Ii,2.7)}if(h.globalAlpha=.88,h.setLineDash([3,7]),h.lineDashOffset=-o*54,v(B,V),g(Y,1.8),h.setLineDash([]),h.globalAlpha=1,!K&&O<1.6)for(const G of[-1,1])v({x:V.x-6,y:V.y-G*6},{x:V.x+6,y:V.y+G*6}),g(ks,4),g(la,2);h.beginPath(),h.arc(B.x,B.y,p?6:8,0,Math.PI*2),g(ks,4),g(la,2,5),y(B,p?2:3,la)}if(w&&t.count<3&&this.flash<=0)for(const M of[-1,1]){const b=u(this.v.copy(this.ship.position).setX(this.ship.position.x+M*2.5)),L=Math.hypot(b.x-m.x,b.y-m.y),D=Math.atan2(b.y-m.y,b.x-m.x);h.beginPath(),h.arc(m.x,m.y,L,D-.48,D+.48),h.globalAlpha=.32,g(Ii,L*.69),h.globalAlpha=1;for(const O of[.64,1.36])h.beginPath(),h.arc(m.x,m.y,L*O,D-.48,D+.48),g(ks,3.6),g(Ii,1.6)}for(let M=0;M<3;M++){const b=this.arcs[M],L=u(this.cells[M].getWorldPosition(this.v)),D=bM(b.age/.24,0,1);if(D<1){const O=u(b.start),K=(O.x<m.x?-1:1)*(p?36:68),B=V=>({x:O.x+(L.x-O.x)*V+K*Math.sin(Math.PI*V),y:O.y+(L.y-O.y)*V-(p?44:86)*Math.sin(Math.PI*V)});h.beginPath();for(let V=0;V<=14;V++){const Y=B(Math.max(0,D-.57*(1-V/14)));V?h.lineTo(Y.x,Y.y):h.moveTo(Y.x,Y.y)}g(D<.32?la:Ii,5,9),g(lo,1.8),y(B(D),5,Ii)}if(M<t.count&&D>=.55){const O=p?3.5:5;h.beginPath(),h.moveTo(L.x,L.y-O*1.45),h.lineTo(L.x+O,L.y),h.lineTo(L.x,L.y+O*1.45),h.lineTo(L.x-O,L.y),h.closePath(),g(ks,3),h.fillStyle=Ii,h.fill(),g(lo,1,5)}}if(t.count&&n&&s){const M=u(n),b=(p?20:31)+2*Math.sin(o*9);for(const L of[-1,1])h.beginPath(),h.moveTo(M.x+L*(b+8),M.y-8),h.lineTo(M.x+L*b,M.y),h.lineTo(M.x+L*(b+8),M.y+8),g(ks,6),g(s?Ii:lo,3,4)}const C=c&&t.released<3;let P="";if(this.flash>0?P="RETURN FIRE":C&&this.signal>1.32&&t.count?P=t.count+" / 3   CAUGHT":t.count&&n&&s?P=a+"   ›   FIRE BACK":t.count&&this.signal>0&&!n?P="STORED  /  AIM AHEAD":w&&!t.count&&!_&&A&&!x&&c?P=A<0?"‹  SLIDE LEFT TO CATCH":"SLIDE RIGHT TO CATCH  ›":C&&w&&!t.count&&(P=_?"MOVE OFF CENTRE":x?"HOLD COURSE TO CATCH":"LINE UP A WING"),P&&!l){const M=f*.5,b=d*(p?.258:.23),L=p?12:18;if(h.font="italic 900 "+L+"px Arial, sans-serif",h.textAlign="center",h.lineWidth=4,h.strokeStyle=ks,h.strokeText(P,M,b),h.fillStyle=P==="MOVE OFF CENTRE"?"#ffad95":lo,h.fillText(P,M,b),t.count)for(let D=0;D<3;D++){const O=M+(D-1)*17;v({x:O-4,y:b+12},{x:O+4,y:b+7}),g(ks,8),g(D<t.count?Ii:"#55677e",4)}}h.restore()}}class EM{slots=Array.from({length:20},()=>({p:new T,life:0,size:1}));batch;age=new Va(new Float32Array(20),1);dummy=new Oe;cursor=0;constructor(t){const e=new os(2,2);e.setAttribute("age",this.age);const n=new Mn({transparent:!0,depthWrite:!1,vertexShader:`
    attribute float age;
    varying float t;
    varying vec2 q;
    void main(){
     q=position.xy;t=age;
     vec4 centre=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
     centre.xy+=q*instanceMatrix[0].x;
     gl_Position=projectionMatrix*centre;
    }`,fragmentShader:`
    varying vec2 q;
    varying float t;
    float hash(vec2 p){
     vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));
     a+=dot(a,a.yzx+19.19);
     return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
     vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
       mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
     float r=length(q);
     if(r>1.)discard;
     vec2 uv=q*(4.8-t*2.)-vec2(0.,2.7*t);
     float billow=.59*noise(uv)+.28*noise(uv*2.4)+.13*noise(uv*5.);
     float edge=r+.58*(billow-.5);
     float hot=1.12-edge*.74-t*1.22+(billow-.5)*1.35;
     vec3 c=mix(vec3(.039,.023,.035),vec3(1.7,.105,.008),smoothstep(.05,.42,hot));
     c=mix(c,vec3(3.4,1.18,.065),smoothstep(.42,.74,hot));
     c=mix(c,vec3(4.,3.25,1.6),smoothstep(.75,1.08,hot));
     float a=(1.-smoothstep(.62,.88,edge))*(1.-smoothstep(.46,1.,t));
     gl_FragColor=vec4(c,a*.93);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});this.batch=new En(e,n,this.slots.length),this.batch.count=0,this.batch.frustumCulled=!1,this.batch.renderOrder=2,this.batch.instanceMatrix.setUsage(Rs),t.add(this.batch)}ignite(t,e){const n=this.slots[this.cursor++%this.slots.length];n.p.copy(t),n.p.z+=e*.54,n.size=e,n.life=1}reset(){for(const t of this.slots)t.life=0;this.batch.count=0}update(t,e){let n=0;for(const s of this.slots)if(!(s.life<=0)){if(s.life-=t/(.36+s.size*.045),s.p.y+=t*s.size*.66,s.p.z+=t*e,s.life<=0||s.p.z>6){s.life=0;continue}this.dummy.position.copy(s.p),this.dummy.scale.setScalar(s.size*(1-.84*s.life**5)),this.dummy.updateMatrix(),this.batch.setMatrixAt(n,this.dummy.matrix),this.age.setX(n++,1-s.life)}this.batch.count=n,n&&(this.batch.instanceMatrix.needsUpdate=!0,this.age.needsUpdate=!0)}}function TM(i){i.rotation.set(0,0,0),i.scale.setScalar(1),i.updateMatrixWorld();const t=[[],[],[]],e=new T;return i.traverse(n=>{if(!(n instanceof St))return;const s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(n.matrixWorld);for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);s.attributes.normal||s.computeVertexNormals(),s.computeBoundingBox(),s.boundingBox.getCenter(e),t[e.x<-.75?0:e.x>.75?2:1].push(s)}),t.map(n=>{const s=hc(n);for(const o of n)o.dispose();s.computeBoundingBox();const r=s.boundingBox.getCenter(new T);return s.translate(-r.x,-r.y,-r.z),{geometry:s,offset:r}})}class AM{constructor(t,e,n,s){this.smoke=n,this.fx=s,this.pieces=[0,1,2].map(o=>TM(e.enemy(o)));const r=new Ve({color:6696760,metalness:.48,roughness:.54,flatShading:!0});this.slots=Array.from({length:30},()=>{const o=new St(this.pieces[0][0].geometry,r);return o.visible=!1,t.add(o),{mesh:o,v:new T,spin:new T,age:0,delay:0,kind:0,side:0,landed:!1,trail:0}})}smoke;fx;pieces;slots;cursor=0;axis=new T;reset(){for(const t of this.slots)t.mesh.visible=!1;this.cursor=0}split(t,e,n){t.updateWorldMatrix(!0,!1);for(let s=0;s<3;s++){const r=this.pieces[e][s],o=this.slots[this.cursor++%this.slots.length],a=s-1,c=o.mesh;c.visible=!0,c.geometry=r.geometry,c.position.copy(r.offset).applyMatrix4(t.matrixWorld),c.quaternion.copy(t.quaternion),c.scale.copy(t.scale),o.age=o.trail=0,o.kind=e,o.side=a,o.landed=!1,o.delay=e===2?.12+s*.155:e===1?.09+s*.105:.08+s*.045,this.axis.set(a,0,0).applyQuaternion(t.quaternion),o.v.set(this.axis.x*(n?29:e===2?17:11),a?5+a*3:-2,a?3:7),o.spin.set(a*2.3+.7,a*.85,a*4.6+.54).multiplyScalar(e===2?.48:1)}}update(t,e,n,s){for(const r of this.slots){const o=r.mesh;if(!o.visible)continue;const a=o.position;if(r.age+=t,r.trail-=t,a.z+=e*t,a.z>9||r.age>4){o.visible=!1;continue}if(!r.landed&&(r.v.y-=19*t,a.addScaledVector(r.v,t),o.rotation.x+=r.spin.x*t,o.rotation.y+=r.spin.y*t,o.rotation.z+=r.spin.z*t,a.y<2)){const c=Bi(n-a.z,a.x);a.y<c+.32&&(r.landed=!0,a.y=c+.32,o.rotation.x=o.rotation.z=0,this.fx.burst(a,10),this.smoke.burn(a,1.3,!0))}r.age>=r.delay&&r.age-t<r.delay&&(r.kind>0||!r.side)&&(this.fx.burst(a,r.kind===2?24:12,r.kind===2),this.smoke.burn(a,1+r.kind,!0),(!r.side||r.kind===2)&&s(a,r.kind===2)),r.trail<=0&&(this.smoke.burn(a,r.kind===2?2.2:r.side?.72:1.1,!1),r.trail=r.landed?.105:.062),r.age>3.4&&o.scale.multiplyScalar(Math.exp(-t*6))}}}function RM(i){let t=!1,e,n;const s=new Map,r=new Set;function o(c){const l=s.get(c.pointerId);if(l){s.delete(c.pointerId),c.type!=="pointerup"&&e===c.pointerId&&(e=void 0),c.type!=="pointerup"&&n===c.pointerId&&(n=void 0),c.type==="pointercancel"&&l.dataset.key==="KeyE"&&(t=!1);for(const h of s.values())if(h===l)return;r.delete(l.dataset.key),l.classList.remove("held")}}function a(){for(const c of s.values())c.classList.remove("held");t=!1,e=void 0,n=void 0,s.clear(),r.clear()}for(const c of["contextmenu","selectstart","dragstart","touchstart"])i.addEventListener(c,l=>{l.cancelable&&l.preventDefault()},{passive:!1});return i.querySelectorAll("[data-key]").forEach(c=>{c.addEventListener("pointerdown",l=>{if(l.button===0){l.preventDefault();try{c.setPointerCapture(l.pointerId)}catch{}c.dataset.key==="KeyF"&&(e=l.pointerId),c.dataset.key==="Space"&&(n=l.pointerId),c.dataset.key==="KeyE"&&!r.has("KeyE")&&(t=!0),s.set(l.pointerId,c),r.add(c.dataset.key),c.classList.add("held")}});for(const l of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(l,o)}),window.addEventListener("pointerup",o,!0),window.addEventListener("pointercancel",o,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",()=>{document.hidden&&a()}),{held:r,reset:a,takeMissile(){const c=e!==void 0;return e=void 0,c},get fireQueued(){return n!==void 0},clearFire(){n=void 0},takeRoll(){const c=t;return t=!1,c}}}function tm(i=Math.random){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");for(let n=0;n<140;n++){const s=i()*6.28,r=i()*42,o=64+Math.sin(s)*r,a=64+Math.cos(s)*r,c=e.createRadialGradient(o,a,0,o,a,10+i()*13);c.addColorStop(0,"rgba(255,255,255,.21)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)}return new Cf(t)}class CM{plumes;bits;alpha=new Va(new Float32Array(320),1);dummy=new Oe;lamp=new Hu(16741923,0,43);gun=new Hu(7400191,0,7);smoke=Array.from({length:320},()=>({p:new T,v:new T,time:0,max:1,size:1,color:new Vt,opacity:0}));scrap=Array.from({length:72},()=>({p:new T,v:new T,time:0,rot:0,size:1}));tint=new Vt;index=0;next=0;dust=0;constructor(t,e){const n=new os(1,1);n.setAttribute("fade",this.alpha);const s=new Jt({map:tm(),transparent:!0,depthWrite:!1,side:ke});s.onBeforeCompile=r=>{r.vertexShader=`attribute float fade; varying float densityV;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 densityV=fade;`),r.fragmentShader=`varying float densityV;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=densityV;`)},this.plumes=new En(n,s,320),this.bits=new En(new oc(1,0),new Ve({flatShading:!0,roughness:.55,metalness:.32}),72);for(const r of[this.plumes,this.bits])r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Rs),t.add(r);t.add(this.lamp),e.add(this.gun),this.gun.position.set(0,1,-1.7)}puff(t,e,n,s,r,o,a,c,l,h){const f=this.smoke[this.index++%this.smoke.length];f.p.set(t,e,n),f.v.set(c,l,h),f.size=s,f.color.setHex(r),f.opacity=o,f.time=f.max=a}stack(t,e){this.puff(t,8.7,e,4.6,3748670,.47,1.35,.5,4.7,21)}burn(t,e,n){this.puff(t.x,t.y,t.z,e*(n?6:2.4),16737816,n?.92:.79,n?.29:.16,0,3,0),this.puff(t.x,t.y+.38,t.z,e*(n?7:3.25),2563882,.63,n?1.32:.78,1,4,0),n&&(this.lamp.position.copy(t),this.lamp.intensity=270*e)}exhaust(t,e,n=!1){this.puff(t.x,t.y,t.z,n?2.8:1.26,16771797,n?.45:.36,n?.25:.42,-e.x*.015,.75,-e.z*.026)}breakUp(t,e){const n=[1,1.45,3][e];this.lamp.position.copy(t),this.lamp.intensity=290*n;for(let s=0;s<9*n;s++){const r=this.scrap[this.next++%this.scrap.length];r.p.copy(t),r.v.set((Math.random()-.5)*27,(Math.random()-.28)*16,Math.random()*14),r.time=1.1+Math.random()*.85,r.size=n*(.21+Math.random()*.52),r.rot=Math.random()*6}for(let s=0;s<7;s++)this.puff(t.x,t.y,t.z,6*n,3681845,.72,1.4+Math.random(),(Math.random()-.5)*6,2+Math.random()*3,Math.random()*3)}reset(){for(const t of this.scrap)t.time=0;for(const t of this.smoke)t.time=0;this.lamp.intensity=0,this.bits.count=this.plumes.count=0}update(t,e,n,s,r){const o=this.dummy;if(this.gun.intensity=r*222,this.lamp.intensity*=Math.exp(-t*10),this.dust+=t,this.dust>.045){this.dust-=.045;const l=Math.random()<.5?-1:1;this.puff(l*(18+Math.random()*12),-.9,-80-Math.random()*100,7+Math.random()*12,14584160,.123,5,l*-1.4,.34,e);const h=n.position;n.visible&&s<35&&this.puff(h.x+1,h.y,3,2.3,2433322,.82,.62,1,2,23)}let a=0;const c=this.tint;for(const l of this.scrap)if(!(l.time<=0)){if(l.time-=t,l.v.y-=t*21,l.p.addScaledVector(l.v,t),l.p.z+=e*t*.62,l.p.y<-3||l.p.z>14){l.time=0;continue}o.position.copy(l.p),l.rot+=t*8,o.rotation.set(l.rot*.47,l.rot,l.rot*1.32),o.scale.set(l.size*1.9,l.size*.27,l.size*.89),o.updateMatrix(),this.bits.setMatrixAt(a,o.matrix),this.bits.setColorAt(a++,c.setHex(l.time>1.3?16738333:3752529)),l.size>.58&&Math.random()<t*14&&this.puff(l.p.x,l.p.y,l.p.z,2.65,3352885,.6,.77,.1,1,4)}this.bits.count=a,a=0;for(const l of this.smoke){if(l.time<=0)continue;if(l.time-=t,l.p.addScaledVector(l.v,t),l.v.z===0&&(l.p.z+=e*t),l.p.z>15){l.time=0;continue}const h=1-Math.max(0,l.time)/l.max;o.position.copy(l.p),o.rotation.set(0,0,h+l.size),o.scale.setScalar(l.size*(.4+h)),o.updateMatrix(),this.plumes.setMatrixAt(a,o.matrix),this.plumes.setColorAt(a,l.color),this.alpha.setX(a++,l.opacity*Math.min(1,h*7)*(1-h))}this.plumes.count=a,this.alpha.needsUpdate=!0;for(const l of[this.plumes,this.bits])l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0)}}const PM=kt.clamp;function LM(i,t){return(1-kt.smoothstep(i,3.5,8))*(.18+.82*t)}class IM{constructor(t,e,n,s=[]){this.ship=e,this.vents=n,this.yards=s,this.wings=[e.getObjectByName("wing-1"),e.getObjectByName("wing1")],this.shutters=new En(new de(.47,.12,3.45),new Ve({color:8549755,roughness:.56,metalness:.42}),Math.max(1,n.length*7)),this.shutters.count=0,this.shutters.frustumCulled=!1,this.shutters.instanceMatrix.setUsage(Rs),t.add(this.shutters);const r=new os;r.setAttribute("density",this.alpha);const o=new Mn({uniforms:{smoke:{value:tm(()=>this.random())}},transparent:!0,depthWrite:!1,vertexShader:`
    attribute float density;
    varying vec4 tint;
    varying vec2 tex;
    void main(){
     vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
     tex=uv;
     tint=vec4(instanceColor,density*(1.-smoothstep(92.,190.,-p.z)));
     gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    uniform sampler2D smoke;
    varying vec4 tint;
    varying vec2 tex;
    void main(){
     gl_FragColor=vec4(tint.rgb,tint.a*texture2D(smoke,tex).a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});this.clouds=new En(r,o,320),this.clouds.setColorAt(0,this.tint),this.clouds.count=0,this.clouds.frustumCulled=!1,this.clouds.instanceMatrix.setUsage(Rs),t.add(this.clouds)}ship;vents;yards;shutters;alpha=new Va(new Float32Array(320),1);clouds;dummy=new Oe;tint=new Vt;point=new T;wings;particles=Array.from({length:320},()=>({p:new T,v:new T,life:0,max:1,width:1,height:1,angle:0,opacity:0,colour:0,kind:0}));seed=92;next=0;timer=0;load=0;random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}reset(){this.timer=this.load=this.clouds.count=this.shutters.count=0;for(const t of this.particles)t.life=0}emit(t,e,n,s,r,o,a,c,l,h,f,d,p){const u=this.particles[this.next++%this.particles.length];u.p.set(e,n,s),u.v.set(r,o,a),u.life=u.max=p,u.width=c,u.height=l,u.angle=h,u.colour=f,u.opacity=d,u.kind=t}update(t,e,n,s,r,o){const a=this.ship,c=a.position,l=a.rotation.z,h=o?1:Math.max(Math.abs(Math.sin(l))*1.8,Math.abs(a.rotation.x)*4);this.load=kt.damp(this.load,kt.smoothstep(h,.36,.96)*(.62+.38*r),14,t);let f=0;for(const u of this.vents){const m=u.strip.position.z+u.z;if(m>14||m<-164)continue;const g=r*(1-kt.smoothstep(Math.hypot(c.x-u.x,c.y-u.top,m),4,18)),v=kt.smoothstep(.5+.5*Math.sin(s*2.8+u.x)+g,.19,.62);this.dummy.scale.setScalar(1),this.dummy.rotation.z=v*1.25;for(let y=-3;y<=3;y++)this.dummy.position.set(u.x+y*.525,u.top+.09,m),this.dummy.updateMatrix(),this.shutters.setMatrixAt(f++,this.dummy.matrix)}for(this.shutters.count=f,this.shutters.instanceMatrix.needsUpdate=!0,this.timer+=t;this.timer>=1/36;){this.timer-=1/36;const u=Bi(n-1,c.x),m=LM(c.y-u,r);for(let g=0;g<2;g++){const v=2*g-1;if(this.load>.03){const y=this.point.set(v*(.52+this.random()*1.46),.51,-.9+this.random()*.9);this.wings[g].localToWorld(y),this.emit(1,y.x,y.y,y.z,v*1.2,.47,0,2.72,1.1,l,15137279,.72*this.load,.18)}if(m>.035){const y=c.x+v*(2.55+this.random()*2.8),_=Bi(n+2,y);this.emit(2,y,_+.68,-2,v*(5+m*19),3+m*10,1,6+m*4,5.3,v*.28,this.random()<.5?16758904:13465936,.74*m,.58),m>.5&&this.emit(3,y,_+.3,-2,v*(8+this.random()*11),5+this.random()*9,1,.12+this.random()*.3,.13,v*.42,16761226,.98,.47)}}for(const g of this.yards){const v=g.position.z-47;if(!(v>8||v<-175))for(let y=0;y<2;y++){const _=y*2-1;this.random()<.34&&this.emit(4,_*32,18.78,v,-_*(4+Math.sin(s*2))+this.random(),6+this.random()*4,1,8,8,_*.5,this.random()<.5?6377568:3288124,.52,2.9)}}for(const g of this.vents){const v=g.strip.position.z+g.z;if(v>12||v<-162)continue;const y=.5+.5*Math.sin(s*2.8+g.x),_=Math.sign(g.x-c.x)||1,x=r*(1-kt.smoothstep(Math.hypot(c.x-g.x,c.y-g.top,v),4,18));x>.13&&this.emit(3,g.x,g.top,v,_*this.random()*15,this.random()*12,6,.56,.12,.6,16758115,1,.46),(y>.38||x>.1)&&this.emit(0,g.x,g.top,v,_*(1.6+x*16)+this.random()-.5,3+y*4+x*7,x*6,3.25+x*5,4.7+x*4,_*.22,16769998,.225*y+.47*x,1.44)}}let d=0;const p=this.dummy;for(const u of this.particles){if(u.life<=0)continue;u.life-=t;const m=PM(1-u.life/u.max,0,1);if(u.kind===3&&(u.v.y-=t*28),u.kind===0&&r>.25){const v=u.p.x-c.x,y=r*(1-kt.smoothstep(Math.hypot(v,u.p.y-c.y,u.p.z),2,15));u.v.x+=Math.sign(v)*y*t*115,u.v.z+=t*y*94}if(u.p.addScaledVector(u.v,t),u.p.z+=e*t*(u.kind===1?.42:u.kind===2?.69:1),u.p.z>14){u.life=0;continue}p.position.copy(u.p),p.rotation.z=u.angle+(u.kind===1?0:m*(u.kind===3?4:.65));const g=u.kind===3?1:u.kind===1?.84+m*.6:.36+m*1.56;p.scale.set(u.width*g,u.height*g,1),p.updateMatrix(),this.clouds.setMatrixAt(d,p.matrix),this.clouds.setColorAt(d,this.tint.setHex(u.colour)),this.alpha.setX(d++,u.opacity*Math.min(1,m*9)*(1-m))}this.clouds.count=d,this.alpha.needsUpdate=!0,this.clouds.instanceMatrix.needsUpdate=!0,this.clouds.instanceColor&&(this.clouds.instanceColor.needsUpdate=!0)}}const Bl=new T(-.48,.405,-1).normalize(),kp="// IRON SKIES nested sunlight";function DM(){const i=oe.lights_fragment_begin;if(i.includes(kp))return;const t="getDirectionalLightInfo( directionalLight, directLight );";if(!i.includes(t))throw Error("Unsupported Three.js directional light shader");oe.lights_fragment_begin=i.replace(t,t+`
  ${kp}
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX < 2
   {
    vec3 uvLight=abs(vDirectionalShadowCoord[0].xyz-.5);
    float wide=smoothstep(.375,.475,max(uvLight.x,max(uvLight.y,uvLight.z)));
    directLight.color*=UNROLLED_LOOP_INDEX==0?1.-wide:wide;
   }
  #endif
 `)}function UM(i,t=2048){DM();function e(a,c,l,h,f,d){const p=new Ch(16762260,5.4);p.target.position.set(0,c,a),p.position.copy(Bl).multiplyScalar(215).add(p.target.position),p.castShadow=!0;const u=p.shadow;return u.mapSize.set(f,f),u.radius=1.6,u.bias=-d,u.normalBias=l*86e-5,Object.assign(u.camera,{left:-l,right:l,top:h,bottom:-h,near:1,far:440}),u.camera.updateProjectionMatrix(),i.add(p.target,p),p}const n=e(-13,8,45,34,t,12e-5),s=e(-106,20,124,99,t,35e-5);i.add(new Z1(9940735,5252147,.65));const r=new Ch(9221887,1.06);r.position.set(55,45,55),i.add(r);const o=new Ch(16745060,.31);return o.position.set(-50,15,30),i.add(o),{near:n,far:s}}function NM(i,t){const e=t.parent,n=new S0,s=new Vu(i);n.add(t);try{return s.fromScene(n,0,.1,1e3,{size:128})}finally{n.remove(t),e?.add(t),s.dispose(),i.resetState()}}const Vf=`
 varying vec2 v;
 uniform sampler2D zTex,image;
 uniform mat4 invP;
 uniform vec2 pixel;
 vec3 positionAt(vec2 uv){
  vec4 p=invP*vec4(uv*2.-1.,texture2D(zTex,uv).r*2.-1.,1.);
  return p.xyz/p.w;
 }
 float lightness(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`,FM=`
 varying vec2 v;
 uniform sampler2D image,previous;
 uniform float dt;
 void main(){
  float sum=0.;
  for(int y=0;y<6;y++)for(int x=0;x<10;x++){
   vec2 uv=(vec2(float(x),float(y))+.5)/vec2(10.,6.);
   float l=dot(texture2D(image,uv).rgb,vec3(.2126,.7152,.0722));
   sum+=log2(clamp(l,.015,1.1));
  }
  float target=clamp(pow(.105/exp2(sum/60.),.43),.84,1.28);
  float old=texture2D(previous,vec2(.5)).r;
  float exposure=mix(old,target,1.-exp(-dt*(target<old?4.8:2.1)));
  gl_FragColor=vec4(old<.1?target:exposure,0.,0.,1.);
 }`,OM=Vf+`
 #include <packing>
 uniform sampler2D atlas,dust;
 uniform mat4 shadowX,world;
 uniform vec3 axis;
 uniform float travel,clock,marine;
 void main(){
  vec3 delta=mat3(world)*positionAt(v);
  float reach=min(184.,length(delta));
  vec3 ray=normalize(delta),origin=world[3].xyz;
  float g=.7,phase=(1.-g*g)/pow(max(.09,1.+g*g-2.*g*dot(axis,ray)),1.5);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  float mist=0.,cover=0.;
  vec3 start=(shadowX*vec4(origin,1.)).xyz;
  vec3 stepUV=mat3(shadowX)*ray;
  for(int j=0;j<32;j++){
   float dist=reach*((float(j)+jitter)/32.);
   vec3 q=origin+ray*dist;
   vec3 coord=start+stepUV*dist;
   float lit=step(coord.z-.00035,unpackRGBAToDepth(texture2D(atlas,coord.xy)));
   vec2 drift=vec2(q.x+q.y*.48-clock*1.1,q.z-travel+q.y*.35)/vec2(92.,96.);
   float plume=textureLod(dust,drift,1.5).r;
   float density=(.15+1.85*smoothstep(.31,.64,plume))*exp(-max(q.y,0.)*.063);
   float fade=1.-smoothstep(115.,184.,dist);
   density*=fade*smoothstep(2.,12.,dist);
   float inside=1.-smoothstep(.43,.5,max(abs(coord.x-.5),abs(coord.y-.5)));
   mist+=density*mix(.15,lit,inside);
   cover+=density;
  }
  float optical=cover*reach/32.*.0016;
  float glow=mix(1.,.055,marine)*mist*reach/32.*.0036*(.36+phase*.38);
  gl_FragColor=vec4(glow,optical,min(400.,length(delta)),1.);
 }`,zM=Vf+`
 void main(){
  // Half-resolution pixel centres can fall exactly between depth texels.
  // Snap both the reconstruction ray and sample to the same source pixel.
  vec2 centre=(floor(gl_FragCoord.xy)*2.+.5)*pixel;
  vec3 p=positionAt(centre);
  vec2 ex=vec2(pixel.x,0.),ey=vec2(0.,pixel.y);
  vec3 r=positionAt(centre+ex)-p,l=p-positionAt(centre-ex);
  vec3 u=positionAt(centre+ey)-p,d=p-positionAt(centre-ey);
  vec3 n=cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d);
  n*=inversesqrt(max(1e-12,dot(n,n)));
  float shade=0.;
  float radius=clamp(-p.z*.057,.44,3.2);
  vec2 reach=vec2(1./invP[0][0],1./invP[1][1])*(.5*radius/max(.2,-p.z));
  vec3 bloom=vec3(0.);
  for(int i=0;i<12;i++){
   float a=float(i)*2.399963;
   vec2 dir=vec2(cos(a),sin(a));
   float t=(float(i)+.8)/12.;
   vec3 offset=positionAt(centre+floor(dir*reach*t/pixel+.5)*pixel)-p;
   float len=max(.001,length(offset));
   shade+=max(0.,dot(n,offset)/len-.11)*(1.-smoothstep(radius*.2,radius,len));
   vec3 c=texture2D(image,v+dir*pixel*t*3.).rgb;
   bloom+=c*smoothstep(1.25,3.6,max(c.r,max(c.g,c.b)));
  }
  float ao=min(.46,shade*.21)*(1.-smoothstep(75.,155.,-p.z));
  gl_FragColor=vec4(bloom/12.,ao);
 }`,kM=Vf+`
 uniform sampler2D fogTex,fx,adapt;
 uniform vec4 jets[2];
 uniform float heat,clock;
 // Distance to a projected exhaust axis in units of viewport height.
 float wake(vec4 line){
  vec2 aspect=vec2(pixel.y/pixel.x,1.);
  vec2 p=(v-line.xy)*aspect,d=(line.zw-line.xy)*aspect;
  float t=clamp(dot(p,d)/max(.000001,dot(d,d)),0.,1.);
  float radius=.023+.064*t;
  return smoothstep(.02,.24,t)*(1.-smoothstep(.58,1.,t))*
    (1.-smoothstep(.16,1.,length(p-t*d)/radius));
 }
 void main(){
  vec2 uv=v;
  if(heat>.02){
   float mask=heat*max(wake(jets[0]),wake(jets[1]));
   if(mask>.001){
    float f=clock*24.;
    vec2 a=vec2(v.x*pixel.y/pixel.x,v.y);
    vec2 eddy=sin(a.yx*243.+f+1.7*sin(a*128.-f*.6))+.45*sin(a*502.+f*1.4);
    uv+=mask*.0038*eddy*vec2(pixel.x/pixel.y,1.);
   }
  }
  vec3 base=texture2D(image,uv).rgb;
  float depth=min(400.,length(positionAt(v)));
  vec2 haze=vec2(0.);
  float total=0.,ao=0.,weight=0.;
  vec3 halo=vec3(0.);
  for(int i=0;i<8;i++){
   float a=float(i)*.785398;
   vec2 dir=vec2(cos(a),sin(a));
   vec3 fog=texture2D(fogTex,v+dir*pixel*2.8).rgb;
   float w=1./(1.+abs(depth-fog.z)*.45);
   haze+=w*fog.rg;total+=w;
   vec2 tap=v+dir*pixel*1.6;
   float matchZ=1./(1.+abs(depth-length(positionAt(tap)))*3.);
   ao+=texture2D(fx,tap).a*matchZ;weight+=matchZ;
   halo+=texture2D(fx,v+dir*pixel*4.8).rgb;
  }
  haze/=total;
  float distanceFade=smoothstep(5.,26.,depth);
  haze*=distanceFade;
  float lum=lightness(base);
  base*=1.-ao/weight*(1.-smoothstep(.4,1.6,lum));
  // Copper light through dust and violet skylight in the shaded gorge.
  vec3 colours=base*exp(-haze.y)+vec3(1.,.49,.155)*haze.x+vec3(.063,.071,.118)*haze.y;
  // Retain the amber edge of a blast instead of clipping all channels.
  vec3 bloom=(halo/8.+texture2D(fx,v).rgb)*.105;
  colours+=bloom/(1.+.36*bloom);
  colours*=mix(vec3(1.),vec3(1.,.97,.89),smoothstep(1.4,3.6,lum));
  float shadow=1.-smoothstep(.018,.24,lightness(colours));
  colours*=mix(vec3(1.05,.987,.96),vec3(.81,.92,1.23),shadow);
  colours*=clamp(texture2D(adapt,vec2(.5)).r,.84,1.28);
  gl_FragColor=vec4(colours,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,BM="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",tl=()=>new Cs(1,1,{type:Fr,depthBuffer:!1});class HM{constructor(t,e,n,s,r,o){if(this.renderer=t,this.camera=e,this.sun=n,this.clock=o,this.enabled=t.extensions.has("EXT_color_buffer_float"),this.enabled){const l=t.getRenderTarget();t.setRenderTarget(this.previous),t.clear(),t.setRenderTarget(this.current),t.clear(),t.setRenderTarget(l)}this.quad.frustumCulled=!1,this.quad.material.dispose();const a={image:{value:this.hdr.texture},pixel:{value:new Q},zTex:{value:this.hdr.depthTexture},invP:{value:e.projectionMatrixInverse}},c=(l,h={})=>new Mn({vertexShader:BM,fragmentShader:l,depthTest:!1,depthWrite:!1,uniforms:{...a,...h}});this.exposure=c(FM,{previous:{value:null},dt:{value:0}}),this.scatter=c(OM,{atlas:{value:null},marine:{value:0},shadowX:{value:n.far.shadow.matrix},axis:{value:Bl},world:{value:e.matrixWorld},travel:r,clock:o,dust:{value:s}}),this.contact=c(zM),this.combine=c(kM,{heat:{value:0},jets:{value:[new we,new we]},clock:o,fx:{value:this.occlusion.texture},fogTex:{value:this.fog.texture},adapt:{value:null}})}renderer;camera;sun;clock;cam=new Nf(-1,1,1,-1,0,1);size=new Q;hdr=new Cs(1,1,{type:Fr,depthTexture:new Pf(1,1)});fog=tl();occlusion=tl();current=tl();previous=tl();quad=new St(new os(2,2),new Mn);scatter;combine;contact;exposure;enabled;lastTime=0;sea(t){this.scatter.uniforms.marine.value=t?1:0}setHeat(t,e){this.combine.uniforms.jets.value=t,this.combine.uniforms.heat.value=e}run(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.cam)}draw(t){const e=this.renderer;if(!this.enabled){e.render(t,this.camera);return}e.getDrawingBufferSize(this.size);const{x:n,y:s}=this.size;if(!n||!s)return;this.hdr.setSize(n,s),this.fog.setSize(Math.ceil(n/4),Math.ceil(s/4)),this.occlusion.setSize(Math.ceil(n/2),Math.ceil(s/2)),this.scatter.uniforms.pixel.value.set(1/n,1/s),e.setRenderTarget(this.hdr),e.render(t,this.camera),this.exposure.uniforms.dt.value=Math.max(0,this.clock.value-this.lastTime),this.lastTime=this.clock.value,this.exposure.uniforms.previous.value=this.previous.texture,this.run(this.exposure,this.current),this.scatter.uniforms.atlas.value=this.sun.far.shadow.map?.texture,this.run(this.scatter,this.fog),this.run(this.contact,this.occlusion),this.combine.uniforms.adapt.value=this.current.texture,this.run(this.combine,null);const r=this.previous;this.previous=this.current,this.current=r}}const Mo=14,Hl=Math.PI*2;class tf{parts=[];add(t,e){const n=t.index?t.toNonIndexed():t,s=new Vt(e),r=n.attributes.position.count,o=new ne(new Float32Array(r*3),3);for(let a=0;a<r;a++)o.setXYZ(a,s.r,s.g,s.b);n.setAttribute("color",o),n.deleteAttribute("uv"),this.parts.push(n)}ring(t,...e){this.add(new lc(e.map(([n,s])=>new Q(n,s)),Mo*2).rotateX(Math.PI/2),t)}merge(){const t=hc(this.parts);return this.parts.forEach(e=>e.dispose()),this.parts=[],t}}function el(i,t,e,n,s){const r=new jt;return r.name=t,r.position.set(e,n,s),i.add(r),r}function GM(i,t,e,n,s,r){const o=new En(t,e,n),a=new _e;for(let c=0;c<n;c++){const l=c*Hl/n;a.makeRotationZ(l).setPosition(s*Math.cos(l),s*Math.sin(l),r),o.setMatrixAt(c,a)}i.add(o)}function VM(){const i=new tf,t=[0,.06,.24,.29,.34,.42,.46],e=[3487555,9872046,13276770,7361657,4411239,12106693];for(let n=0;n<e.length;n++){const s=[];for(const o of[t[n],t[n+1]]){const a=.137+.023*o;s.push(-a,.01,o,-.75*a,-.016,o,.57*a,-.016,o,a,.004,o)}const r=new Le;r.setAttribute("position",new ne(s,3)),r.setIndex([0,1,4,1,5,4,1,2,5,2,6,5,2,3,6,3,7,6]),r.computeVertexNormals(),i.add(r,e[n])}return i.add(new de(.052,.036,.235).translate(0,-.026,.1175),2437182),i.add(new Ye(.017,.017,.19,6).rotateX(Math.PI/2).translate(0,-.047,.116),13155237),i.merge()}function em(i,t,e,n){t.rotation.x=n,t.updateMatrix();for(let s=0;s<Mo;s++)e.makeRotationZ(s*Hl/Mo).multiply(t.matrix),i.setMatrixAt(s,e);i.instanceMatrix.needsUpdate=!0}function WM(i,t,e){const n=el(i,"turbine"+e,e*.95,-.03,0),s=new Ve({vertexColors:!0,roughness:.34,metalness:.64,envMap:t.env.texture,envMapIntensity:.65,flatShading:!0,side:ke}),r=new tf;r.ring(2107448,[.443,-1.82],[.465,-2.22],[.472,-2.27]),r.ring(14079698,[.472,-2.27],[.523,-2.27],[.55,-2.19],[.564,-2.02]),r.ring(2106674,[.564,-2.02],[.57,-1.94],[.61,-1.7]),r.ring(5464181,[.57,-1.94],[.632,-1.41],[.66,.35],[.63,1.5],[.606,2.14]),r.ring(1514277,[.608,1.97],[.582,2.83],[.57,3.05]),r.ring(9279657,[.626,1.89],[.64,1.92],[.64,2.07],[.595,2.12]);for(const g of[2.2,2.36,2.52,2.72])r.ring(7430226,[.59,g-.045],[.614,g-.024],[.614,g+.02],[.59,g+.045]);for(let g=0;g<Mo;g++){const v=Hl*g/Mo;r.add(new Ye(.021,.021,.74,6).rotateX(Math.PI/2).translate(.62,0,2.43).rotateZ(v),11049602),r.add(new de(.067,.094,.34).translate(.616,0,2.29).rotateZ(v),4476509)}n.add(new St(r.merge(),s));const o=el(n,"fan"+e,0,0,-1.91),a=new St(new Sl(.45,28),t.recess);a.position.z=.055,o.add(a);const c=new de(.32,.09,.018).rotateX(.53).rotateZ(.31);GM(o,c,t.edge,18,.278,0);const l=new St(new Fl(.145,.31,16),t.nozzle);l.rotation.x=-Math.PI/2,l.position.z=-.115,o.add(l);const h=el(i,"nozzle"+e,e*.95,-.03,2.98),f=new tf;f.ring(5527400,[.558,-.26],[.622,-.135],[.618,-.017],[.55,.08],[.43,.08]),f.ring(1712178,[.43,.08],[.395,-.06],[.384,-.2]),f.ring(12887682,[.622,-.1],[.628,-.07],[.622,-.045]),h.add(new St(f.merge(),s));const d=new St(new Sl(.303,28),t.engine);d.name="burner",d.position.z=-.088,h.add(d);const p=new St(new pi(.385,.018,5,28),t.cyan);p.position.z=.025,h.add(p);const u=el(h,"petal",0,-.54,.052),m=new En(VM(),s,Mo);m.name="leaves"+e,h.add(m),em(m,u,new _e,-.244),m.boundingSphere=new $s(new T(0,0,.26),.8)}function XM(i,t){const e=i.getObjectByName("nozzle"+t),n=i.getObjectByName("fan"+t),s=e.getObjectByName("leaves"+t),r=e.getObjectByName("petal"),o=e.getObjectByName("burner");o.material=o.material.clone();const a=new _e,c=kt.damp;let l=.36;return(h,f,d,p,u)=>{l=c(l,kt.clamp(f,0,1),11,h),n.rotation.z=(n.rotation.z+h*(5+l*28)*t)%Hl,e.rotation.x=c(e.rotation.x,-d*.81+t*u*.105,16,h),e.rotation.y=c(e.rotation.y,p*1.3,16,h),em(s,r,a,-.35+.49*l*l),o.material.emissiveIntensity=.95+l*4.3}}class nm{arms;brake=0;spin=0;recoil=0;ammo=-1;next=1;constructor(t){this.arms=[-1,1].map(e=>{const n=s=>t.getObjectByName(s+e);return{s:e,drive:XM(t,e),brake:n("brake"),jack:n("jack"),rudder:n("rudder"),elevator:n("elevator"),wing:n("wing"),gun:n("gun"),rack:n("rack"),delay:0}})}reset(){this.ammo=-1,this.next=1,this.recoil=this.spin=this.brake=0;for(const t of this.arms)t.delay=0}release(){const t=this.next;this.next*=-1;for(const e of this.arms)e.s===t&&(e.delay=.18);return t}update(t,e,n,s,r,o,a,c=!1){const l=kt.damp,h=Number(r);this.brake=l(this.brake,o?1:0,12,t),this.spin=l(this.spin,c?46:0,c?35:5,t),this.recoil=l(this.recoil,c?.13:0,50,t);for(const f of this.arms){const d=.96*this.brake;f.brake.rotation.x=-d;const p=.32+.66*Math.sin(d),u=.66*Math.cos(d)-.55;f.jack.rotation.x=Math.atan2(u,p),f.jack.scale.y=Math.hypot(p,u),f.rudder.rotation.y=l(f.rudder.rotation.y,n*3.8,15,t),f.elevator.rotation.x=l(f.elevator.rotation.x,-e*1.5+.3*f.s*s,14,t),f.wing.rotation.z=l(f.wing.rotation.z,f.s*(.09*Math.abs(s)+e*.12+.026*h),11,t),f.gun.rotation.z=(f.gun.rotation.z+t*this.spin)%(Math.PI*2),f.gun.position.z=-1.5+this.recoil,a<this.ammo&&f.s!==this.next&&(f.delay=.23),a>this.ammo&&(f.delay=0,this.ammo>=0&&!f.rack.visible&&(f.rack.position.z=1.1)),f.delay=Math.max(0,f.delay-t),f.rack.visible=f.delay===0&&(a>=2||a===1&&f.s===this.next),f.delay>0?f.rack.position.z=1.1:f.rack.position.z=l(f.rack.position.z,0,12,t),f.drive(t,h,e,n,s)}this.ammo=a}}const jM={cannon:2,boost:0,reload:0,missile:5,near:4,perfect:10,ram:15,formation:8,heist:10},lr=i=>Math.max(0,Math.min(100,i)),Bp=["cannon","boost","reload","missile","ram"];class Wf{shield=50;heat=0;hot=!1;charge=0;drive=0;duration=0;power=0;ramCD=0;guard=0;time=0;idle=0;empty=0;starts=0;cycles=0;ramCount=0;recent=new Map;rotation=new Set;last;repeat=0;get active(){return this.drive>0}get unleashed(){return this.active||this.power>0}get multiplier(){return this.active?2:1}get variety(){return[1,1,1.25,1.5,2,2.5,3][Math.min(6,this.recent.size)]}get rollDelay(){return this.active?.5:this.charge>=66?1.15:1.5}get rate(){return this.active?.53:this.power>0?.68:this.hot?2.6:1}get boostRecovery(){return this.charge>=33?7:5}gain(t){this.shield=lr(this.shield+t*(this.charge>=66?1.25:1))}event(t){this.idle=0,this.recent.set(t,this.time),this.repeat=t===this.last?this.repeat+1:0,this.last=t,Bp.includes(t)&&this.rotation.add(t);let e=0;this.rotation.size===Bp.length&&(e=20,this.cycles++,this.rotation.clear());const n=(jM[t]*Math.max(.25,1-this.repeat*.25)+e)*this.variety;this.active||(this.charge=lr(this.charge+n),this.charge>=100&&(this.drive=this.duration=8,this.starts++,this.heat=0,this.hot=!1,this.ramCD=0))}tick(t,e,n,s){this.time+=t,this.idle+=t;for(const[r,o]of this.recent)this.time-o>6&&this.recent.delete(r);return this.power=Math.max(0,this.power-t),this.guard=Math.max(0,this.guard-t),this.ramCD=Math.max(0,this.ramCD-t),this.active&&(this.gain(t*6),this.drive=Math.max(0,this.drive-t),this.active||this.discharge()),this.idle>6&&(this.shield>20&&(this.shield=Math.max(20,this.shield-t*3)),this.active||(this.charge=lr(this.charge-t*3))),this.unleashed?this.heat=0:(!e||this.hot)&&(this.heat=lr(this.heat-t*(this.hot?26:43)*(n?1.45:1)*(this.charge>=33?1.3:1))),this.heat<=35&&(this.hot=!1),this.empty=s?this.empty+t:0,this.empty>=12?(this.empty=0,!0):!1}discharge(){this.drive=this.charge=0,this.rotation.clear(),this.recent.clear(),this.last=void 0}volley(){!this.unleashed&&!this.hot&&(this.heat=lr(this.heat+3.25),this.heat>=100&&(this.hot=!0))}cost(t){return[15,40,50][t]*(this.active?.5:1)}canRam(t){return this.ramCD<=0&&this.shield>=(t===0?25:50)*(this.active?.5:1)}ram(t){return this.canRam(t)?(this.shield-=this.cost(t),this.guard=.38,this.ramCD=1.2,this.power=3,this.heat=0,this.hot=!1,this.ramCount++,this.event("ram"),!0):!1}absorb(t){if(this.guard>0)return 0;const e=Math.max(0,t-this.shield);return this.shield=lr(this.shield-t),e>0&&(this.active?(this.drive=Math.max(0,this.drive-1.5),this.drive||this.discharge()):this.charge=lr(this.charge-15)),e}}function qM(i,t,e,n,s,r){if(r||!i.canRam(t))return!1;const o=e*Math.cos(s)+n*Math.sin(s),a=n*Math.cos(s)-e*Math.sin(s);return(o/(i.active?5.9:4.9))**2+(a/2.6)**2<=1}class YM{field=new Mn({transparent:!0,depthWrite:!1,blending:yn,uniforms:{tier:{value:0},charge:{value:0},clock:{value:0},impact:{value:0},cool:{value:0},gold:{value:0}},vertexShader:`varying vec3 unitP,N,E;
   void main(){unitP=position;N=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);E=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 unitP,N,E;
   uniform float tier,charge,clock,impact,cool,gold;
   void main(){
    vec3 p=normalize(unitP);
    float f=clamp(1.-abs(dot(normalize(N),normalize(E))),0.,1.);
    float arc=atan(p.y,p.x);
    float gaps=smoothstep(.03,.15,abs(sin(arc*6.)));
    float pulse=pow(.5+.5*cos(arc*4.-clock*3.),6.);
    // Measure distance to the silhouette in pixels, even on the flattened top.
    float facing=1.-f;
    float inset=facing/max(.0001,2.*fwidth(facing));
    float outer=1.-smoothstep(.6,2.4,inset);
    float inner=1.-smoothstep(.35,1.55,abs(inset-6.));
    float sweep=pow(.5+.5*cos(16.*p.z+clock*5.),12.);
    float ready=step(.5,tier);
    vec3 col=mix(vec3(.11,.42,.92),vec3(.03,1.,.71),ready);
    col=mix(col,vec3(.025,.82,1.55),step(1.5,tier));
    col=mix(col,vec3(1.65,1.05,.27),gold);
    col=mix(col,vec3(.27,.38,.52),cool);
    float energy=(.42+charge*.48+ready*.27);
    float alpha=outer*(.51+gaps*.64+pulse*.37)+inner*gaps*step(1.5,tier)*.72;
    alpha+=pow(f,1.45)*(.047+sweep*.09+impact);
    alpha+=step(.75,charge)*pulse*f*.15;
    gl_FragColor=vec4(col,clamp(energy*alpha,0.,1.));
   }`});shell=new St(new ei(1,56,32),this.field);vanes=[];wings=[];edge=new Jt({color:3538906,transparent:!0,depthWrite:!1,side:ke,blending:yn});gold=new Jt({color:16768629,toneMapped:!1});deployment=0;time=0;surge=0;constructor(t){this.shell.name="kinetic-envelope",this.shell.renderOrder=4,t.add(this.shell);const e=new ac;e.moveTo(0,.03),e.lineTo(.27,.42),e.lineTo(.94,.13),e.lineTo(.75,-.09),e.lineTo(.22,.22),e.closePath();const n=new Xo(e,{depth:.14,bevelEnabled:!1}),s=new de(2,.14,.57),r=new Ye(.085,.15,2.3,8),o=new Ve({color:5465977,roughness:.34,metalness:.38});for(const a of[-1,1]){for(let f=0;f<4;f++){const d=new St(n,this.edge);d.scale.x=a,t.add(d),this.vanes.push(d)}const c=new jt;c.scale.x=a,t.add(c),this.wings.push(c);const l=new St(s,o);l.position.x=1,c.add(l);const h=new St(s,this.gold);h.position.set(1,.09,.28),h.scale.set(1,.39,.12),c.add(h);for(const f of[1.5,1.87]){const d=new St(r,o);d.rotation.x=-Math.PI/2,d.position.set(f,0,-.52),c.add(d);const p=new St(r,this.gold);p.rotation.x=-Math.PI/2,p.scale.set(.83,.12,.83),p.position.set(f,0,.69),c.add(p)}}}update(t,e,n,s=!1){this.time+=n,this.deployment=kt.damp(this.deployment,!s&&t.canRam(0)?1:0,15,n),this.surge=kt.damp(this.surge,t.active?1:0,11,n);const r=this.deployment,o=this.field.uniforms;o.tier.value=s?0:t.canRam(1)?2:t.canRam(0)?1:0,o.charge.value=t.shield/100,o.clock.value=this.time,o.impact.value=t.guard*3,o.gold.value=+t.active,o.cool.value=+(t.ramCD>0||s),this.shell.visible=t.shield>0||t.guard>0,this.shell.scale.set(4.3+.64*r+this.surge,.98+1.06*r+.44*o.charge.value,4.1+r*(e?2.6:1.6)),this.shell.position.z=-r*.64,this.edge.color.setHex(t.active?16768901:t.ramCD>0?6586001:3669978),this.edge.opacity=.4+.36*r+.12*Math.sin(this.time*(t.shield>74?18:5)),this.vanes.forEach((a,c)=>{const l=c%4,h=c<4?-1:1;a.visible=t.shield>l*25,a.position.set(h*(.26+l*.97+r*.13),.94-l*.12+r*.64,-.87+l*.28-r*(3.6-l*.29)),a.rotation.y=-h*(.18+r*.46),a.rotation.x=.1+r*.34,a.scale.y=.45+r*.98+t.shield*.004}),this.wings.forEach((a,c)=>{const l=c===0?-1:1;a.visible=this.surge>.025,a.position.set(l*(1.75+this.surge*1.5),.15+.27*this.surge,.56),a.scale.x=l*this.surge,a.rotation.z=l*this.surge*.22})}}const KM=`
 uniform float power,time;
 varying vec2 tex;
 varying float compression;
 void main(){
  tex=uv;
  float t=1.-uv.y;
  float a=6.283185*uv.x;
  float flow=t*34.-time*29.;
  float cell=t*(13.+power*14.)+t*t*4.+.14*sin(time*13.);
  compression=.5+.5*cos(cell);
  float noise=sin(3.*a+flow)*.072+sin(7.*a+flow*1.67)*.039;
  float radius=(1.-.53*t-.44*t*t)*(1.-.39*compression+noise*t);
  vec3 p=position;
  p.xz*=radius*(.93+.33*power);
  p.x+=t*t*.063*sin(flow);
  p.y=-t*(.72+power*6.25+.075*sin(time*47.));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,ZM=`
 uniform float power,time,core,drive;
 varying vec2 tex;
 varying float compression;
 void main(){
  float t=1.-tex.y;
  float node=pow(compression,3.);
  vec3 cold=mix(vec3(.055,.15,1.),vec3(.05,.83,1.),node);
  vec3 hot=mix(vec3(.19,.89,1.),vec3(1.),node);
  vec3 colour=mix(cold,hot,core);
  colour=mix(colour,mix(vec3(1.,.21,.025),vec3(1.,.94,.55),core),drive);
  float fade=(1.-smoothstep(.45,1.,t))*(1.-.54*t);
  gl_FragColor=vec4(colour*(1.35+power*2.1),fade*(.12+.52*power)*(.26+node*.7+core*.43));
 }`;class JM{power={value:0};time={value:0};drive={value:0};lights=[];bounce=new Hu(2408447,0,34,1.65);nozzles=[];projected=new T;jets=[new we,new we];get load(){return this.power.value}constructor(t){this.bounce.position.set(0,.12,4.35),t.add(this.bounce);const e=c=>new Mn({uniforms:{power:this.power,time:this.time,drive:this.drive,core:{value:c}},transparent:!0,depthWrite:!1,blending:yn,side:ke,forceSinglePass:!0,vertexShader:KM,fragmentShader:ZM}),n=e(0),s=e(1),r=new Ye(.47,.47,1,20,96,!0),o=new ei(.062,6,4),a=new Jt({color:15138047,toneMapped:!1});for(const c of[-1,1]){const l=t.getObjectByName("nozzle"+c);this.nozzles.push(l);for(const f of[n,s]){const d=new St(r,f);d.rotation.x=-Math.PI/2,d.position.z=.45,f===s&&d.scale.set(.51,.91,.51),d.frustumCulled=!1,l.add(d)}const h=new St(o,a);h.position.set(c*2.62,.035,-.82),t.getObjectByName("wing"+c).add(h),this.lights.push(h)}}project(t){const e=this.projected;for(let n=0;n<2;n++){const s=this.nozzles[n],r=this.jets[n];s.updateWorldMatrix(!0,!1),e.set(0,0,.45).applyMatrix4(s.matrixWorld).project(t),r.x=.5+.5*e.x,r.y=.5+.5*e.y,e.set(0,0,3.2+this.load*5.9).applyMatrix4(s.matrixWorld).project(t),r.z=.5+.5*e.x,r.w=.5+.5*e.y}}update(t,e,n=!1){this.time.value+=t,this.power.value=kt.damp(this.load,Math.pow(Number(e),2),13,t),this.drive.value=kt.damp(this.drive.value,Number(n),14,t),this.bounce.color.setHex(n?16744997:2603775),this.bounce.intensity=2+this.load*(113+8*Math.sin(this.time.value*41));const s=this.time.value%1.55;for(const r of this.lights)r.visible=s<.055||s>.15&&s<.21}}function $M(){const t=new Float32Array(262144),e=new Uint8Array(512*512*4);let n=873;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let o=4,a=.48;o<=512;o*=2,a*=.54){const c=Float32Array.from({length:o*o},s),l=(h,f)=>c[(h&o-1)+o*(f&o-1)];for(let h=0;h<512;h++)for(let f=0;f<512;f++){const d=f*o/512,p=h*o/512,u=Math.floor(d),m=Math.floor(p),g=kt.smoothstep(d-u,0,1),v=kt.smoothstep(p-m,0,1);t[f+h*512]+=a*kt.lerp(kt.lerp(l(u,m),l(u+1,m),g),kt.lerp(l(u,m+1),l(u+1,m+1),g),v)}}for(let o=0;o<t.length;o++){const a=t[o],c=t[(o+t.length-2*512-3)%t.length];e[o*4]=Math.min(255,a*255),e[o*4+1]=kt.clamp(126+(a-c)*1050,0,255),e[o*4+3]=255}const r=new Af(e,512,512);return r.wrapS=r.wrapT=Fa,r.magFilter=Mi,r.minFilter=Vs,r.generateMipmaps=!0,r.needsUpdate=!0,r}const Ca={value:0},QM=`
 uniform sampler2D clouds;
 uniform float skyTime;
 varying vec3 vDirection;
 uniform vec3 zenith,dusk,horizon,sunDirection;
 void main(){
  vec3 d=normalize(vDirection);
  float h=max(.0,d.y);
  float sunDist=length(d-sunDirection);
  float glow=exp(-sunDist*3.9);
  vec3 c=mix(horizon,dusk,smoothstep(.0,.42,h));
  c=mix(c,zenith,smoothstep(.21,.76,h));
  c+=vec3(1.,.29,.085)*glow*1.65;
  vec2 p=d.xz/(h+.038)*vec2(.085,.14)+vec2(.0028*skyTime,.0007*skyTime);
  vec2 a=texture2D(clouds,p).rg;
  vec2 b=texture2D(clouds,p*2.7+vec2(.31,skyTime*.001)).rg;
  float mass=a.r*.82+b.r*.18;
  float density=smoothstep(.39,.61,mass)*smoothstep(.02,.13,h);
  float fringe=1.-smoothstep(.43,.58,mass);
  vec3 under=mix(vec3(.29,.125,.116),vec3(.048,.033,.114),smoothstep(.03,.46,h));
  vec3 rim=vec3(1.,.33,.14)*(.13+glow*2.9)*(fringe+.48*max(.0,a.g-.36));
  c=mix(c,under*(1.17-mass*.83)+rim,density*.93);
  c+=vec3(1.,.54,.18)*exp(-sunDist*13.)*.9;
  c=mix(c,vec3(9.,5.,1.85),(1.-smoothstep(.064,.066,sunDist))*(1.-density*.79));
  // Cool high cirrus and a darker lower hemisphere for the reflection probe.
  float veil=smoothstep(.48,.68,texture2D(clouds,p*vec2(.8,3.)+vec2(.1,.33)).r);
  c+=vec3(.29,.105,.083)*veil*smoothstep(.12,.38,h)*(.28+glow);
  c=mix(vec3(.054,.022,.035),c,smoothstep(-.31,.015,d.y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;class tS{stored=0;loaded=0;wakes=Array.from({length:12},()=>({x:0,y:0,z:999,kind:0}));drop(t,e,n,s){if(n>=0||this.stored||this.loaded)return;const r=this.wakes.find(o=>!o.kind);r&&Object.assign(r,{x:t,y:e,z:n,kind:s})}tick(t,e,n,s,r){let o=1/0,a=0;for(const c of this.wakes){if(!c.kind||(c.z+=e*t,c.z<0))continue;const l=c.kind;c.kind=0,c.z=999;const h=Math.hypot(n-c.x,s-c.y);r&&h<=4&&h<o&&!this.stored&&!this.loaded&&(a=l,o=h)}return a&&(this.stored=a,this.clearWakes()),a}clearWakes(){for(const t of this.wakes)t.kind=0,t.z=999}roll(){return!this.stored||this.loaded?0:(this.loaded=this.stored,this.stored=0,this.loaded)}fire(){const t=this.loaded;return this.loaded=0,t}reset(){this.stored=this.loaded=0,this.clearWakes()}}const eS=4388351,nS=16753461,Vh=i=>new Jt({color:i,toneMapped:!1,side:ke});function Hp(i,t){const e=new ac;return i.forEach(([n,s],r)=>r?e.lineTo(n,s):e.moveTo(n,s)),e.closePath(),new Xo(e,{depth:t,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:1,steps:1})}function Gp(i){const t=[],e=[];function n(r,o,a,c,l){const h=t.length/3;for(const f of[o-a,o+a])t.push(f*Math.cos(r),f*Math.sin(r),c);l&&e.push(h-2,h-1,h,h,h-1,h+1)}for(let r=0;r<(i?3:2);r++){const o=r*2*Math.PI/(i?3:2);if(i)for(let a=0;a<=20;a++){const c=a/20;n(o+c*1.82,1.05-.25*c,.015+.084*c,0,a>0)}else for(const a of[.77,1.04])n(o-.81,a,.026,0,!1),n(o,a*.78,.085,0,!0),n(o+.81,a,.026,0,!0)}const s=new Le;return s.setAttribute("position",new ne(t,3)),s.setIndex(e),s}class iS{constructor(t,e){this.player=e;const n=new Ve({color:2372938,metalness:.51,roughness:.39,flatShading:!0}),s=new Ve({color:12768477,metalness:.42,roughness:.36,flatShading:!0}),r=Hp([[0,0],[.3,-.09],[1.23,.04],[1.52,.36],[1.07,.31],[.7,.21],[.16,.28]],.42),o=Hp([[.51,.15],[1.16,.12],[1.39,.29],[1.06,.23],[.71,.23]],.04),a=new Ye(.36,.4,.9,10),c=new Ye(.29,.29,.08,10),l=new de(.1,.08,.58);for(const h of[-1,1]){const f=new jt;f.name="forge-wing-"+h,f.position.set(h*2.03,.43,1.24),f.scale.x=h,e.add(f);const d=new jt;f.add(d);const p=new St(r,s);d.add(p);const u=new St(o,this.idle);u.position.z=.46,d.add(u);const m=new jt;m.position.z=.26,f.add(m);const g=new St(a,n);g.rotation.x=Math.PI/2,m.add(g);const v=new St(c,n);v.rotation.x=Math.PI/2,v.position.z=.48,m.add(v);for(let _=0;_<6;_++){const x=new St(l,s),w=_*Math.PI/3;x.position.set(.36*Math.cos(w),.36*Math.sin(w),.15),x.rotation.z=w,m.add(x)}const y=new St(this.split,this.splitMat);y.position.z=.81,y.scale.setScalar(.28),f.add(y),this.arms.push({pivot:d,drum:m,tip:u,mode:y,sign:h})}for(let h=0;h<12;h++){const f=new St(this.split,this.splitMat);f.visible=!1,f.name="slipstream-"+h,t.add(f),this.wakes.push(f)}}player;arms=[];split=Gp(!1);drill=Gp(!0);splitMat=Vh(eS);drillMat=Vh(nS);idle=Vh(5400440);wakes=[];clock=0;open=0;spin=0;update(t,e,n,s,r,o,a){this.clock+=t;const c=n||s,l=c===2?this.drillMat:this.splitMat,h=Math.min(1,Math.max(0,o)*4);this.open=kt.lerp(this.open,(e?.91:n?.63:s?.29:.03)+h*.19,1-Math.exp(-t*15)),this.spin+=t*(e?9:n?3:r?.45:0)+t*h*15;for(const f of this.arms)f.pivot.rotation.z=this.open,f.pivot.rotation.y=-.43*this.open,f.drum.rotation.z=this.spin,f.drum.position.z=.26+.13*h,f.mode.visible=!!c,f.mode.material=l,f.mode.geometry=c===2?this.drill:this.split,f.mode.rotation.z=c===2?this.spin:0,f.tip.material=c?l:e?this.splitMat:this.idle,f.tip.scale.y=1+.27*h;for(let f=0;f<this.wakes.length;f++){const d=this.wakes[f],p=a[f];if(d.visible=!!(this.player.visible&&p&&p.z<6&&p.kind),!d.visible)continue;const u=p.kind===2;d.material=u?this.drillMat:this.splitMat,d.geometry=u?this.drill:this.split,d.position.set(p.x,p.y,p.z),d.rotation.z=u?this.clock*2.25:0,d.scale.setScalar(3.05+.12*Math.sin(this.clock*6+f))}}}function sS(){const t=new Uint8Array(262144);let e=1781;const n=[4,8,16,32,64,128,256].map(r=>{const o=Float32Array.from({length:r*r},()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296);return(a,c)=>{const l=a*r/256,h=c*r/256,f=Math.floor(l),d=Math.floor(h),p=(g,v)=>o[(g&r-1)+r*(v&r-1)],u=l-f,m=h-d;return kt.lerp(kt.lerp(p(f,d),p(f+1,d),u),kt.lerp(p(f,d+1),p(f+1,d+1),u),m)}});for(let r=0;r<256;r++)for(let o=0;o<256;o++){const[a,c,l,h,f,d,p]=n.map(m=>m(o,r)),u=(r*256+o)*4;t[u]=255*(.4*a+.25*c+.2*l+.1*h+.05*f),t[u+1]=255*(.2*f+.3*d+.5*p),t[u+2]=255*Math.abs(l*.55+h*.3+f*.15-.5)*2,t[u+3]=255}const s=new Af(t,256,256);return s.wrapS=s.wrapT=Fa,s.generateMipmaps=!0,s.minFilter=lg,s.magFilter=Mi,s.needsUpdate=!0,s}const js={value:0};function rS(i){const t=sS();for(const e of["rock","rockSolid","hull","plate","edge","enemy","concrete","structure","pipe"]){const n=i[e],s=e.startsWith("rock"),r=s||["concrete","structure","pipe"].includes(e);n.customProgramCacheKey=()=>s?"strata":r?"weathered":"airframe",n.onBeforeCompile=o=>{o.uniforms.surfaceNoise={value:t},o.uniforms.travel=js,o.vertexShader=`varying vec3 surfaceP;uniform float travel;
`+o.vertexShader.replace("#include <project_vertex>",`
    vec4 localSurface=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     localSurface=instanceMatrix*localSurface;
    #endif
    surfaceP=${r?"(modelMatrix*localSurface).xyz-vec3(0.,0.,travel)":"localSurface.xyz"};
    #include <project_vertex>`),o.fragmentShader=`varying vec3 surfaceP;uniform sampler2D surfaceNoise;
`+o.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 sp=surfaceP;
    vec2 st=vec2(sp.x+.34*sp.y,sp.z+.77*sp.y);
    ${s?`
    // Project on all three axes. The longitudinal periods divide the scroll cycle.
    vec3 dxP=dFdx(sp),dyP=dFdy(sp);
    vec3 face=normalize(cross(dxP,dyP));
    vec3 weights=pow(abs(face),vec3(4.));
    weights/=max(.00001,dot(weights,vec3(1.)));
    vec3 q=sp/48.;
    vec3 coarse=texture2D(surfaceNoise,q.zy).rgb*weights.x+
                texture2D(surfaceNoise,q.xz).rgb*weights.y+
                texture2D(surfaceNoise,q.xy).rgb*weights.z;
    vec3 fine=sp/6.;
    vec3 grain=texture2D(surfaceNoise,fine.zy).rgb*weights.x+
               texture2D(surfaceNoise,fine.xz).rgb*weights.y+
               texture2D(surfaceNoise,fine.xy).rgb*weights.z;
    float axis=sp.z+.47*sp.x;
    float shift=texture2D(surfaceNoise,vec2(axis/96.,sp.y/40.)).r;
    float h=sp.y+sp.x*.047+shift*5.+.58*coarse.r+.11*grain.r;
    vec3 bed=texture2D(surfaceNoise,vec2(axis/64.,h/14.)).rgb;
    float striation=texture2D(surfaceNoise,vec2(axis/32.,h/3.)).r;
    float fissure=texture2D(surfaceNoise,vec2(axis/16.+.08*shift,h/54.)).b;
    float crack=(1.-smoothstep(.01,.085,fissure))*smoothstep(.31,.62,coarse.r);
    float seam=(1.-smoothstep(.08,.24,bed.b))*smoothstep(.48,.71,striation);
    float dust=smoothstep(.42,.94,face.y)*smoothstep(.16,.68,grain.r+.18*coarse.r);
    float ochre=smoothstep(.29,.67,bed.r*.77+coarse.r*.23);
    vec3 tint=mix(vec3(.51,.24,.34),vec3(2.54,1.13,.56),ochre);
    float salt=smoothstep(.56,.75,bed.r*.64+striation*.36);
    tint=mix(tint,vec3(2.68,1.78,1.04),salt*.82);
    tint=mix(tint,vec3(1.66,1.12,.84),dust*.84);
    // Cool, iron-rich lower beds contrast with sun-bleached caprock.
    tint*=mix(vec3(.64,.81,1.32),vec3(1.06,1.,.95),smoothstep(-2.,19.,sp.y+4.*coarse.r));
    float cavities=1.-.35*crack-.32*seam;
    diffuseColor.rgb*=tint*cavities*(.38+.54*grain.r+.31*grain.g+.36*striation);
    float relief=.17*coarse.r+.046*grain.r+.027*striation-.019*crack-.017*seam;
    `:`
    vec3 wear=texture2D(surfaceNoise,st*${r?".12":"1.45"}).rgb;
    float scratch=texture2D(surfaceNoise,st*vec2(8.,.52)).g;
    diffuseColor.rgb*=.72+.39*wear.r+.21*scratch;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.32,.24),.25*smoothstep(.54,.8,wear.b));
    `}`),s&&(o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.4+.5*smoothstep(.21,.77,coarse.r*.49+grain.g*.24+striation*.27+dust*.26),.4,.9);
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    // Surface-gradient bump mapping in view coordinates, independent of mesh UVs.
    vec3 px=-dFdx(vViewPosition),py=-dFdy(vViewPosition);
    vec3 tx=cross(py,normal),ty=cross(normal,px);
    float det=dot(px,tx);
    vec3 gradient=sign(det)*(dFdx(relief)*tx+dFdy(relief)*ty);
    normal=normalize(normal-gradient/max(.00001,abs(det))*.64);
   `).replace("#include <opaque_fragment>",`
    vec3 sunView=normalize(mat3(viewMatrix)*vec3(${Bl.toArray().join(",")}));
    float backLight=pow(max(0.,dot(-normalize(vViewPosition),sunView)),3.);
    float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
    float thinRock=0.;
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS == 2
     // Approximate optical thickness along the incoming light. The first
     // occluder wins, so a second ridge behind a thick one stays dark.
     vec3 sc=vDirectionalShadowCoord[1].xyz;
     if(all(greaterThan(sc,vec3(0.)))&&all(lessThan(sc,vec3(1.)))){
      float entry=unpackRGBAToDepth(texture2D(directionalShadowMap[1],sc.xy));
      float thickness=max(0.,sc.z-entry)*439.;
      thinRock=smoothstep(.12,.52,thickness)*exp(-thickness*.53)*(.35+.65*striation);
     }
    #endif
    outgoingLight+=.1*vec3(1.,.28,.075)*thinRock*backLight*(.3+edgeLight*3.);
    #include <opaque_fragment>
   `))}}}const ha="#49e5ff",vn="#ffac62",Xi="#d8faff",ua="#ffffff",ho=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));class oS{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.resize()}canvas;ctx;w=0;h=0;dpr=1;sparks=[];streams=[];waves=[];pulse={boost:0,roll:0,missile:0};hit=0;denied=0;timer=0;glowTick=0;lastFrame;reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;resize(){this.w=innerWidth,this.h=innerHeight,this.dpr=Math.min(devicePixelRatio,1.5),this.canvas.width=this.w*this.dpr,this.canvas.height=this.h*this.dpr}reset(){this.sparks=[],this.streams=[],this.waves=[],this.pulse={boost:0,roll:0,missile:0},this.hit=this.denied=0,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}pos(t,e=this.lastFrame){const n=e?.touch??!1;if(n&&this.h<500&&this.w>this.h)return{x:this.w*(t==="boost"?.36:t==="roll"?.5:.64),y:this.h-50};const s=this.h-(n?183:96),r=Math.max(65,Math.min(125,this.w*.145));return t==="boost"?{x:r,y:s}:t==="missile"?{x:this.w-r,y:s}:{x:this.w/2,y:s}}spark(t,e,n,s=140){this.reduce&&(n=Math.ceil(n/3));for(let r=0;r<n&&this.sparks.length<240;r++){const o=Math.random()*Math.PI*2,a=s*(.25+Math.random()*.75);this.sparks.push({x:t.x,y:t.y,vx:Math.cos(o)*a,vy:Math.sin(o)*a,age:0,life:.22+Math.random()*.44,color:e,size:.7+Math.random()*2.4})}}wave(t,e,n,s=!1){this.waves.length>16&&this.waves.shift(),this.waves.push({x:t.x,y:t.y,age:0,life:s?.7:.44,radius:n,color:e,kill:s})}transfer(t,e,n=5){const s=e==="boost"?ha:e==="roll"?vn:Xi;this.pulse[e]=1;for(let r=0;r<n&&this.streams.length<70;r++)this.streams.push({from:{...t},to:e,age:-r*.018,life:.33+Math.random()*.25,bend:(Math.random()-.5)*150,color:s,size:1.4+Math.random()*2})}impact(t,e=!1,n=!1){this.hit=e?.32:.13,this.spark(t,e?vn:Xi,e?n?65:25:5,e?250:100),this.wave(t,e?vn:Xi,e?n?180:80:21,e),e&&this.wave(t,"#bdedff",n?100:36,!0)}charge(t){this.pulse.roll=1,this.wave(t,vn,105),this.spark(t,vn,22,180)}activate(t){this.pulse.boost=1,this.wave(t,vn,125),this.spark(t,vn,12,210)}reload(t,e){this.pulse.roll=1,this.pulse.missile=1,this.wave(t,Xi,170),this.wave(t,vn,95),this.spark(t,Xi,30,260),this.transfer(t,"missile",e*8)}evade(t){this.pulse.roll=1,this.wave(t,ha,115),this.spark(t,ha,18,200)}routeReward(t,e){this.wave(t,e,Math.max(this.w,this.h)*.55,!0),this.wave(t,"#ffffff",190,!0),this.wave(t,e,95,!0),this.spark(t,e,70,360),this.spark(t,"#ffffff",28,280),this.pulse.boost=this.pulse.roll=this.pulse.missile=1}launch(t){this.pulse.missile=.75,this.wave(t,Xi,45),this.spark(t,Xi,12,150)}reject(){this.denied=.38,this.pulse.missile=.4}line(t,e,n,s=1,r=1){const o=this.ctx;o.globalAlpha=r,o.strokeStyle=n,o.lineWidth=s,o.beginPath(),o.moveTo(t.x,t.y),o.lineTo(e.x,e.y),o.stroke(),o.globalAlpha=1}arc(t,e,n,s,r,o,a=1,c=0){const l=this.ctx;l.globalAlpha=a,l.strokeStyle=r,l.shadowColor=r,l.shadowBlur=c,l.lineWidth=o,l.beginPath(),l.arc(t.x,t.y,e,n,s),l.stroke(),l.shadowBlur=0,l.globalAlpha=1}text(t,e,n,s,r=11){const o=this.ctx;o.font="italic 800 "+r+"px Arial, sans-serif",o.textAlign="center",o.fillStyle=s,o.shadowColor="#071c21",o.shadowBlur=5,o.fillText(t,e,n),o.shadowBlur=0}flare(t,e,n,s){const r=this.ctx;r.globalAlpha=s;const o=r.createRadialGradient(t.x,t.y,0,t.x,t.y,n);o.addColorStop(0,"#ffffff"),o.addColorStop(.12,e),o.addColorStop(1,"#00000000"),r.fillStyle=o,r.beginPath(),r.arc(t.x,t.y,n,0,Math.PI*2),r.fill(),r.globalAlpha=1}draw(t,e){this.lastFrame=e;const n=this.ctx;this.timer+=t,this.glowTick+=t,this.hit=Math.max(0,this.hit-t),this.denied=Math.max(0,this.denied-t);for(const J of["boost","roll","missile"])this.pulse[J]=Math.max(0,this.pulse[J]-t*2.2);n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.w,this.h),n.lineCap="round",n.lineJoin="round";const s=e.touch&&this.h<500&&this.w>this.h,r=this.w<600||s,o=s?27:r?37:49,a=this.pos("boost"),c=this.pos("roll"),l=this.pos("missile"),h=22,f=r?104:89,d=r?76:132;this.text("HULL "+Math.ceil(e.health)+"%",h+d/2,f-10,e.health<30?"#ff607d":"#a6d9ee",9),this.line({x:h,y:f},{x:h+d,y:f},"#171830",7,.85),this.line({x:h,y:f},{x:h+d*ho(e.health/100),y:f},e.health<30?"#ff3b69":"#67ecff",4,e.health<30?.7+.25*Math.sin(e.clock*7):1);const p=e.core,u="#45ffda",m="#ffdc79",g=f+14;for(let J=0;J<10;J++){const j=h+J*d/10;this.line({x:j,y:g},{x:j+d/10-3,y:g},"#101d2d",7,.85);const yt=ho(p.shield/10-J);yt&&this.line({x:j,y:g},{x:j+(d/10-3)*yt,y:g},u,5,.98)}const v=e.training||e.rolling?"SHIELD":p.ramCD>0?"RAM "+p.ramCD.toFixed(1):p.canRam(1)?"HEAVY RAM":p.canRam(0)?"RAM READY":"SHIELD";this.text(Math.floor(p.shield)+"  "+v,h+d/2,g+16,u,r?8:10);const y=p.active?p.drive/p.duration:p.charge/100,_=Math.min(this.w*.44,320),x=(this.w-_)/2,w=s?this.h-6:e.touch?a.y+o+42:this.h-9;for(let J=0;J<30;J++){const j=x+_*J/30,yt=_/30-2;this.line({x:j,y:w},{x:j+yt,y:w},"#11192d",6,.86),J<y*30&&this.line({x:j,y:w},{x:j+yt,y:w},p.active?ua:m,p.active?6:4,1)}const A=p.active?"OVERDRIVE  "+p.drive.toFixed(1)+"s":p.power>0?"CANNON  +  "+p.power.toFixed(1)+"s":p.charge>=66?"SUPERCHARGED":p.charge>=33?"REDLINE":"DRIVE "+Math.floor(p.charge)+"%";this.text(A,s?h+d/2:this.w/2,s?g+34:w-7,m,s?9:10);for(const J of[-.68,Math.PI-.68]){const j=p.unleashed?1:p.heat/100;j>0&&this.arc(e.aim,32,J,J+j*1.36,p.unleashed?m:p.hot?"#ff3654":"#ff9852",p.hot?5:3,.98,5)}const C=Math.PI*.75,P=Math.PI*1.5,M=e.boost>=98,b=e.boosting?vn:ha;this.arc(a,o+9,C,C+P,"#092327",3,.65);for(let J=0;J<20;J++){const j=C+J*P/20,yt=P/20*.76;this.arc(a,o,j,j+yt,"#092b32",7,.9);const Wt=ho(e.boost/100*20-J);Wt>0&&this.arc(a,o,j,j+yt*Wt,b,7,.9,M||this.pulse.boost>0?13:4)}const L=M?.75+.18*Math.sin(e.clock*5):this.pulse.boost*.8;L>0&&this.arc(a,o+6,C,C+P,b,3,L,15),this.text(p.active?"∞":String(Math.floor(e.boost)),a.x,a.y+7,M?ua:b,r?24:30),this.text("BOOST",a.x,a.y+24,"#c3dfdb",10);const D=s?24:r?31:41,O=e.armed,K=O?vn:"#e9ae70";this.arc(c,D,C,C+P,"#293234",6,.85),e.charge>0&&this.arc(c,D,C,C+P*e.charge,K,6,1,O?16:6);const B=e.clock*2.2;O&&(this.arc(c,D+8,B,B+1.65,vn,3,.9,13),this.arc(c,D+8,B+Math.PI,B+Math.PI+1.65,vn,3,.9,13)),this.arc(c,13,-2.7,1.7,O?ua:"#9fb7b6",2,1,O?8:0),n.fillStyle=O?ua:"#9fb7b6",n.beginPath(),n.moveTo(c.x+1,c.y+13),n.lineTo(c.x-7,c.y+8),n.lineTo(c.x-6,c.y+17),n.closePath(),n.fill(),this.text(e.rollCooldown>0?e.rollCooldown.toFixed(1):"ROLL",c.x,c.y+D+(s?10:12),O?vn:"#bdcec0",10),O&&!e.rollReady&&this.arc(c,D-7,C,C+P*.35,"#c9b5a1",2,.7);const V=Math.min(16,(r?85:116)/Math.max(1,e.capacity)),Y=r?30:37;this.text(p.active?"SALVO":e.missiles===0?"REARM "+Math.ceil(12-p.empty):"MSL "+e.missiles+"/"+e.capacity,l.x,l.y-30,"#c3dfdb",10);for(let J=0;J<e.capacity;J++){const j=l.x+(J-(e.capacity-1)/2)*V,yt=l.y+3,Wt=p.active||J<e.missiles;n.save(),n.translate(j,yt),n.shadowBlur=Wt?this.pulse.missile>0?18:6:0,n.shadowColor=Xi,n.fillStyle=Wt?Xi:"#18383f",n.strokeStyle=Wt?"#9ae4f0":"#547274",n.lineWidth=1,n.beginPath(),n.moveTo(0,-Y/2),n.lineTo(4,-Y/2+8),n.lineTo(4,Y/2-5),n.lineTo(6,Y/2),n.lineTo(-6,Y/2),n.lineTo(-4,Y/2-5),n.lineTo(-4,-Y/2+8),n.closePath(),n.fill(),n.stroke(),n.restore()}e.missileCd>0&&this.arc(l,26,-Math.PI/2,-Math.PI/2+6.28*ho(e.missileCd/.4),Xi,2,.7),this.denied>0&&this.arc(l,31,0,Math.PI*2,"#ff7867",2,this.denied/.38),n.globalCompositeOperation="lighter";const G=e.plane,ht=r?36:51;if(e.boosting||e.charge>0||e.rolling){const J=C+P*e.charge;this.arc(G,ht,C,C+P,"#a46d39",2,.16),e.charge>0&&this.arc(G,ht,C,J,vn,3,O?.85:.6,O?12:4)}if(O&&(this.arc(G,ht+7,B,B+.55,vn,4,.92,14),this.arc(G,ht+7,B+Math.PI,B+Math.PI+.55,vn,4,.92,14),this.glowTick>.085)){const J=Math.random()*Math.PI*2;this.spark({x:G.x+Math.cos(J)*ht,y:G.y+Math.sin(J)*ht},vn,3,45)}M&&this.glowTick>.085&&this.spark({x:a.x+Math.cos(C+P)*o,y:a.y+Math.sin(C+P)*o},ha,3,80),e.boosting&&this.glowTick>.085&&(this.spark({x:a.x,y:a.y-5},vn,2,80),this.transfer(a,"roll",1)),this.glowTick>.085&&(this.glowTick=0);for(let J=this.streams.length-1;J>=0;J--){const j=this.streams[J];if(j.age+=t,j.age<0)continue;const yt=ho(j.age/j.life),Wt=this.pos(j.to),ue=1-yt,re=j.from.x*ue+Wt.x*yt+Math.sin(yt*Math.PI)*j.bend,$=j.from.y*ue+Wt.y*yt-Math.sin(yt*Math.PI)*55,st=Math.max(0,yt-.075),At=j.from.x*(1-st)+Wt.x*st+Math.sin(st*Math.PI)*j.bend,It=j.from.y*(1-st)+Wt.y*st-Math.sin(st*Math.PI)*55;this.line({x:At,y:It},{x:re,y:$},j.color,j.size,Math.sin(yt*Math.PI)*.9+.1),this.flare({x:re,y:$},j.color,8,j.size*.14),yt>=1&&(this.pulse[j.to]=Math.max(this.pulse[j.to],.7),this.streams.splice(J,1))}for(let J=this.waves.length-1;J>=0;J--){const j=this.waves[J];j.age+=t;const yt=j.age/j.life;if(yt>=1){this.waves.splice(J,1);continue}const Wt=5+(1-Math.pow(1-yt,2))*j.radius;this.arc(j,Wt,0,Math.PI*2,j.color,j.kill?3:2,(1-yt)*.75,9),yt<.28&&this.flare(j,j.color,Wt*.6+12,(1-yt/.28)*.45)}for(let J=this.sparks.length-1;J>=0;J--){const j=this.sparks[J];if(j.age+=t,j.age>=j.life){this.sparks.splice(J,1);continue}j.x+=j.vx*t,j.y+=j.vy*t,j.vy+=25*t;const yt=1-j.age/j.life;this.line({x:j.x-j.vx*.038,y:j.y-j.vy*.038},j,j.color,j.size,yt),yt>.6&&this.flare(j,j.color,5,yt*.35)}if(this.hit>0){const J=e.aim,j=this.hit/.32;for(let yt=0;yt<4;yt++){const Wt=Math.PI/4+yt*Math.PI/2,ue=Math.cos(Wt),re=Math.sin(Wt);this.line({x:J.x+ue*18,y:J.y+re*18},{x:J.x+ue*26,y:J.y+re*26},this.hit>.16?"#ff89bd":ua,2,ho(j*1.8))}}n.globalCompositeOperation="source-over"}}function aS(i,t){const e=new Float32Array(Math.ceil(i*.16));let n=12345+t,s=0,r=0;const o=2*Math.PI,a=[1,.96,1.04,.985][t%4];for(let c=0;c<e.length;c++){const l=c/i,h=(n=Math.imul(n,1664525)+1013904223>>>0)/2147483648-1;s+=(h-s)*(1-Math.exp(-o*740/i)),r+=(h-r)*(1-Math.exp(-o*4100/i));const f=o*a*(82*l+1.65*(1-Math.exp(-112*l))),d=(.62*Math.sin(f)+.35*Math.sin(f*2.12))*Math.exp(-39*l),p=(1.85*s+.68*(r-s))*Math.exp(-63*l),u=l-.032,m=u<0?0:(.24*Math.sin(o*730*u)+.17*Math.sin(o*1273*u)+.6*r)*Math.exp(-132*u);e[c]=.78*Math.tanh((d+p+m)*1.6)*Math.min(1,l*1800)*Math.min(1,(.16-l)*200)}return e}class cS{ctx;master;effects;music;musicFilter;engineGain;engineFilter;engine;engineB;windGain;windFilter;noise;overdrive=!1;piston=0;beat=0;chargeLaser(t){const e=210+t*690;this.tone(e,e*1.6,.35,.145,"triangle"),this.tone(e*2.02,e*2.6,.15,.045,"square"),this.noiseBurst(.32,.14,"bandpass",e,4*e,2)}fireLaser(){this.tone(167,31,.9,.33,"sine"),this.tone(1230,76,1.35,.14,"sawtooth"),this.noiseBurst(1.35,.54,"lowpass",5600,340)}intercept(){this.noiseBurst(.22,.13,"highpass",3100,920),this.tone(1120,820,.085,.058,"square"),this.tone(600,420,.12,.051,"triangle",.092)}escapePulse(t){const e=t?1060:745;this.tone(e,e*.86,.105,.068,"triangle"),t&&this.tone(e,e*.86,.08,.06,"triangle",.16)}freight(){for(const t of[82,123,166])this.tone(t*1.12,t,.91,.09,"sawtooth");this.noiseBurst(1.18,.49,"lowpass",870,113)}prime(){this.tone(260,890,.48,.092,"triangle"),this.pawl(.19,720,.6)}battery(){this.noiseBurst(.21,.33,"lowpass",2200,170),this.tone(149,43,.23,.29,"sine")}catchRound(t){this.tone(1900,540+t*180,.105,.073,"triangle"),this.pawl(.085,830+t*310,.76),this.tone(260+t*145,260+t*145,t===3?.36:.18,.11,"sine",.09),t===3&&this.tone(1110,1430,.33,.055,"triangle",.16)}returnFire(t){this.pawl(0,540+t*300,.84),this.tone(680+t*230,100,.17,.15,"triangle"),this.noiseBurst(.105,.23,"bandpass",4800,640)}shieldHit(){this.tone(1470,235,.17,.13,"triangle"),this.noiseBurst(.14,.24,"bandpass",5600,710)}ram(){this.noiseBurst(.34,.75,"lowpass",6500,80),this.tone(195,32,.45,.48,"sine"),this.tone(835,90,.23,.22,"sawtooth",.035)}surge(t){this.tone(t?75:560,t?610:62,.56,.14,"sawtooth"),this.noiseBurst(.5,.42,"bandpass",t?235:3700,t?3700:235)}strainUntil=0;drums=[];barrel=0;lastShot=-1;theme;themeLoading=!1;mute=!1;active=0;lastAlarm=0;lastImpact=0;duck=0;get blocked(){return!!this.ctx&&this.ctx.state!=="running"}resumeIfSuspended(){const t=this.ctx;t&&!this.mute&&t.state!=="running"&&t.state!=="closed"&&t.resume().catch(()=>{})}result(t){this.tone(t?360:190,t?1180:42,.48,.13,"triangle"),this.noiseBurst(.2,.18,"lowpass",t?3200:1200,140)}start(){if(!this.ctx)try{const t=new AudioContext;this.ctx=t;const e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=4,e.attack.value=.004,e.release.value=.14,e.connect(t.destination),this.master=t.createGain(),this.master.gain.value=this.mute?0:.8,this.master.connect(e),this.effects=t.createGain(),this.effects.gain.value=.8,this.effects.connect(this.master),this.music=t.createGain(),this.music.gain.value=.62,this.musicFilter=t.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=18e3,this.musicFilter.connect(this.music),this.music.connect(this.master);const n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=n.getChannelData(0);let r=0;for(let a=0;a<s.length;a++)r=r*.94+(Math.random()*2-1)*.06,s[a]=r*3;this.noise=n;for(let a=0;a<4;a++){const c=aS(t.sampleRate,a),l=t.createBuffer(1,c.length,t.sampleRate);l.getChannelData(0).set(c),this.drums.push(l)}this.engineGain=t.createGain(),this.engineGain.gain.value=0,this.engineFilter=t.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=210,this.engineFilter.Q.value=.7,this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.effects),this.engine=t.createOscillator(),this.engine.type="sawtooth",this.engine.frequency.value=72,this.engine.connect(this.engineFilter),this.engine.start(),this.engineB=t.createOscillator(),this.engineB.type="triangle",this.engineB.frequency.value=36,this.engineB.connect(this.engineFilter),this.engineB.start(),this.windGain=t.createGain(),this.windGain.gain.value=0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=700,this.windFilter.Q.value=.55,this.windFilter.connect(this.windGain),this.windGain.connect(this.effects);const o=t.createBufferSource();o.buffer=n,o.loop=!0,o.connect(this.windFilter),o.start()}catch{return}this.resumeIfSuspended(),this.loadTheme()}async loadTheme(){if(!(this.themeLoading||this.theme||!this.ctx||!this.musicFilter)){this.themeLoading=!0;try{const t=await fetch("./audio/flight-theme.ogg");if(!t.ok)return;const e=await this.ctx.decodeAudioData(await t.arrayBuffer()),n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,n.connect(this.musicFilter),n.start(),this.theme=n}catch{}finally{this.themeLoading=!1}}}setMuted(t){this.mute=t;const e=this.ctx;e&&this.master&&this.master.gain.setTargetAtTime(t?0:.8,e.currentTime,.04)}update(t,e,n,s,r,o,a=n?55:30,c=0){if(e&&this.overdrive){if(this.piston-=t,this.piston<=0){this.piston+=.125;const m=this.beat++%8;m%4===0&&this.tone(142,38,.18,.22,"sine"),(m===2||m===6)&&this.noiseBurst(.14,.13,"bandpass",2600,540),this.noiseBurst(.042,m%2?.05:.025,"highpass",7100,4500)}}else this.beat=this.piston=0;const l=this.ctx;if(!l||l.state!=="running")return;const h=l.currentTime;this.duck=Math.max(0,this.duck-t);const f=Math.min(1.75,Math.max(-.35,(a-30)/25)),d=Math.min(1,Math.abs(s));e||(this.strainUntil=0);const p=Math.min(1,Math.max(0,(this.strainUntil-h)*2)),u=e?.065+p*.044+f*.05+d*.018:0;this.engineGain?.gain.setTargetAtTime(u,h,.08),this.engine?.frequency.setTargetAtTime(70+(this.overdrive?57:0)+p*40+f*78+d*19,h,.12),this.engineB?.frequency.setTargetAtTime(35+p*13+f*39+d*9,h,.12),this.engineFilter?.frequency.setTargetAtTime(185+p*540+f*1080+d*260,h,.1),this.windGain?.gain.setTargetAtTime(e?.042+f*.085+d*.035+c*.081:0,h,.09),this.windFilter?.frequency.setTargetAtTime(720+f*1320+d*500-c*480,h,.1),this.musicFilter?.frequency.setTargetAtTime(o||this.duck>0?750:16e3,h,o||this.duck>0?.035:.28),this.music?.gain.setTargetAtTime(e?h-this.lastShot<.19?.29:.54:.34,h,.15),e&&r<30&&h-this.lastAlarm>1.8&&(this.lastAlarm=h,this.tone(660,480,.12,.075,"square"),this.tone(660,480,.12,.07,"square",.19))}horn(){for(const t of[57,85,114])this.tone(t*1.09,t,2.6,.135,"sawtooth");this.noiseBurst(1.7,.2,"lowpass",380,65)}bulkhead(t){this.noiseBurst(.44,.27,"bandpass",t?350:1500,t?1800:260),this.tone(t?50:200,t?225:38,.45,.15,"sawtooth"),this.tone(145,36,.23,.24,"sine",.13)}skim(){for(const t of[0,.095])this.tone(1960,740,.064,.13,"square",t);this.tone(85,175,.45,.16,"triangle")}skipCrack(){this.noiseBurst(.23,.38,"bandpass",6200,380,1.2),this.tone(450,58,.14,.35,"sawtooth"),this.tone(105,44,.31,.3,"sine")}tone(t,e,n,s,r="triangle",o=0){const a=this.ctx;if(!a||a.state!=="running"||!this.effects||this.mute||this.active>=48)return;const c=a.currentTime+o,l=a.createOscillator(),h=a.createGain();l.type=r,l.frequency.setValueAtTime(Math.max(20,t),c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+n),h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(s,c+.006),h.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h),h.connect(this.effects),this.active++,l.start(c),l.stop(c+n+.01),l.onended=()=>{l.disconnect(),h.disconnect(),this.active--}}noiseBurst(t,e,n,s,r,o=.7,a=0){const c=this.ctx;if(!c||c.state!=="running"||!this.effects||!this.noise||this.mute||this.active>=48)return;const l=c.currentTime+a,h=c.createBufferSource(),f=c.createGain(),d=c.createBiquadFilter();h.buffer=this.noise,d.type=n,d.Q.value=o,d.frequency.setValueAtTime(s,l),d.frequency.exponentialRampToValueAtTime(Math.max(25,r),l+t),f.gain.setValueAtTime(e,l),f.gain.exponentialRampToValueAtTime(.001,l+t),h.connect(d),d.connect(f),f.connect(this.effects),this.active++,h.start(l,Math.random()*.5),h.stop(l+t),h.onended=()=>{h.disconnect(),d.disconnect(),f.disconnect(),this.active--}}beep(t,e=.12,n="square",s=.055,r=t*.75){this.tone(t,r,e,s,n)}fire(t){const e=this.ctx;if(!e||e.state!=="running"||!this.effects||this.mute||!this.drums.length)return;const n=e.currentTime,s=n-this.lastShot>.18;this.lastShot=n;const r=e.createBufferSource();r.buffer=this.drums[this.barrel++%4],r.playbackRate.value=this.overdrive?.86:t?1.09:1,r.connect(this.effects),r.onended=()=>r.disconnect(),r.start(),s&&this.tone(155,48,.13,.22,"sine")}hit(t){const e=this.ctx?.currentTime??0;e-this.lastImpact<.045||(this.lastImpact=e,this.noiseBurst(.075,.16,"bandpass",t?3800:1500,750,2.7),this.tone(t?1650:980,360,.075,.035,"triangle"),t&&this.tone(2710,1340,.08,.082,"triangle"))}explosion(t){this.noiseBurst(t?.85:.32,t?.52:.27,"lowpass",t?2500:3600,90,.65),this.tone(t?91:130,29,t?.65:.24,t?.32:.2,"sine"),this.noiseBurst(t?.48:.18,.12,"highpass",1800,600,.5)}secondary(t){this.noiseBurst(t?.47:.19,t?.36:.14,"lowpass",1750,84,.72),this.tone(t?77:146,33,t?.38:.12,t?.31:.12,"sine")}missile(){this.pawl(0,1140,.86),this.pawl(.048,570,.76);const t=this.ctx;t&&(this.lastShot=t.currentTime),this.tone(210,39,.19,.43,"sine"),this.noiseBurst(.13,.85,"lowpass",5400,420),this.noiseBurst(.52,.75,"bandpass",650,3800,.9),this.tone(320,1300,.23,.095,"triangle",.025)}pawl(t,e,n){this.noiseBurst(.045,.52*n,"bandpass",e*2,e*.62,1.6,t),this.tone(e,e*.39,.052,.105*n,"triangle",t)}capture(t){t&&(this.strainUntil=(this.ctx?.currentTime??0)+.78,this.pawl(0,910,1),this.pawl(.052,1370,.92),t===1?this.pawl(.104,2100,1):this.tone(86,345,.31,.12,"sawtooth",.074))}forge(t){t&&(this.strainUntil=0,this.pawl(0,1550,1),this.pawl(.104,610,1.55),this.tone(194,48,.18,.36,"sine",.104),t===1?this.pawl(.166,1790,1.2):this.tone(310,77,.24,.14,"sawtooth",.132))}release(t){t&&(this.strainUntil=0,this.pawl(0,750,1.35),t===1?(this.pawl(.066,2350,1.45),this.pawl(.131,1820,1.3)):(this.tone(76,510,.4,.16,"sawtooth"),this.tone(81,535,.4,.11,"triangle")))}missileImpact(){this.explosion(!0),this.tone(145,38,.36,.33,"triangle"),this.noiseBurst(.21,.62,"bandpass",3300,280,1.1)}lock(){this.tone(880,880,.045,.06,"triangle"),this.tone(1320,1320,.08,.065,"triangle",.065)}flyby(){this.noiseBurst(.32,.38,"bandpass",1800,115,.8),this.tone(114,38,.21,.2,"sine")}boost(){this.noiseBurst(.4,.17,"bandpass",450,2200,.6),this.tone(80,260,.3,.09,"sawtooth")}damage(){this.duck=.85,this.noiseBurst(.26,.32,"lowpass",2500,100,.5),this.tone(130,32,.4,.21,"sine")}freeze(){this.duck=.32}}const qo={fog:11436163,horizon:16749637};class lS{clouds=$M();mesh;horizonColor=new Vt(qo.horizon);constructor(t){const e=new Mn({side:Gn,depthWrite:!1,depthTest:!1,uniforms:{clouds:{value:this.clouds},skyTime:Ca,zenith:{value:new Vt(464945)},dusk:{value:new Vt(4535913)},horizon:{value:new Vt(14716011)},sunDirection:{value:Bl}},vertexShader:`
   varying vec3 vDirection;void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:QM});this.mesh=new St(new ei(650,28,16),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,t.add(this.mesh)}update(t,e){this.mesh.position.copy(t.position),this.mesh.material.uniforms.horizon.value.copy(e).lerp(this.horizonColor,.64)}}class Vp{points;count=26;strength=new Float32Array(26);timer=0;vertices;geo;mesh;filled=!1;last=new T;material;constructor(t,e){this.points=Array.from({length:this.count},()=>new T),this.vertices=new Float32Array(this.count*6),this.geo=new Le,this.geo.setAttribute("position",new wn(this.vertices,3).setUsage(Rs));const n=new Float32Array(this.count*4),s=[];for(let r=0;r<this.count;r++){const o=r/(this.count-1);if(n.set([0,o,1,o],r*4),r<this.count-1){const a=r*2;s.push(a,a+1,a+2,a+1,a+3,a+2)}}this.geo.setAttribute("uv",new wn(n,2)),this.geo.setIndex(s),this.material=new Mn({uniforms:{color:{value:new Vt(e)},opacity:{value:0}},transparent:!0,depthWrite:!1,side:ke,blending:yn,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;uniform vec3 color;uniform float opacity;void main(){float edge=max(0.,1.-abs(vUv.x*2.-1.));float alpha=pow(edge,.65)*pow(max(0.,1.-vUv.y),1.35)*opacity;gl_FragColor=vec4(mix(color,vec3(1.),pow(edge,6.)*.65),alpha);}"}),this.mesh=new St(this.geo,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}reset(){this.filled=!1,this.strength.fill(0),this.timer=0,this.mesh.visible=!1,this.material.uniforms.opacity.value=0}update(t,e,n,s,r){if(!this.filled){for(const a of this.points)a.copy(t);this.last.copy(t),this.filled=!0}for(let a=1;a<this.count;a++)this.points[a].z+=e*n;for(this.timer+=n;this.timer>=1/60;){this.timer-=1/60;for(let a=this.count-1;a>1;a--)this.points[a].copy(this.points[a-1]),this.strength[a]=this.strength[a-1];this.points[1].lerpVectors(t,this.last,this.timer/Math.max(n,1e-4)),this.points[1].z+=e*this.timer,this.strength[1]=r}this.points[0].copy(t),this.last.copy(t),this.strength[0]=r;let o=0;for(let a=0;a<this.count;a++){const c=this.points[a],l=a/(this.count-1),h=s*(1-l*.78)*this.strength[a],f=6*a;o=Math.max(o,this.strength[a]),this.vertices[f]=c.x-h,this.vertices[f+3]=c.x+h,this.vertices[f+1]=this.vertices[f+4]=c.y,this.vertices[f+2]=this.vertices[f+5]=c.z}this.material.uniforms.opacity.value=o,this.mesh.visible=o>.015,this.geo.attributes.position.needsUpdate=!0}}class hS{wings;tmp=new T;phase=0;constructor(t){this.wings=[new Vp(t,14940927),new Vp(t,14940927)]}reset(){for(const t of this.wings)t.reset();this.phase=0}update(t,e,n,s,r,o){this.phase+=e*32;const a=o?1:kt.smoothstep(Math.abs(Math.sin(r)),.17,.55);for(let c=0;c<2;c++){const l=c===0?-1:1;this.tmp.set(l*2.62,.05,-.84),t.getObjectByName("wing"+l).localToWorld(this.tmp),this.tmp.y+=Math.sin(this.phase)*a*.044,this.tmp.x+=l*Math.cos(this.phase)*a*.044,this.wings[c].update(this.tmp,n,e,s?.146:.105,a*.94)}}}class uS{sparks;fire;particles=[];spare=Array.from({length:300},()=>({p:new T,v:new T,life:0,max:0,size:0,color:new Vt,fire:!1}));dummy=new Oe;max=300;forward=new T(0,0,1);normal=new T;color=new Vt;waves=[];constructor(t){this.sparks=new En(new de(.13,.13,1),new Jt({color:16777215,transparent:!0,blending:yn,depthWrite:!1}),this.max),this.fire=new En(new cc(.55,0),new Jt({color:16777215,transparent:!0,opacity:.88,depthWrite:!1,blending:yn}),this.max);const e=new pi(1,.035,4,32);for(let n=0;n<12;n++){const s=new St(e,new Jt({color:16766624,transparent:!0,depthWrite:!1,opacity:0,blending:yn}));s.visible=!1,t.add(s),this.waves.push({mesh:s,life:0,max:1,size:1})}for(const n of[this.sparks,this.fire])n.instanceMatrix.setUsage(Rs),n.frustumCulled=!1,n.count=0,t.add(n)}reset(){for(;this.particles.length;)this.spare.push(this.particles.pop());this.fire.count=this.sparks.count=0;for(const t of this.waves)t.life=0,t.mesh.visible=!1}shockwave(t,e,n=16766624){const s=this.waves.find(r=>r.life<=0)||this.waves[0];s.life=s.max=e?.6:.34,s.size=e?11:4.2,s.mesh.material.color.setHex(n),s.mesh.position.copy(t),s.mesh.visible=!0,s.mesh.scale.setScalar(.5)}ricochet(t,e){const n=Math.random()<.5?-1:1;for(let s=0;s<(e?8:4)&&this.spare.length;s++){const r=this.spare.pop();r.p.copy(t),r.p.z+=e===2?5:1.25,r.v.set(n*(9+Math.random()*22),Math.random()*29-9,6+Math.random()*19),r.life=r.max=.08+Math.random()*.14,r.size=.47+Math.random()*.4,r.fire=!1,r.color.setHex(s%2?16756025:16774356).multiplyScalar(3),this.particles.push(r)}}burst(t,e,n=!1){const s=Math.min(e,this.max-this.particles.length),r=[16767140,16741945,16730377,16760151,16772271];for(let o=0;o<s;o++){const a=(.22+Math.random()*.6)*(n?1.55:1),c=n?42:18,l=o%4===0&&e>=10,h=this.spare.pop();h.v.set((Math.random()-.5)*c,(Math.random()-.3)*c,(Math.random()-.35)*c),h.p.copy(t),h.life=h.max=a,h.size=(.5+Math.random()*1.3)*(n?2.4:1),h.color.setHex(r[o%r.length]).multiplyScalar(l?1.44:1.7),h.fire=l,this.particles.push(h)}}update(t){for(const s of this.waves){if(s.life<=0)continue;s.life-=t;const r=Math.max(0,s.life/s.max);s.mesh.scale.setScalar(.5+(1-r)*s.size),s.mesh.material.opacity=r*.55,s.mesh.visible=s.life>0}let e=0,n=0;for(let s=this.particles.length-1;s>=0;s--){const r=this.particles[s];if(r.life-=t,r.life<=0){this.spare.push(r),this.particles[s]=this.particles[this.particles.length-1],this.particles.pop();continue}const o=r.life/r.max;r.p.addScaledVector(r.v,t),r.v.y-=t*5,this.dummy.position.copy(r.p),this.dummy.quaternion.setFromUnitVectors(this.forward,this.normal.copy(r.v).normalize()),r.fire?(this.dummy.scale.setScalar(r.size*(.54+(1-o)*.82)*Math.min(1,o*3)),this.dummy.updateMatrix(),this.fire.setMatrixAt(n,this.dummy.matrix),this.fire.setColorAt(n++,this.color.copy(r.color).multiplyScalar(o))):(this.dummy.scale.set(r.size*.9,r.size*.9,r.size*(1.5+o*2.2)),this.dummy.updateMatrix(),this.sparks.setMatrixAt(e,this.dummy.matrix),this.sparks.setColorAt(e++,this.color.copy(r.color).multiplyScalar(o)))}this.sparks.count=e,this.fire.count=n;for(const s of[this.sparks,this.fire])s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}class fS{roll=0;kick=new Q;base=new T;velocity=new T;force=new T;ready=!1;follow(t,e,n){this.ready||(this.base.copy(e),this.ready=!0);const s=Math.min(n,.04);this.force.copy(e).sub(this.base).multiplyScalar(70).addScaledVector(this.velocity,-16),this.velocity.addScaledVector(this.force,s),this.base.addScaledVector(this.velocity,s),t.position.copy(this.base)}impact(t,e,n){this.kick.x+=kt.clamp(t,-1,1)*n,this.kick.y+=kt.clamp(e,-1,1)*n}update(t,e,n,s){this.roll=kt.lerp(this.roll,n?Math.sin(e)*.11:kt.clamp(e,-.7,.7)*.32,1-Math.exp(-s*5.5)),t.rotateZ(this.roll),t.position.x+=this.kick.x,t.position.y+=this.kick.y,this.kick.multiplyScalar(Math.exp(-s*13))}reset(){this.roll=0,this.kick.set(0,0),this.velocity.set(0,0,0),this.ready=!1}}class dS{rockets;core;halo;dummy=new Oe;up=new T(0,1,0);direction=new T;color=new Vt;capacity=512;constructor(t){const e=new Ye(.12,.12,2.4,6);this.rockets=new En(new Ye(.3,.015,4.2,10).translate(0,-3.9,0),new Jt({color:16752690,transparent:!0,opacity:.92,blending:yn,depthWrite:!1}),this.capacity),this.rockets.count=0,this.rockets.frustumCulled=!1,this.rockets.instanceMatrix.setUsage(Rs),t.add(this.rockets),this.core=new En(e,new Jt({color:16777215}),this.capacity),this.halo=new En(e,new Jt({color:16777215,transparent:!0,opacity:.22,depthWrite:!1,blending:yn}),this.capacity);for(const n of[this.core,this.halo])n.count=0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Rs),t.add(n)}update(t,e=!1){const n=Math.min(t.length,this.capacity);let s=0;for(let r=0;r<n;r++){const o=t[r],a=o.hostile?2.3:o.pattern===2?3.8:o.missile?2.4:e?1.85:1.32,c=o.hostile?.45:o.missile?1.58:1.72;this.dummy.position.copy(o.obj.position),this.dummy.quaternion.setFromUnitVectors(this.up,this.direction.copy(o.v).normalize()),o.missile&&!o.hostile&&(this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.rockets.setMatrixAt(s++,this.dummy.matrix)),this.dummy.scale.set(a,c,a),this.dummy.updateMatrix(),this.core.setMatrixAt(r,this.dummy.matrix),this.core.setColorAt(r,this.color.setHex(o.hostile?16721224:o.pattern===2?16757067:o.pattern===1?4388351:o.missile?16772543:e?16766313:10615807)),this.dummy.scale.set(a*2.7,c*1.15,a*2.7),this.dummy.updateMatrix(),this.halo.setMatrixAt(r,this.dummy.matrix),this.halo.setColorAt(r,this.color.setHex(o.hostile?16721480:o.pattern===2||e||o.missile?16744746:2871039))}this.rockets.count=s,s&&(this.rockets.instanceMatrix.needsUpdate=!0);for(const r of[this.core,this.halo])r.count=n,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}class pS{constructor(t){this.player=t;const e=new Mn({transparent:!0,depthWrite:!1,blending:yn,side:As,uniforms:{strength:{value:0},hitDir:{value:new T(0,0,-1)}},vertexShader:"varying vec3 n;varying vec3 viewN;varying vec3 eye;void main(){n=normalize(position);viewN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);eye=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n;varying vec3 viewN;varying vec3 eye;uniform float strength;uniform vec3 hitDir;void main(){float d=max(0.,dot(normalize(n),hitDir));float impactMask=pow(d,7.);float edge=pow(1.-abs(dot(normalize(viewN),normalize(eye))),2.);gl_FragColor=vec4(.28,.88,1.,strength*impactMask*(.24+edge*.76));}"});this.mesh=new St(new ei(1,24,16),e),this.mesh.scale.set(4.4,1.85,3.8),this.mesh.visible=!1,t.add(this.mesh)}player;mesh;life=0;direction=new T;hit(t){t?(this.direction.copy(t),this.player.worldToLocal(this.direction),this.direction.normalize()):this.direction.set(0,.2,-1).normalize(),this.mesh.material.uniforms.hitDir.value.copy(this.direction),this.life=.22,this.mesh.visible=!0}update(t){this.life=Math.max(0,this.life-t),this.mesh.visible=this.life>0,this.mesh.material.uniforms.strength.value=this.life/.22*.8}reset(){this.life=0,this.mesh.visible=!1}}const ds={player:12766930,armor:3690081,gunmetal:2635076,cyan:5824242,cyanCore:9562879,enemy:11875904,enemyDark:3681085,crimson:16072280,gold:15317100};function oi(i,t=.55,e=.4){return new Ve({color:i,metalness:t,roughness:e,flatShading:!0,side:ke})}function nl(i,t=.9){return new Ve({color:i,emissive:i,emissiveIntensity:t,metalness:.1,roughness:.37,flatShading:!0,side:ke})}function mS(i,t){const e=NM(i,t),n=oi(ds.player,.62,.36),s=oi(ds.armor,.52,.47),r=oi(ds.gunmetal,.38,.52),o=oi(12701910,.58,.32),a=oi(5726574,.65,.28),c=oi(1055012,.22,.66),l=oi(ds.enemy,.48,.47),h=oi(ds.enemyDark,.35,.56),f=new Bu({color:1059136,metalness:.35,roughness:.14,clearcoat:1,clearcoatRoughness:.15,envMap:e.texture,envMapIntensity:1.25,flatShading:!0});for(const d of[n,s,r,o,a,l,h])d.envMap=e.texture,d.envMapIntensity=.48;return{hull:n,plate:s,dark:r,edge:o,nozzle:a,recess:c,enemy:l,enemyDark:h,glass:f,cyan:nl(ds.cyan,.75),engine:nl(ds.cyanCore,4.1),crimson:nl(ds.crimson,.8),gold:nl(ds.gold,.68),rock:new Ve({vertexColors:!0,roughness:.96,metalness:0,flatShading:!1,side:ke}),rockSolid:oi(9209242,0,.95),structure:oi(3424340,.27,.7),concrete:oi(6447475,.06,.87),pipe:oi(7497331,.47,.53),black:oi(1383217,.05,.85),env:e}}const wr=[[-2.5,.084,.04],[-2.34,.252,.16],[-2.01,.376,.37],[-1.53,.464,.64],[-1.13,.503,.826],[-.78,.537,.937],[-.46,.54,.98],[-.21,.535,.936],[.06,.49,.788],[.27,.411,.516],[.4,.318,.27],[.48,.24,.048]],gS=.67,il=(i,t)=>new T(wr[i][1]*Math.cos(t),gS+wr[i][2]*Math.sin(t),wr[i][0]);function vS(i,t){const e=new jt;e.name="cockpit",i.add(e);const n=new Map,s=new Ve({color:16182741,metalness:.24,roughness:.29}),r=new Ve({color:16469266,roughness:.38}),o=new Bu({color:4730390,metalness:.82,roughness:.096,envMap:t.env.texture,envMapIntensity:1.4,clearcoat:.9}),a=new Jt({color:3267259}),c=new Jt({color:16760377}),l=new Jt({color:6022861,transparent:!0,opacity:.27,depthWrite:!1,side:ke});function h(x,w){n.has(x)||n.set(x,[]),n.get(x).push(w)}function f(x,w,A,C,P,M,b,L=0,D=0){h(x,new de(P,M,b).rotateX(L).rotateZ(D).translate(w,A,C))}function d(x,w,A,C=8){h(x,new Df(new R0(A),C,w,6,!1))}const p=(x,w,A)=>new T(x,w,A);f(t.recess,0,.711,-.77,.76,.098,1.8),f(t.plate,0,.996,-.105,.56,.59,.134,.16),f(t.recess,0,1.292,-.112,.34,.244,.134,.15),f(t.dark,0,.884,-.49,.485,.37,.3,.15);for(const x of[-1,1]){f(t.nozzle,x*.24,1.044,-.135,.051,.51,.092,.17),f(c,x*.24,1.26,-.14,.055,.055,.1,.17),f(r,x*.14,.98,-.655,.071,.27,.033,.12,-x*.24),f(t.recess,x*.332,.802,-.77,.115,.131,1.04);for(let w=0;w<6;w++)f(w<2?c:t.edge,x*.329,.877,-.95+w*.087,.068,.016,.024)}d(t.recess,.034,[p(.081,1.17,-.69),p(.254,1.1,-.7),p(.292,.938,-.49),p(.285,.904,-.34)]),h(s,new ei(1,20,14).scale(.226,.253,.254).translate(0,1.274,-.492)),h(o,new ei(1,20,10).scale(.214,.124,.177).translate(0,1.289,-.616)),f(t.recess,0,1.185,-.708,.139,.118,.079,-.29),d(r,.018,[p(0,1.277,-.246),p(0,1.452,-.313),p(0,1.525,-.49),p(0,1.453,-.675)],14);for(const x of[-1,1]){const w=x*.162;f(t.recess,w,.89,-1.343,.293,.276,.12,-.31),f(t.glass,w,.911,-1.276,.23,.187,.018,-.31);for(let A=0;A<4;A++)f(a,w-.035,.868+A*.03,-1.25-A*.0096,.106-A*.014,.011,.011),f(A===2?c:t.cyan,w+.071,.868+A*.03,-1.25-A*.0096,.031,.012,.011);d(t.nozzle,.012,[p(x*.165,.997,-1.35),p(x*.179,1.05,-1.34),p(x*.186,1.218,-1.39)])}f(l,0,1.141,-1.366,.355,.206,.008,-.267),f(a,0,1.139,-1.351,.14,.007,.005),f(a,0,1.14,-1.35,.009,.06,.006,-.267);const u=24,m=x=>Array.from({length:u+1},(w,A)=>il(x,A*Math.PI/u)),g=[],v=[];for(let x=0;x<wr.length;x++){const w=m(x);(x===2||x===9)&&d(t.nozzle,.025,w,24),(x===3||x===10)&&d(t.dark,.041,w,24);for(let A=0;A<=u;A++){const C=g.length/3,P=C+u+1;g.push(...w[A].toArray()),x<wr.length-1&&A<u&&v.push(C,C+1,P,P,C+1,P+1)}}for(const x of[0,Math.PI])d(t.dark,.048,wr.map((w,A)=>il(A,x)),22),d(t.edge,.012,wr.map((w,A)=>il(A,x).add(p(.012*Math.cos(x),.047,0))),22);d(t.plate,.026,[9,10,11].map(x=>il(x,Math.PI/2)));for(const[x,w]of n){const A=new St(hc(w),x);x===l&&(A.name="combiner",A.renderOrder=1),e.add(A)}const y=new Le;y.setAttribute("position",new ne(g,3)),y.setIndex(v),y.computeVertexNormals();const _=new St(y,new Bu({color:16755253,metalness:.31,roughness:.105,clearcoat:1,clearcoatRoughness:.075,iridescence:.64,iridescenceIOR:1.45,iridescenceThicknessRange:[190,410],envMap:t.env.texture,envMapIntensity:1.35,transparent:!0,opacity:.46,depthWrite:!1}));_.renderOrder=2,_.name="canopy",e.add(_)}function Xn(i,t,e=0,n=0,s=0){const r=new jt;return r.name=t,r.position.set(e,n,s),i.add(r),r}function Wp(i){const t=new Map;for(const e of i.children.slice()){if(!(e instanceof St)||e.name||e instanceof En)continue;e.updateMatrix();const n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),n.getAttribute("uv")||n.setAttribute("uv",new ne(new Float32Array(n.attributes.position.count*2),2)),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(const[e,n]of t)ee(i,hc(n),e)}function Ke(i,t,e,n,s=.04,r=.008){return Zn(i,e,t,n,s,r)}function Di(i,t,e,n,s,r,o,a=r){return ee(i,new Ye(r,a,o,10),t,e,n,s).rotateX(Math.PI/2)}function xS(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.fillStyle="#eae5d7",t.font="bold 114px monospace",t.fillText("XF-09",16,115),t.fillStyle="#ffa249",t.font="bold 46px monospace",t.fillText("◀ DANGER",20,181);for(let n=0;n<13;n++)t.fillRect(21+n*28,200,18,11);const e=new Cf(i);return e.colorSpace=qn,new Jt({map:e,transparent:!0,depthWrite:!1,side:ke})}function _S(i){const t=new Ve({color:16139019,metalness:.26,roughness:.36,side:ke,flatShading:!0}),e=new Ve({color:15131865,metalness:.23,roughness:.46,side:ke,flatShading:!0});for(const o of[e,t])o.onBeforeCompile=a=>{a.vertexShader=`varying vec3 panelP;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panelP=position;`),a.fragmentShader=`varying vec3 panelP;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    vec2 uvPanel=vec2(panelP.x+.54*panelP.y,panelP.z);
    vec2 groove=uvPanel*vec2(154.,7.);
    float tooth=fract(52.982*fract(dot(floor(groove),vec2(.06711,.005837))));
    float fade=1.-smoothstep(.3,1.4,fwidth(groove.x));
    float scuff=(tooth-.5)*fade;
    diffuseColor.rgb*=1.+scuff*.23;
    roughnessFactor=clamp(roughnessFactor+scuff*.22,.15,.8);
   `)};const n=new jt,s=xS(),r=Xn(n,"keel");n.name="XF-09",ee(r,an([{z:-5.4,w:.02,h:.05},{z:-3.1,w:.57,h:.67},{z:-1.7,w:.81,h:1.06},{z:.6,w:.83,h:1.07},{z:2.65,w:.45,h:.59},{z:3.33,w:.18,h:.26}]),i.plate),ee(r,an([{z:-4.04,w:.4,h:.42},{z:-2.46,w:.69,h:.92},{z:-1.3,w:.76,h:.99},{z:.58,w:.69,h:.98},{z:1.36,w:.51,h:.76}]),e,0,.09),ee(r,an([{z:.31,w:.39,h:.7},{z:1.36,w:.43,h:.78},{z:2.7,w:.33,h:.36},{z:3.35,w:.19,h:.23}]),i.dark,0,.3),Ke(r,t,[[-.13,.64],[.13,.64],[.08,1.34],[-.08,1.34]],.8,.12);for(let o=0;o<7;o++)Ke(r,i.nozzle,[[-.24,0],[.24,0],[.21,.088],[-.21,.088]],.79-o*.03,.105).translateY(1.46+o*.15);Di(r,i.recess,0,.04,3.22,.183,.46),Di(r,i.cyan,0,.04,3.46,.09,.025);for(const o of[-1,1]){WM(n,i,o);const a=Xn(r,"strake"+o);a.scale.x=o,Ke(a,i.hull,[[.25,-4.2],[.78,-2.35],[1.87,-.85],[1.9,.25],[.49,.18]],.22,.17,.028),Ke(a,i.dark,[[.5,-3.33],[.8,-2.17],[1.53,-1],[.67,-.66]],.26,.05),ee(a,an([{z:-1.58,w:.06,h:.1},{z:-.77,w:.38,h:.5},{z:.92,w:.43,h:.61},{z:2.2,w:.24,h:.36}]),e,1.07,.39);for(let w=0;w<6;w++)Ke(a,i.recess,[[.91,0],[1.23,.075],[1.2,.14],[.91,.061]],.781,.077).translateY(.06+w*.126);const c=Xn(n,"brake"+o,o*.56,.76,.75);Ke(c,i.nozzle,[[-.155,0],[.155,0],[.136,.83],[.02,1],[-.14,.9]],.025,.062),Ke(c,t,[[-.124,.66],[.125,.66],[.121,.78],[-.124,.78]],.036);const l=Xn(n,"jack"+o,o*.56,.44,1.3);ee(l,new Ye(.04,.07,1,8),i.edge,0,.5,0);const h=Xn(n,"fin"+o,o*1.12,.58,.54);h.rotation.z=-o*.49;const f=Xn(h,"blade");f.rotation.z=Math.PI/2,Ke(f,i.dark,[[0,-.25],[1.91,1.32],[1.86,1.89],[.31,1.47],[0,1.98]],0,.126,.026);for(const w of[.045,-.15])Ke(f,e,[[.1,-.08],[1.27,1.03],[1.17,1.23],[.14,.82]],w,.016,.004),Ke(f,t,[[1.43,.96],[1.91,1.32],[1.86,1.89],[1.49,1.78]],w,.019,.005);const d=Xn(h,"rudder"+o,0,.27,1.5),p=Xn(d,"leaf");p.rotation.z=Math.PI/2,Ke(p,i.plate,[[0,0],[1.52,.43],[1.5,.69],[.05,.59]],0,.12),Ke(p,i.cyan,[[1.32,.58],[1.48,.6],[1.48,.7],[1.32,.69]],.01,.14);const u=Xn(n,"wing"+o,o*1.14,.11,0),m=Xn(u,"skin",-o*1.14);m.scale.x=o,Ke(m,i.dark,[[1,-1.32],[2.18,-.66],[3.98,-2.32],[3.82,-.56],[3.16,.81],[2.22,1.28],[1,1.66]],.045,.19,.028),Ke(m,e,[[1.28,-1.09],[2.22,-.54],[3.91,-2.16],[3.76,-.62],[3.1,.72],[2.16,1.17],[1.29,1.23]],.097,.046),Ke(m,i.plate,[[1.61,-.77],[2.22,-.42],[3.24,-1.31],[2.95,.54],[2.07,.96],[1.63,.75]],.13,.036),Ke(m,t,[[3.36,-1.54],[3.91,-2.13],[3.73,-.62],[3.1,.69],[3.03,.54]],.142,.044),Ke(m,i.recess,[[3.31,-1.49],[3.37,-1.54],[3.02,.52],[2.95,.57]],.15,.05),Ke(m,i.cyan,[[2.12,-.61],[2.2,-.58],[3.14,-1.46],[3.04,-1.29],[2.22,-.49]],.129,.025);const g=ee(m,new os(.81,.41),s,2.56,.154,.04);g.rotation.x=-Math.PI/2,g.scale.x=o;for(let w=0;w<12;w++)ee(m,new ei(.015,5,4),i.edge,2.15+w*.065,.134,.83-w*.031);Di(m,i.nozzle,3.76,.033,-1.46,.108,1.37,.074),Di(m,i.glass,3.76,.033,-2.26,.074,.26,.008),Di(m,i.cyan,3.76,.033,-.78,.076,.05);const v=Xn(u,"aileron-"+o,o*1.19,0,1.23);v.rotation.y=o*.45,v.scale.x=o,Ke(v,i.nozzle,[[-.41,0],[.91,0],[.49,.37],[-.4,.46]],.04,.131);const y=Xn(n,"elevator"+o,o*1.45,.03,1.87);y.scale.x=o,Ke(y,i.dark,[[-.35,0],[.38,-.47],[1.58,.32],[1.33,.7],[.08,1.02]],0,.12,.02),Ke(y,e,[[.12,.04],[.43,-.32],[1.43,.32],[1.23,.62],[.14,.9]],.041,.04),Ke(y,t,[[.96,.03],[1.43,.32],[1.23,.61],[.96,.68]],.061,.024);const _=Xn(n,"gun"+o,o*1.75,.35,-1.5);Di(a,i.plate,1.75,.35,-.36,.21,1.45,.18);for(let w=0;w<6;w++)Di(_,i.nozzle,.108*Math.cos(w*Math.PI/3),.108*Math.sin(w*Math.PI/3),.31,.042,.62);for(const w of[.07,.45])Di(_,i.recess,0,0,w,.155,.08);Ke(m,i.plate,[[2.4,-.37],[2.61,-.42],[2.61,.66],[2.4,.72]],-.108,.28);const x=Xn(u,"rack"+o,o*1.36,-.54,0);Di(x,e,0,0,0,.124,1.82),Di(x,i.dark,0,0,-1.11,.124,.43,.012),Di(x,t,0,0,-.71,.13,.125);for(let w=0;w<4;w++)Ke(x,i.dark,[[0,.41],[.3,.76],[.3,.93],[0,.89]],.015,.029,.005).rotateY(w*Math.PI/2);for(const w of[f,a,m,x,_,y,c])Wp(w)}return Wp(r),vS(n,i),n}function Pa(i,t,e,n,s,r,o=!1){const a=new jt;a.name="nozzle"+Math.sign(e),a.position.set(e,n,s),a.scale.setScalar(r),i.add(a);const c=new lc([new Q(.51,-.48),new Q(.58,-.28),new Q(.57,.28),new Q(.49,.45),new Q(.38,.45),new Q(.38,.26),new Q(.44,-.22),new Q(.42,-.48),new Q(.51,-.48)],10),l=ee(a,c,t.nozzle);l.rotation.x=Math.PI/2;const h=ee(a,new Ye(.37,.37,.045,10),t.recess,0,0,-.21);h.rotation.x=Math.PI/2;const f=ee(a,new Ye(.25,.25,.06,10),o?t.crimson:t.engine,0,0,-.12);f.rotation.x=Math.PI/2;const d=ee(a,new pi(.32,.026,4,10),o?t.crimson:t.cyan,0,0,.12);d.name=o?"weak-point":"engine-ring";const p=new de(.297,.059,.52);for(let u=0;u<12;u++){const m=u*Math.PI/6,g=new jt;g.name="petal",g.rotation.z=m-Math.PI/2,g.position.set(Math.cos(m)*.55,Math.sin(m)*.55,.14),a.add(g),ee(g,p,u%2?t.nozzle:t.dark,0,0,.25)}return a}function Xp(i,t=!1,e=!1){const n=new jt,s=t?i.enemy:i.hull,r=t?i.enemyDark:i.plate,o=t?i.crimson:i.cyan;if(e){ee(n,an([{z:-4.3,w:.8,h:.8},{z:-2.5,w:2,h:1.45},{z:.6,w:2.15,h:1.75},{z:3.6,w:1.55,h:1.25}]),s);for(const a of[-1,1]){ee(n,an([{z:-1.5,w:.38,h:.65},{z:0,w:.8,h:1},{z:3.6,w:.64,h:1.15}]),i.enemyDark,a*2.2,0,0),Pa(n,i,a*2.2,0,3.72,1.3,!0),Zn(n,[[a*.8,-1.3],[a*4.2,-.6],[a*4.7,2.6],[a*2.8,3.4],[a*.8,2.2]],i.enemy,.12,.33,.1);const c=ee(n,an([{z:-.85,w:.25,h:.3},{z:-.3,w:.62,h:.65},{z:.64,w:.58,h:.5}]),i.enemyDark,a*1.3,1,0);c.name="turret-"+a,ee(c,new Ye(.12,.18,.85,6),i.crimson,0,.18,-.55).rotation.x=Math.PI/2}return ee(n,an([{z:-2.4,w:.22,h:.25},{z:-1.6,w:.7,h:.85},{z:.3,w:.62,h:.45}]),i.glass,0,.57,0),ee(n,new de(.85,.24,.18),i.crimson,0,.15,-4.05),n}ee(n,an([{z:-4,w:.06,h:.1,y:0},{z:-3.1,w:.54,h:.6},{z:-1.35,w:1.02,h:1.1},{z:.75,w:1.26,h:1.25},{z:2.65,w:1.02,h:.74},{z:3.05,w:.76,h:.55}]),s),t&&ee(n,an([{z:-2.2,w:.38,h:.45},{z:-1.3,w:.64,h:.62},{z:.15,w:.62,h:.45},{z:.92,w:.31,h:.2}]),i.glass,0,.48,0);for(const a of[-1,1]){const c=new jt;c.name="wing"+a,c.position.x=a,n.add(c);const l=new jt;l.position.x=-a,c.add(l),Zn(l,[[a*.9,-1.45],[a*2.16,-.96],[a*3.94,-2.1],[a*3.63,.93],[a*2.86,1.95],[a*1.04,2.31]],s,.17,.23,.085),Zn(l,[[a*1.06,-1.17],[a*2.23,-.43],[a*3.43,-1.48],[a*3.22,.66],[a*2.45,1.49],[a*1.23,1.57]],r,.3,.07,.035),Zn(l,[[a*2.88,-1.53],[a*3.54,-1.88],[a*3.3,-.68],[a*2.75,-.3]],i.edge,.34,.035,.02);const h=new jt;h.position.set(a*2.45,.08,1.6),l.add(h),h.name="aileron-"+a,Zn(h,[[a*.1,0],[a*1.16,-.46],[a*.95,.45],[a*.18,.55]],r,.04,.13,.035),ee(n,an([{z:-2.2,w:.3,h:.36},{z:-.8,w:.65,h:.73},{z:1.2,w:.74,h:.86},{z:2.76,w:.62,h:.73}]),r,a*1,-.04,0),ee(n,an([{z:-1.77,w:.25,h:.29},{z:-1.49,w:.43,h:.45},{z:-.9,w:.37,h:.35}]),i.recess,a*1.11,.15,0),ee(n,an([{z:-.8,w:.21,h:.18},{z:1.1,w:.32,h:.2},{z:2.55,w:.29,h:.12}]),i.edge,a*1.12,.57,0);const f=ee(n,$u([[-.3,0],[.35,1.62],[1.24,1.81],[1.76,.22],[1.36,0]],.13,.045),r,a*1.02,.4,.95);f.rotation.y=-Math.PI/2,f.rotation.z=a*.2;const d=ee(n,$u([[0,0],[.6,1.12],[.85,1.19],[1.1,0]],.06,.02),i.edge,a*1.08,.45,1.1);d.rotation.y=-Math.PI/2,d.rotation.z=a*.2,Pa(n,i,a*.95,-.03,2.98,.9,t),Zn(n,[[a*1.65,.27],[a*2.5,.03],[a*2.41,.16],[a*1.64,.4]],o,.34,.025,0),ee(l,new de(.17,.095,.42),o,a*3.62,.1,-1.15)}ee(n,an([{z:.7,w:.34,h:.38},{z:2.4,w:.47,h:.32},{z:3.13,w:.41,h:.25}]),i.dark,0,.32,0);for(let a=0;a<3;a++)ee(n,new de(.52,.035,.12),i.edge,0,.54,1.18+a*.31);return t&&(ee(n,new de(.3,.15,.46),i.crimson,0,.27,2.84),ee(n,new de(.55,.13,.25),i.crimson,0,.3,-2.88)),n}function yS(i){const t=new jt;ee(t,an([{z:-8,w:2.1,h:1.4},{z:-5,w:5.2,h:3},{z:1.4,w:6.8,h:3},{z:6.7,w:4.2,h:2.2},{z:8,w:2.8,h:1.7}]),i.enemy);for(const e of[-1,1]){Zn(t,[[e*3,-3.8],[e*11.5,-7],[e*15,-1.5],[e*13,5],[e*5,6.5]],i.enemyDark,0,.9,.45),ee(t,an([{z:-3.8,w:.65,h:1.1},{z:-1.8,w:2.4,h:2.2},{z:4.4,w:2.2,h:1.75},{z:6,w:1.45,h:1.35}]),i.dark,e*10,.1),Pa(t,i,e*10,.05,6.2,2.3,!0);const n=new jt;n.position.set(e*4.6,2.2,.6),n.name="turret-"+e,t.add(n),ee(n,an([{z:-1.5,w:.7,h:.7},{z:-.7,w:1.65,h:1.4},{z:1.8,w:1.35,h:.75}]),i.dark);for(const s of[-1,1])ee(n,new Ye(.34,.5,3,8),i.nozzle,s*.6,.15,-1.45).rotation.x=Math.PI/2;ee(n,new de(.78,.45,.25),i.crimson,0,.3,1.85),Zn(t,[[e*5,-.2],[e*9,-1],[e*10,.6],[e*5,1.5]],i.hull,1.45,.15,.08)}return ee(t,an([{z:-4.9,w:.8,h:.8},{z:-2.4,w:2.2,h:1.3},{z:.3,w:1.9,h:1.45}]),i.glass,0,2,0),Pa(t,i,-1.5,-.1,7.6,1.7,!0),Pa(t,i,1.5,-.1,7.6,1.7,!0),t}class MS{templates;constructor(t){this.templates=[_S(t),Xp(t,!0),Xp(t,!0,!0),yS(t)]}player(){return this.templates[0].clone(!0)}enemy(t){const e=this.templates[t+1].clone(!0);return t!==2&&(e.rotation.y=Math.PI,e.scale.setScalar(t===1?1:.9)),e}}function SS(i,t,e,n){for(const s of[-1,1]){const r=i.getObjectByName("aileron-"+s);r&&(r.rotation.x=kt.lerp(r.rotation.x,-e*.75-t*s*.42,1-Math.exp(-n*12)))}}function bS(i,t,e){for(const[n,s]of[-1,1].entries()){const r=i.getObjectByName("turret-"+s);r&&r.visible&&t<(n===0?.66:.33)&&(r.visible=!1,e(r.getWorldPosition(new T)))}}function wS(i,t,e){let n=(t+16)*16777619;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=[];function a(h,f,d,p,u,m=!1){const g=m?14:18,v=s()*6.28,y=(s()-.5)*.6,_=(s()-.5)*d*.64,x=(s()-.5)*.14,w=Array.from({length:g},(B,V)=>{const Y=v+6.2831853*(V+s()*.37)/g,G=.93+s()*.16+.14*Math.sin(3*Y+v)+.067*Math.sin(5*Y);return{a:Y,r:G,cut:s()<.24?.18:0,crest:s()-.5}}),A=r.length/3,C=Math.sign(h);let P=0;function M(B,V){const Y=A+P*g;for(let G=0;G<g;G++){const{a:ht,r:J,cut:j,crest:yt}=w[G],Wt=ht+y*B,ue=(J-j*Math.sin(B*3+1)+.04*Math.sin(9*B+ht*6))*V,re=d*ue*Math.cos(Wt),$=p*ue*Math.sin(Wt),st=-6+B*(u+6)+re*x+$*.036+yt*Math.min(u*.05,1.6),At=h+re+_*B;if(r.push(C*(30.2+Math.log1p(Math.exp(C*At-30.2))),st,f+$),P){const It=Y+G,Pt=Y+(G+1)%g;o.push(It-g,It,Pt-g,It,Pt,Pt-g)}}P++}const b=m?1.25:1.46,L=m?.75:.41+s()*.18,D=L+.085+s()*.13;M(0,b),M(.19,1.02),M(.28,.89);const O=.33+s()*.18;if(M(O,.79),M(O+.025,.65),M(O+.05,.78),!m){const B=.63+s()*.13;M(B,.62),M(B+.015,.68),M(B+.048,.665)}M(.865,L),M(.89,L*.94),M(.916,D),M(.975,D*.97),M(1,D*.78);const K=r.length/3;r.push(h+_,u+.48,f);for(let B=0;B<g;B++)o.push(K,K-g+(B+1)%g,K-g+B)}if(t===0)a(39,-51,8,7,43),a(34,-42,4,4,26),a(48,-55,10,6,32);else if(t===1)a(48,-47,14,11,56,!0),a(35,-51,5,5,39),a(38,-35,6,5,28);else{const h=Ir(t*cn+32),f=s()>.5?1:-1;if(s()<.69){const d=Math.max(36,h.width+f*h.center+1),p=32+s()*36,u=19+s()*23;a(f*d,-u,7+s()*7,9,p),a(f*(d-3),-u-11,4+s()*3,5,p*(.4+s()*.48)),s()>.5&&a(f*(d+4),-u+11,9,8,p*.55,!0)}}if(t%3!==0){const h=t%2===0?-1:1,f=65+s()*49;a(h*(86+s()*30),-31,24+s()*12,23,f,!0),a(h*77,-46,13,12,f*.69,!0)}if(!r.length)return;const c=new Le;c.setAttribute("position",new ne(r,3)),c.setIndex(o),c.computeVertexNormals(),c.computeBoundingSphere();const l=new St(c,e.rockSolid);l.name="sandstone-spires",l.castShadow=l.receiveShadow=!0,i.add(l)}const Cn=i=>{const t=Math.sin(i*127.71+312.31)*43758.5453;return t-Math.floor(t)},ma=new Vt,fa=new Oe;function hr(i,t,e,n){if(!n.length)return;const s=new En(t,e,n.length);n.forEach((r,o)=>{fa.position.set(...r.pos),fa.scale.set(...r.scale),fa.rotation.set(...r.rot??[0,0,0]),fa.updateMatrix(),s.setMatrixAt(o,fa.matrix),r.color!==void 0&&s.setColorAt(o,ma.setHex(r.color))}),s.castShadow=!0,s.receiveShadow=!0,s.computeBoundingSphere(),i.add(s)}function Wh(i,t,e,n,s,r){const o=new St(t,e);return o.position.set(n,s,r),i.add(o),o}function ES(i){const t=[[-59,-8],[-56,22],[-58,32],[-53,40],[-52,55],[-42,58],[-36,56],[-33,49],[-22,48],[-19,43],[-11,44],[-6,42],[5,41],[12,43],[20,40],[23,46],[34,47],[36,53],[49,53],[56,45],[59,21],[58,-8],[33,-8],[32,6],[34,12],[31,18],[30,22],[25,24],[21,28],[13,29],[9,33],[1,34],[-6,32],[-11,31],[-15,28],[-23,27],[-26,24],[-31,22],[-33,14],[-31,9],[-33,-8]],e=[],n=[],s=t.length,r=[-13,-11,-7,-2,3,7,9,12],o=Cn(i+180)*.14-.07,a=Cn(i+29)*6;r.forEach((l,h)=>{const f=(l/13)**4;t.forEach(([d,p],u)=>{const m=e.length/3,g=u===s-1?m-u:m+1,v=u>=22,y=Cn(i*79+u*16+h),_=d+Math.sign(d)*((v?1:-1)*f*3+y*2),x=p<0?p:p+Math.max(0,p-20)*o+y*1.6+a*Math.min(1,p/34)+(v?1:-1)*f*2,w=h===0||h===r.length-1?(h===0?-16:17)+_*.034+x*.019:l+1.5*Math.sin(d*.15+i)+Cn(u+i)*1.2+y*.7;e.push(_,x,w),h&&n.push(m-s,g-s,m,g-s,g,m)})});for(const l of[0,(r.length-1)*s]){const h=t.map((f,d)=>new Q(e[(l+d)*3],e[(l+d)*3+1]));for(const[f,d,p]of Mr.triangulateShape(h,[]))n.push(l+f,l+d,l+p)}const c=new Le;return c.setAttribute("position",new ne(e,3)),c.setIndex(n),c.computeVertexNormals(),c}function TS(){const i=new ac;i.moveTo(-.5,-.5),i.lineTo(.5,-.5),i.lineTo(.5,.28),i.lineTo(.28,.5),i.lineTo(-.28,.5),i.lineTo(-.5,.28),i.closePath();const t=new Xo(i,{depth:1,bevelEnabled:!1,steps:1,curveSegments:1});return t.translate(0,0,-.5),t}function AS(i){const n=[],s=[],r=[];function o(f,d,p,u,m=1){n.push(f,d,p),ma.setHex(u).multiplyScalar(m),s.push(ma.r,ma.g,ma.b)}for(let f=0;f<17;f++){const d=i*cn+f*cn/16,p=-f*cn/16,u=Ir(d),m=zf(d);for(let g=0;g<33;g++){const v=g/32*2-1,y=u.center+v*u.width,_=Math.abs(y-m),x=1-.58*Math.pow(Math.abs(v),6);o(y,Bi(d,y),p,_<3.5?4800070:_<7?10060402:7693415,x)}}for(let f=0;f<16;f++)for(let d=0;d<32;d++){const p=f*33+d;(f+d)%2?r.push(p,p+1,p+33,p+1,p+33+1,p+33):r.push(p,p+1,p+33+1,p,p+33+1,p+33)}for(const f of[-1,1]){const d=n.length/3,p=13;for(let u=0;u<17;u++){const m=i*cn+u*cn/16,g=-u*cn/16,v=po(m,f);v.forEach(({x:y,y:_},x)=>{let w=0;for(let C=x+1;C<v.length;C++){const P=(y-v[C].x)*f,M=v[C].y-_;w=Math.max(w,P/Math.hypot(P,M))}const A=(.62+.38*Math.min(1,x/6))*(1-.63*w);o(y,_,g,9209242,A)})}for(let u=0;u<16;u++)for(let m=0;m<p-1;m++){const g=d+u*p+m;r.push(g,g+1,g+p,g+1,g+p+1,g+p)}}const a=new Le;a.setAttribute("position",new ne(n,3)),a.setAttribute("color",new ne(s,3)),a.setIndex(r),a.computeVertexNormals();const c=a.getAttribute("normal");for(const f of[0,16]){const d=(i+(f?1:0))*cn;for(let p=0;p<33;p++){const u=n[(f*33+p)*3],m=Bi(d,u-1)-Bi(d,u+1),g=Bi(d+1,u)-Bi(d-1,u),v=Math.hypot(m,2,g);c.setXYZ(f*33+p,m/v,2/v,g/v)}}const l=new T,h=new T;for(const f of[-1,1])for(const d of[0,16]){const p=(i+(d?1:0))*cn%es,u=cn/16,m=po(p-u,f),g=po(p+u,f),v=po(p,f),y=561+(f<0?0:221)+d*13;for(let _=0;_<v.length;_++){const x=v[Math.max(0,_-1)],w=v[Math.min(v.length-1,_+1)];l.set(g[_].x-m[_].x,g[_].y-m[_].y,-2*u),h.set(w.x-x.x,w.y-x.y,0).cross(l).normalize(),c.setXYZ(y+_,h.x,h.y,h.z)}}return a}class RS{constructor(t,e){this.scene=t,this.m=e;for(let n=0;n<Aa;n++)this.makeChunk(n)}scene;m;strips=[];obstacles=[];rock=new oc(1,0);block=TS();beam=new de(1,1,1);pipe=new Ye(1,1,1,8);dish=new lc([new Q(0,0),new Q(.55,.07),new Q(1.5,.5),new Q(2.5,1.55),new Q(2.6,1.6),new Q(2.5,1.4),new Q(1.5,.38),new Q(.55,-.05),new Q(0,-.1)],12);makeChunk(t){const e=new jt;e.position.z=-t*cn,e.name="chunk-"+Xu(t),this.scene.add(e),this.strips.push(e);const n=Wh(e,AS(t),this.m.rock,0,0,0);n.castShadow=n.receiveShadow=!0,wS(e,t,this.m);const s=[],r=[],o=[],a=[],c=[],l=[],h=Ir(t*cn+cn/2),f=Xu(t),d=t%2?-1:1;for(let u=0;u<53;u++){const m=t*cn+Cn(t*70+u+7)*cn,g=t*cn-m,v=Ir(m),y=u%2?-1:1,_=v.center+y*(v.width-2-Cn(t*40+u)*7),x=.22+Math.pow(Cn(t*53+u),3)*2.25;s.push({pos:[_,Bi(m,_)-.15,g],scale:[x,x*(.32+Cn(u+t)*.43),x*1.7],rot:[.1,Cn(u*3+t)*Math.PI,0],color:[13151639,10193283,7694692][u%3]})}for(let u=0;u<45;u++){const m=-Cn(t*21+u)*64,g=zf(t*64-m)+(u%2?1:-1)*(3+Cn(t*17+u*5)*5);s.push({pos:[g,Bi(t*cn-m,g)-.15,m],scale:[.21+Cn(t+u)*.77,.23,.28+Cn(t+u*9)*1.1],rot:[0,Cn(u+t)*Math.PI,0],color:11703942})}if(f==="arch"){const u=Wh(e,ES(t),this.m.rockSolid,0,0,-37);u.castShadow=u.receiveShadow=!0,u.scale.set(Math.max(1,h.width/42),1,1);for(const m of[-1,1])s.push({pos:[m*Math.max(41,h.width+4),9,-43],scale:[8,16,5],rot:[0,.3,m*.14],color:7759483})}if(f==="bridge"){const g=h.width+Math.abs(h.center)+32;r.push({pos:[0,24,-32],scale:[g*2,1.55,7]},{pos:[0,24-1.4,-32],scale:[g*2,.55,5]});for(const v of[-1,1]){a.push({pos:[v*33,-1,-32],scale:[6,11,12]});for(let y=0;y<9;y++)l.push({pos:[v*(y+.5)*g/9,23,-32],scale:[.55,1,7.2]});c.push({pos:[v*29,23,-32+3.6],scale:[.5,.12,.3]})}}if(f==="industrial"||f==="relay"||f==="terrace"){for(let u=0;u<3;u++){const m=-13-u*17,g=d*Math.max(36.8,h.width+d*h.center+5+u*1.5);a.push({pos:[g,3+u,m],scale:[9,16+u*2,10]}),r.push({pos:[g-d*3,11+u*2,m],scale:[7,2,7]},{pos:[g-d*4.5,6+u*1.5,m],scale:[.6,7,6]}),o.push({pos:[g-d*5,7+u*1.5,m],scale:[1.05,13,1.05],rot:[Math.PI/2,0,0]},{pos:[g-d*5,2.5,m-4],scale:[.75,8,.75]});for(let v=0;v<3;v++)c.push({pos:[g-d*4.75,7+u*1.5+v*.8,m+3],scale:[.14,.14,1.3]})}if(f==="relay"){const u=Wh(e,this.dish,this.m.pipe,d*Math.max(37,h.width+d*h.center+5),16,-30);u.scale.setScalar(2.3),u.rotation.z=d*.42,a.push({pos:[d*Math.max(37,h.width+d*h.center+5),12,-30],scale:[3,6,3]})}}if(t%2===0){const u=(Cn(t%20+101)-.5)*20,m=-27,g=3.5+Cn(t%20+31)*1.4;a.push({pos:[u,(g-6)/2,m],scale:[4,g+6,4.2]}),r.push({pos:[u,g-.22,m],scale:[4.3,.5,4.5]},{pos:[u,g-.65,m-.5],scale:[2.3,.8,2.2]}),r.push({pos:[u,g-.66,m+2.08],scale:[3.9,1.09,.28]});for(const v of[-1,1]){l.push({pos:[u+v*1.66,(g-6)/2,m+2.09],scale:[.29,g+5.6,.33]}),c.push({pos:[u+v*1.62,g-.29,m+2.31],scale:[.23,.3,.13]});for(let y=0;y<3;y++)l.push({pos:[u+v*(.18+y*.46),g-.81,m+2.28],scale:[.16,.52,.09],rot:[0,0,v*.54],color:16748106})}c.push({pos:[u,g-.26,m+2.27],scale:[2.38,.17,.13]}),this.obstacles.push({strip:e,x:u,z:m,radius:2.4,top:g,passed:!1})}const p=s.filter(u=>u.pos[1]<0&&u.scale[0]>1.35).map(u=>({pos:[u.pos[0],u.pos[1]+.145,u.pos[2]],scale:[u.scale[0]*1.08,.06,u.scale[2]*1.04],rot:[0,u.rot?.[1]??0,0]}));hr(e,this.rock,this.m.black,p),hr(e,this.rock,this.m.rockSolid,s),hr(e,this.block,this.m.structure,r),hr(e,this.block,this.m.concrete,a),hr(e,this.pipe,this.m.pipe,o),hr(e,this.beam,this.m.structure,l),hr(e,this.beam,this.m.crimson,c)}advance(t,e,n=!1){for(const s of this.strips){if(s.position.z+=t*e,s.position.z>cn+25){s.position.z-=es;for(const r of this.obstacles)r.strip===s&&(r.passed=!1)}s.visible=s.position.z>-600}}}const Si={x:11,centerY:8,halfWidth:9,halfHeight:8,startZ:-165};function El(i){return i===0?-11:Si.x}function Xf(i,t){if(!(Math.abs(t-Si.centerY)>Si.halfHeight)){if(Math.abs(i-El(0))<=Si.halfWidth)return 0;if(Math.abs(i-El(1))<=Si.halfWidth)return 1}}function CS(i,t,e,n){return i<0&&t>=0?{crossed:!0,selected:Xf(e,n)}:{crossed:!1}}const Uo=["aim","cannon","missile","boost","roll","route"],PS={aim:"lock",cannon:"cannon-kill",missile:"missile-kill",boost:"armed",roll:"reloaded",route:"gate"};function LS(i,t){return PS[i]!==t?i:Uo[Uo.indexOf(i)+1]||"complete"}function IS(i,t){return i==="cannon"&&(t==="cannon"||t==="boost")||i==="missile"&&t==="missile"}const qs={cannonBoost:4,missileBoost:35,nearBoost:12,formationBoost:15,boostDrain:24,armSeconds:1,rollMissiles:2};class Gl{charge=0;get progress(){return Math.min(1,this.charge/qs.armSeconds)}get armed(){return this.progress>=1}tick(t,e){const n=this.armed;return e&&(this.charge=Math.min(qs.armSeconds,this.charge+Math.max(0,t))),!n&&this.armed}convert(t){if(!this.armed||t<=0)return 0;const e=Math.min(Math.floor(t),qs.rollMissiles);return e>0&&(this.charge=0),e}}function DS(i,t,e=12,n=8){const s=Math.hypot(i/e,t/n),r=Math.max(1,s);return{x:i/r,y:t/r,limited:s>1.001}}function US(i,t,e){return e&&i>0?i-t:Math.max(0,i-t)}const N=i=>document.getElementById(i),Ze=new oS(N("combatFX")),Mt=new cS,Xe=(i,t,e)=>Math.max(t,Math.min(e,i)),bi=(i,t)=>i+Math.random()*(t-i),ye=new S0;ye.background=new Vt(qo.fog);ye.fog=new Tf(qo.fog,.00385);let mi;try{mi=new B2({antialias:!0,powerPreference:"high-performance"})}catch(i){throw N("error").hidden=!1,i}const uc=matchMedia("(pointer:coarse)").matches,jf=Math.min(devicePixelRatio,uc?1.15:1.5);mi.setPixelRatio(jf);mi.setSize(innerWidth,innerHeight);mi.outputColorSpace=qn;mi.toneMapping=i0;mi.toneMappingExposure=1.04;mi.shadowMap.enabled=!0;mi.shadowMap.type=mf;N("world").append(mi.domElement);const nn=new li(61,innerWidth/innerHeight,.2,1200),NS=UM(ye,uc?1024:2048),zr=new lS(ye),Tl=new hS(ye),Bn=new uS(ye),fn=new fS,fc=mS(mi,zr.mesh),Vl=new MS(fc);ye.environment=fc.env.texture;ye.environmentIntensity=.32;const Wl=new HM(mi,nn,NS,zr.clouds,js,Ca),FS=new Jt({color:16777215,side:ke}),im=new Jt({color:9825791}),dc=new Jt({color:16725599}),Xl=new Jt({color:10353407});function pc(i,t,e=[0,0,0],n=ye){const s=new St(i,t);return e instanceof T?s.position.copy(e):s.position.set(e[0],e[1],e[2]),n.add(s),s}function ai(i,t,e,n,s,r){return pc(new de(i,t,e),n,s,r)}function OS(i,t,e,n){const s=new Le;return s.setAttribute("position",new ne(i,3)),s.setIndex(t),s.computeVertexNormals(),pc(s,e,[0,0,0],n)}rS(fc);const H=Vl.player();ye.add(H);H.position.set(0,5,0);H.traverse(i=>{i instanceof St&&(i.castShadow=!i.material.transparent,i.receiveShadow=!0)});const ws=Vl.player();ye.add(ws);ws.position.set(7,7,-6);ws.scale.setScalar(1.67);ws.rotation.set(-.36,-.51,-.15);const zS=new nm(ws),Ps=new RS(ye,fc),qf=Ps.obstacles,Yf=new nm(H);let Ar=!1,Pn=30,ga=0;const fr=new JM(H),kS=new YM(H);let gt=new Wf,ef=!1,nf=.62;function bn(i){Ti+=Math.round(i*gt.multiplier*Vn.mode.score)}const Ri=new CM(ye,H),sm=new X2(Ps.strips,fc),Zs=new EM(ye),Kf=new AM(ye,Vl,Ri,Bn);function BS(i,t){Nt==="play"&&(Zs.ignite(i,t?6.3:2.3),t&&Cl(i,!0),Mt.secondary(t))}const rm=new IM(ye,H,qf,sm.yards);let mr=12;const ti=new tS,HS=new iS(ye,H);let Rr=0,sf=!1;const Zf=new dS(ye),Al=new pS(H),Jf=[];for(let i=0;i<44;i++){const t=pc(new de(.035,.035,bi(4,13)),new Jt({color:i%3===0?16764568:14806268,transparent:!0,opacity:.32,depthWrite:!1,blending:yn}),[bi(-25,25),bi(0,22),bi(-160,10)]);t.visible=!1,Jf.push(t)}const $f=new de(.14,.14,3),GS=new Ye(.13,.22,2.6,6),mc=new ei(.55,6,4),VS=(()=>{const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.13,"rgba(255,255,255,.85)"),e.addColorStop(.35,"rgba(255,255,255,.2)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Cf(i)})(),Qf=(i,t)=>new l1(new b0({map:VS,color:i,transparent:!0,opacity:t,blending:yn,depthWrite:!1})),WS=[-1,1].map(i=>{const t=Qf(4775167,.55);return t.position.set(i*.95,-.03,3.15),t.scale.set(1,1,1),H.add(t),t});let ms=0;const om=[-1,1].map(i=>{const t=Qf(8908543,.8);return t.position.set(i*1.75,.35,-1.5),t.visible=!1,H.add(t),t}),Rl=Array.from({length:24},()=>{const i=Qf(16766105,0);return i.visible=!1,ye.add(i),{obj:i,life:0,max:1,size:1}});function Cl(i,t){const e=Rl.find(n=>n.life<=0)||Rl.reduce((n,s)=>n.life<s.life?n:s);e.size=t?8:3.2,e.obj.position.copy(i),e.obj.scale.setScalar(e.size),e.obj.material.color.setHex(t?16757612:16770488),e.obj.material.opacity=.7,e.obj.visible=!0,e.life=e.max=t?.48:.22,Bn.shockwave(i,t)}const rf=Array.from({length:512},()=>new St($f,Xl));function tr(i,t,e){const n=rf.pop()||new St(i,t);return n.geometry=i,n.material=t,n.position.copy(e),n.quaternion.identity(),n}function No(i){rf.length<512&&rf.push(i)}let Ut=[],Ne=[];const XS=new T,jS=new T,am=new T,cm=new iv,qS=i=>cm.closestPointToPoint(i,!0,am).distanceTo(i);let Nt="menu",it=1,Xt=0,xn=0,Ti=0,gc=0,$n=1,Fo=1,Es=0,Ge=100,Qe=100,Re=6,ss=6,td=1,ed=.078,nd=8,zn=0,Ee=0,lm=1,Oo=0,Vi=0,gr=1,Pl=0,jl=!1,jp=[],xe,be=!1,ci=0,Ms=0,Ya=!1,dn=-1,hm=0,Ys=0,of,hi=new Gl,La=!1,af=!1,cf=!1,va=0,yi=0,ql=0,Ll=!1,vr=0,vc=0,Ka=0;const Nr=new Map;let Rt,je="aim",So=0,bo=0,id=!1;try{id=localStorage.getItem("iron-skies-trained")==="yes"}catch{}let $i=0,vo=new Vt(qo.fog),Er=new Vt(qo.fog);const xs=pc(new pi(3.7,.09,5,32),new Jt({color:16758368,transparent:!0,opacity:0,depthWrite:!1}),[0,5,0]);xs.rotation.x=Math.PI/2;xs.visible=!1;const Ss=pc(new pi(2.8,.13,5,30),new Jt({color:10414847,transparent:!0,opacity:0,depthWrite:!1}),[0,5,0]);Ss.visible=!1;const Za=new T(0,5,-75),Ia=new T(0,0,-1),qp=new tv,YS=new Bs(new T(0,0,1),75),Xh=new T;let Ts="forward",sd=innerWidth/2,rd=innerHeight/2,Yo=!1,Ko=!1,lf=!1;function KS(i){const t=i?.axes[2]||0,e=i?.axes[3]||0;Math.hypot(t,e)>.15&&(Ts="pad");let n=0,s=0;Ts==="mouse"?(qp.setFromCamera(new Q(sd/innerWidth*2-1,1-rd/innerHeight*2),nn),qp.ray.intersectPlane(YS,Xh)&&(n=Xh.x-H.position.x,s=Xh.y-H.position.y)):Ts==="pad"&&(n=t*12,s=-e*8);const r=DS(n,s);lf=r.limited,Za.set(H.position.x+r.x,H.position.y+r.y,-75),Ia.copy(Za).sub(H.position).normalize()}let xo=0;try{xo=Number(localStorage.getItem("iron-skies-best")||0)}catch{}N("best").textContent=String(xo).padStart(6,"0");const Gs=RM(N("touch")),sl=new Set,on={has:i=>sl.has(i)||Gs.held.has(i),add:i=>sl.add(i),delete:i=>sl.delete(i),clear:()=>{sl.clear(),Gs.reset()}};let zo=0,ko=0,xa=!1;function qe(i,t=.12,e="square",n=.055,s=i*.75){Mt.beep(i,t,e,n,s)}function um(){Mt.start()}function kr(i){ye.remove(i)}const De=new dM,fm=new pM(ye),Fe=N("laserCue");function dm(){De.reset(),fm.hide(),Fe.hidden=!0}function ZS(i){const t=De.hit,e=De.charging,n=De.firing,s=Math.floor(De.intensity*6),r=De.advance(i.age,H.position.x,H.position.y);if(n&&!De.firing&&!t&&To("EVADE"),fm.update(De,i.obj.position,i.age),De.charging&&!e&&(Ms=0,N("callout").style.opacity="0"),De.charging&&(!e||s!==Math.floor(De.intensity*6))&&Mt.chargeLaser(De.intensity),De.firing&&!n&&(Mt.fireLaser(),fn.impact(0,.4,.26)),r&&Js(35,!1,i.obj.position),Fe.hidden=!De.charging&&!De.firing,Fe.hidden)return;const o=Math.abs(H.position.y-De.height)>2.25;Fe.classList.toggle("clear",o);const a=o?"CLEAR":De.height<8.2?"▲ CLIMB":"▼ DIVE",c=De.direction>0?"❯❯❯":"❮❮❮",l=a+"   "+c+"   "+(De.charging?"LASER "+(De.next-i.age).toFixed(1)+"s":"SWEEP");Fe.textContent!==l&&(Fe.textContent=l),Fe.style.setProperty("--charge",100*De.intensity+"%")}let he=!1,tt=new K0,Ht;const _s=new Z2(ye),Yp=new T,ln=new cM,kn=new rM(zr.clouds,uc);ye.add(ln,kn);ln.visible=kn.visible=!1;const JS=new Vt(4351106);function od(i){he=i,Wl.sea(i),tt=new K0,ln.visible=kn.visible=i,zr.mesh.visible=!i,N("game").classList.toggle("sea",i);try{N("seaBest").textContent=String(Number(localStorage.getItem("iron-tide")||0)).padStart(6,"0")}catch{}if(document.querySelector(".brand small").textContent=i?"OPERATION BLACK TIDE":"OPERATION DUSTFALL",i){for(const t of Ps.strips)t.visible=!1;for(const t of ln.children)t.visible=!1;ln.spray=0,kn.u.ship.value.setScalar(0),kn.u.drift.value=0}else Ps.advance(0,0);N("reticle").classList.remove("skipping"),N("seaBand").hidden=!0}const Kp=new T;function $S(i,t){const e=i.obj.position;return i.naval==="escort"?[-13,13].some(n=>t(Kp.set(n,10,-59))<3.8):(i.naval==="port"||i.naval==="starboard")&&t(Kp.set(e.x,10,-40))<4}function _a(i,t,e,n,s){Qn(t,e,n,i==="intake"?2:1,void 0,ln.targets[i]);const r=Ut[Ut.length-1];r.hp=r.max=s,r.naval=i,r.tag.className="battery naval",r.shot=2.1}function QS(i){if(i==="port"||i==="starboard")tt.disarmed++?Te("BOW GUNS SILENT"):(tt.opened=0,Mt.bulkhead(!0),_a("intake",0,8,-45,260),Te("INTAKE OPEN"));else if(tt.resolved=Xt,Fe.hidden=!0,N("seaBand").hidden=!0,ln.markers.visible=ln.salvo.visible=!1,i==="intake"){tt.escape=.001,Ge=Math.max(1,Ge),Mt.freight(),Te("FLY THROUGH");for(const t of Ne)t.life=0}else i==="escort"?(tt.sunk=!0,bn(3e3),Mt.freight(),Te("DESTROYER SUNK   +3000")):(tt.sabotage=!0,bn(2e3),Te(tt.route?"RADAR DOWN   •   SKY CLEAR":"PUMPS DOWN   •   +2s OPEN"))}function Da(){for(const i of Ut)Qi(i),kr(i.obj),i.tag.remove(),i.hp=0;Ut=[],Ne.forEach(i=>No(i.obj)),Ne=[],xe=void 0,Fe.hidden=!0,N("seaBand").hidden=!0,ln.salvo.visible=ln.markers.visible=!1}function tb(){const i=tt.next-Xt,t=tt.high,e=tt.safe(H.position.y),n=i<=Vn.mode.warn&&i>-.22;if(Fe.hidden=N("seaBand").hidden=!n,ln.markers.visible=n,ln.salvo.visible=n&&i<.52,i<=-.22){tt.high=!t,tt.next+=it===3?5.6-.49*(sn-1):8,tt.lastBeat=-1,tt.salvos++;return}if(!n)return;const s=Xe(1-i/Vn.mode.warn,0,1),r=Math.floor(s*6);r!==tt.lastBeat&&(tt.lastBeat=r,Mt.chargeLaser(s),Ms=0,N("callout").style.opacity="0",r===4&&Mt.battery(),r===6&&(e?(To("EVADE"),Dl(be)):Js(24,!1),fn.impact(0,t?-1:1,e?.16:.42))),Fe.classList.toggle("clear",e),Fe.style.setProperty("--charge",s*100+"%"),Fe.textContent=(e?"CLEAR":t?"▼ DIVE":"▲ CLIMB")+"   "+(t?"HIGH FLAK":"BROADSIDE")+"   "+Math.max(0,i).toFixed(1),N("seaBand").classList.toggle("low",t),ln.markers.position.set(0,t?6:9,-22),ln.salvo.position.set(0,t?10.5:4.5,-i*113)}function eb(i){tt.entered!==it&&(tt.enter(it),it===1&&(tt.next=18),it===3&&(tt.next=14));const t=tt.open;if(tt.advance(i),t!==tt.open&&Mt.bulkhead(tt.open),it===2&&(tt.resolved>=0||Xt>=60)){if(Ks<0&&(Ks=Xt,Da()),Xt-Ks<3||(Rn||(Qn(0,9,-138,1),Rn=Ut[Ut.length-1],Rn.elite=!0,Rn.hp=Rn.max=54,Rn.role="hunter",Rn.shot=2.4,Rn.obj.scale.multiplyScalar(1.42),Bf(Rn.obj,"hunter"),Rn.tag.className="battery",Te("KESTREL   •   INTERCEPT"),Mt.horn()),Rn.hp>0&&Rn.age<18))return;Rn.hp>0&&Te("KESTREL ESCAPED"),Rt||(Da(),Ho());return}if(it===1&&(tt.resolved>=0&&Xt-tt.resolved>3.6||Xt>=59)){Rt||(Da(),Ho());return}if(!(tt.resolved>=0)){if(it===2&&Xt>=3&&Xt<8){const e=tt.route?6:10,n=(Xt-7)*30,s=tt.route?H.position.y>e+1.5:H.position.y<e-1.5;n<0&&n>-73?(Fe.hidden=!1,Fe.classList.toggle("clear",s),Fe.textContent=s?"CLEAR   •   PIPE BRIDGE":tt.route?"▲ CLIMB OVER PIPE":"▼ DIVE UNDER PIPE",Fe.style.setProperty("--charge",100*(1+n/73)+"%")):Fe.hidden=!0,!tt.crossed&&n>=0&&(tt.crossed=!0,s?(_r("THREAD",250),Jn(15,!0),Mt.flyby()):Js(14,!1))}if(it===2&&Xt>=21&&tt.wave<20&&Vn.rest<=0&&(tt.wave=1/0,fl("suppressor",3),Te("BREAK THE JAMMER")),it===1&&Xt>15&&!ln.targets.escort.parent&&_a("escort",0,4,-59,64),it===2&&Xt>32){const e=tt.route?"mast":"pump";ln.targets[e].parent||_a(e,tt.route?11:-11,tt.route?12:3.5,-66,48)}it===3&&Xt>10&&!Ya&&(Mt.horn(),Ya=!0,_a("port",-17,6,-40,44),_a("starboard",17,6,-40,44),Te(tt.silent?"RADAR DOWN   •   NO ESCORT":tt.window===8?"INTAKE   +2s":"BREAK A BOW GUN")),(it!==2||Xt>=8)&&tb()}}function nb(i,t){const e=ln,n=Rt&&Rt.chosen===void 0,s=tt.resolved<0?0:tt.sink+=i,r=it===2&&!n,o=it===3;kn.step(i,t,H.position,it>1,!Fe.hidden||!!n);const a=kn.u.ship.value;a.setScalar(0);const c=it===1&&(!n||tt.sunk&&s<3);e.crossing.visible=r&&Xt>=.3&&Xt<8,e.crossing.position.set(0,tt.route?6:10,(Xt-7)*30),e.wreck.visible=o&&tt.escape>0&&tt.escape<1.3,e.wreck.position.set(0,8-tt.escape*tt.escape*13,-45+24*tt.escape),e.wreck.rotation.set(tt.escape*1.35,0,tt.escape*2),e.escort.visible=c,e.mast.visible=r&&(Ks<0||tt.sabotage&&s<2)&&Xt>24&&!!tt.route,e.pumps.visible=r&&(Ks<0||tt.sabotage&&s<2)&&Xt>24&&!tt.route;const l=-66-Math.max(0,15-Xt)*22;c&&(e.escort.position.set(0,-s*9,l),e.escort.rotation.set(0,Math.max(0,15-Xt)*.21,Math.min(.55,s*.35)),a.set(0,25,l+6)),e.mast.position.set(tt.route?11:-11,tt.route?0:-8,-74-Math.max(0,32-Xt)*35),e.mast.rotation.z=-s*1.2,e.pumps.position.set(-11,-s*3,e.mast.position.z);const h=kn.u.drift.value;e.rigs.forEach((p,u)=>{const m=u<4&&r;p.visible=!0,p.scale.setScalar(m?1:1.2+u*.08),p.position.set(m?0:(u%2?1:-1)*(103+18*(u%3)),0,m?32-(400+u*100-h%400)%400:20-(700+u*103-h*.51%700)%700)});const f=tt.escape,d=25*f-Math.max(0,10-Xt)*27;e.bridge.visible=o,e.bridge.position.set(0,20+f*11,-54+d),o&&a.set(0,27,-42+d);for(const[p,u]of[-1,1].entries()){const m=e.halves[p],g=e.doors[p],v=e.guns[p],y=(17+f*11)*u;m.visible=g.visible=o,m.position.set(y,-f*2,-77+d),m.rotation.z=-u*f*.18,v.visible=(c||o)&&!f,c?v.position.set(13*u,10-s*13,l+2):v.position.set(y,(p?e.targets.starboard:e.targets.port).parent?9:0,-46+d),v.rotation.x=tt.high?-.25:.14,v.rotation.y=o&&sn>=2?Math.sin(Xt*2.3)*.42:0,o&&sn>=3&&(m.rotation.z+=u*.09,m.position.x+=u*2),o&&(e.bridge.rotation.z=sn>=3?-.16:0),g.rotation.z=sn===4?u*.53:0,g.position.set(u*(4+(tt.open||f?8:0)+f*10),8-f*7,-42+d)}e.targets.intake.rotation.z+=i*(1.4+.65*sn),e.guide.visible=it===1&&!n&&Xt>=14&&!tt.sunk,e.guide.position.set(0,1,-37+h%4),e.spray=Math.max(0,e.spray-i),e.splash.visible=e.spray>0,e.splash.scale.setScalar(.5+(.35-e.spray)*5),e.splash.position.y=-3+e.spray*10,it===2&&tt.sabotage&&!tt.route&&s>0&&s<2&&(e.splash.position.set(-11,2,-65),e.splash.visible=!0)}function ib(i){N("sector").textContent=["","01   OPEN WATER",tt.route?"02   CRANE DECK":"02   FLOOD CHANNEL","03   LEVIATHAN"][it];const t=Math.ceil((it===1?59:60)-Xt);N("objective").textContent=i?"FLY THROUGH A GATE":tt.escape?"FLY CLEAR":it===1?tt.sunk?"DESTROYER SUNK":Xt<14?"INTERCEPT FIGHTERS":Xt<22&&!tt.ready?"DIVE TO SKIP MISSILES":"SINK DESTROYER  "+t+"s":it===2&&Ks>=0?Rn?"KESTREL   "+Math.max(0,Math.ceil(18-Rn.age))+"s":"REGROUP":it===2?tt.sabotage?"SABOTAGE COMPLETE":(Xt<29?Xt>8?"CLEAR THE RIG FIELD":tt.route?"CLIMB TO RADAR":"SKIM BELOW PIPES":tt.route?"BREAK RADAR":"BREAK PUMPS")+"  "+t+"s":Xt<10?"FORTRESS APPROACH":sn===4?"MELTDOWN • FIRE AT WILL":tt.disarmed?(tt.open?"HIT INTAKE  ":"SEALED  ")+(tt.window+(tt.open?0:3)-tt.opened).toFixed(1)+"s":"BREAK EITHER BOW GUN",it<3&&(N("progress").style.width=(i||tt.resolved>=0?100:100*Xt/(it===1?59:60))+"%"),tt.ready&&!i&&!tt.escape&&xe?.naval&&xe.naval!=="mast"&&(N("skillHint").textContent=Re||gt.active?"SKIP READY":"ROLL TO RELOAD")}let Vn=new j0,ui=0,sn=1,ya=0,xr=0,Il=0,hf=1,Ja=0,Rn,Ks=-1;const Yl=new nM,sb=new Jt({color:16763465});H.add(Yl);Yl.visible=!1;function $a(i){ui=i,Vn.rating=i,document.querySelectorAll("#modes button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e===i))),N("modeHint").textContent=["Standard patrols","Faster salvos","Maximum pressure"][i]+"  •  ×"+X0[i].score;try{localStorage.setItem("iron-mode",String(i))}catch{}}document.querySelectorAll("#modes button").forEach((i,t)=>i.onclick=()=>{$a(t),qe(350+t*150,.08)});try{$a([0,1,2].includes(Number(localStorage.getItem("iron-mode")))?Number(localStorage.getItem("iron-mode")):0)}catch{$a(0)}function _r(i,t){if(!it)return;const e=Ti;bn(t),Il=1.1;const n=N("bonus");n.textContent=i+"  +"+(Ti-e).toLocaleString("en-GB"),n.hidden=!1,n.getAnimations().forEach(s=>s.cancel()),n.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,offset:.12},{opacity:1,offset:.78},{opacity:0,transform:"translateY(-8px)"}],1100),qe(740,.14,"triangle",.07,1460)}function fl(i,t){const e=Math.min(t??Vn.number(i),14-Ut.filter(r=>r.hp>0&&r.role).length);if(e<=0)return;const n=++ql;e>1&&Nr.set(n,{total:e,killed:0,escaped:!1});let s;for(let r=0;r<e;r++){const o=i==="suppressor"&&r?"hunter":i,a=i==="suppressor"?r?Math.ceil(r/2)*(r%2?7:-7):0:(r-(e-1)/2)*(i==="swarm"?4.7:9),c=o==="artillery"&&H.position.y<3.2?2:o==="swarm"?5+Math.abs(a)*.32:o==="suppressor"?11:r%2?5:9;Qn(Xe(a,-19,19),c,-117-r*4,o==="bulwark"||o==="artillery"||o==="suppressor"?1:0,e>1?n:void 0);const l=Ut[Ut.length-1];l.role=o,l.hp=l.max=$2[o],l.guard=s,l.shot=1.25+r*.19,o==="suppressor"&&(s=l),Bf(l.obj,o),s&&s!==l&&l.tag.classList.add("screened"),(o==="lancer"||o==="bulwark"||o==="suppressor")&&(l.tag.classList.add("special",o),l.tag.textContent=o==="lancer"?"RAM":o==="bulwark"?"MSL":"JAM")}}function rb(i,t){const e=i.obj.position,n=i.role,s=H.position;i.guard&&i.guard.hp<=0&&(i.guard=void 0,i.tag.classList.remove("screened"),Un(e,5));const r=n==="lancer"?46:n==="swarm"?31:21;if(e.z+=t*(r+(Pn-30)*.34)*(n==="lancer"&&e.z>-52?1.55:1),i.elite){e.z=Math.min(-51,-138+i.age*37)+6*Math.sin(i.age*2);const o=kt.smoothstep(i.age%4,1.9,3.4),a=Math.floor(i.age/4)%2?-1:1;e.x=a*(1-o*2)*12,e.y=8+4.2*Math.sin(i.age*1.6),i.obj.rotation.z=a*o*(1-o)*3.6,i.tag.style.setProperty("--health",100*i.hp/i.max+"%")}else n==="lancer"?(e.z<-46?(e.x=kt.damp(e.x,s.x,3,t),e.y=kt.damp(e.y,s.y,4,t)):i.committed||(i.committed=!0,i.tag.classList.add("committed"),Mt.flyby()),i.tag.textContent=gt.canRam(0)&&!Ee?"RAM":"DODGE"):(e.x=Xe(i.baseX+Math.sin(i.age*1.6)*(n==="hunter"?7:1.2),-21,21),e.y=i.baseY+.7*Math.sin(i.age*2.3));i.elite||(i.obj.rotation.z=.27*Math.cos(i.age*2)),n==="swarm"&&e.z<-65&&i.shot>0&&i.age>1.1&&(Math.abs(i.baseX)<4&&Fe.hidden&&ec(i),i.shot=-1),!(n==="lancer"||n==="swarm"||e.z>-20)&&(i.shot-=t,i.shot<.75&&n==="hunter"&&!i.committed&&(i.committed=!0,i.mark=s.clone(),i.tag.classList.add("committed")),i.shot<=0&&Fe.hidden&&(n!=="suppressor"&&ec(i),i.tag.classList.remove("committed"),i.committed=!1,i.mark=void 0,i.shot=n==="hunter"?1.35:2.5))}function ob(i){const t=Ut.find(o=>o.kind===2&&o.hp>0),e=!Fe.hidden||!he&&it===3&&!!t&&De.next-t.age<2.4,n=he?it===2&&Ks>=0||it<3&&tt.resolved>=0||it===3&&tt.silent&&Xt>=8&&Xt<19:it===1&&(ve.time<9||ve.broken||ve.time>37)||it===2&&(Xt<10||Xt>40),s=Vn.decide(i,it,Xt,{x:H.position.x,y:H.position.y,hull:Ge,combo:$n,drive:gt.active,blocked:e||n||!!tt.escape||Ut.filter(o=>o.hp>0&&!o.naval).length>=7,phase:sn});if(s&&fl(s),!t)return;const r=J2(t.hp/t.max);if(r>sn&&(sn=r,ya=.9,Mt.bulkhead(!0),Bn.shockwave(t.obj.position,!0,16742195),r===2&&!(he&&tt.silent&&Xt<19)&&fl("hunter",2),r===3&&!(he&&tt.silent&&Xt<19)&&fl("lancer",2),r===4&&(tt.meltdown=!0,Mt.horn()),Te(["","","FLIGHT DECK OPEN","HULL BREACH","MELTDOWN"][r])),!he){for(const o of[-1,1]){const a=t.obj.getObjectByName("turret-"+o);a&&(a.rotation.y=Math.sin(Xt*3)*.6,a.position.x=o*(4.6+(sn-1)*1.3))}t.obj.rotation.z=.04*sn*Math.sin(Xt)}if(sn>=2&&(ya-=i,ya<=0&&!e)){if(ya=sn===4?1.4:sn===3?2.15:3.1,(he||sn>=3)&&ec(t),he)for(const o of[-1,1]){const a=t.obj.position.clone();a.x=o*18,a.y=15;const c=H.position.clone().sub(a);c.x+=o*4*Math.cos(Xt*2.3),Ne.push({obj:tr(mc,dc,a),v:c.normalize().multiplyScalar(58),life:2,damage:8,hostile:!0})}if(sn>=3){const o=t.obj.position.clone();o.x+=Xt%2>1?7:-7,o.y+=5,Un(o,16,!0),Zs.ignite(o,1.35),Ri.breakUp(o,0)}}}function ad(){Ht=void 0,_s.hide(),kn.visible=!1,kn.position.y=0,N("chaseHUD").hidden=N("chaseLabels").hidden=!0,N("game").classList.remove("breakneck","mach","carrier-surge","chase-terminal"),N("nextChase").hidden=!0;for(const i of Ps.strips)i.position.y=0;zr.mesh.visible=!0,ye.fog.density=.00385,Rn=void 0,Ks=-1,hf=1,Ja=0,Vn=new j0,Vn.rating=ui,De.warning=Vn.mode.warn,sn=1,ya=xr=Il=0,N("bonus").hidden=!0,dm(),Ai=new $0,Go=0,Ms=0,N("callout").style.opacity="0",N("warning").textContent="",$i=0,N("routeAward").hidden=!0,be=!1,ci=0;for(const i of Ut)(i.naval||i.battery!==void 0||i.obj===fe.heart||i.obj===wi.jet)&&Qi(i);pe=new Q0,wo=0,N("rookRadio").hidden=N("rookMark").hidden=!0,fe.reset(),ve=new J0,Fi=0,Ma=0,Ls=1,Ln.reset(),Qa.reset(),uf=dl=0,Yf.reset(),Ar=!1,Pn=30,ga=0,gt=new Wf,ef=Mt.overdrive=!1,Zs.reset(),Kf.reset(),Ri.reset(),rm.reset(),ti.reset(),Rr=0,sf=!1,wb(),Ze.reset(),Tl.reset(),Bn.reset(),fn.reset(),Ys=0,of=void 0;for(const i of Rl)i.life=0,i.obj.visible=!1;Zf.update([]),Al.reset(),Nr.clear(),Ut.forEach(i=>{i.hp>0&&kr(i.obj),i.tag.remove()}),Ne.forEach(i=>No(i.obj)),Ut=[],Ne=[],xe=void 0}function Dn(i){i==="menu"&&od(!1),N("seaBand").hidden=!0,(i==="paused"||i==="end")&&Cb(),(i==="paused"||Nt==="paused"&&i==="play")&&qe(i==="paused"?720:420,.065,"triangle",.07,i==="paused"?420:720),i!=="play"&&(Fe.hidden=!0,N("rookRadio").hidden=N("rookMark").hidden=!0,on.clear(),Vo=null,zo=ko=0,N("stick").style.transform=""),Nt=i,N("chaseHUD").hidden=N("chaseLabels").hidden=!(Ht&&i==="play"),N("menu").hidden=i!=="menu",N("hud").hidden=i==="menu",N("end").hidden=i!=="end",N("paused").hidden=i!=="paused",N("touch").hidden=i!=="play"||!matchMedia("(pointer:coarse)").matches,H.visible=i!=="menu",ws.visible=i==="menu",i!=="play"&&(Tl.reset(),Jf.forEach(t=>t.visible=!1),xs.visible=Ss.visible=!1),N("pause").hidden=i==="menu",N("game").classList.toggle("in-flight",i==="play"),i!=="play"&&(Yo=Ko=!1),N("routeSigns").hidden=i!=="play"||!Rt||Rt.chosen!==void 0,N("routeAward").hidden=i!=="play"||$i<=0,N("training").hidden=i!=="play"||it!==0||je==="route"}function Te(i){Fe.hidden&&(N("callout").textContent=i,N("callout").style.opacity="1",Ms=2.2)}function fi(i=!id,t=!1,e=!1){if(um(),ad(),od(t),Er.set(qo.fog),vo.copy(Er),hi=new Gl,Ts="forward",Yo=Ko=!1,La=af=cf=!1,va=yi=vr=vc=Ka=0,Ll=!1,ql=0,N("game").classList.remove("boost-active","reload-armed"),it=0,je=i?"aim":"route",So=bo=0,Xt=0,Ti=0,gc=0,$n=1,Fo=1,Es=0,Ge=100,Qe=65,Re=3,ss=6,td=1,ed=.078,nd=8,zn=Ee=Oo=Vi=0,gr=1,Pl=0,jl=!1,hm=0,Ya=!1,dn=-1,H.position.set(0,5,0),H.rotation.set(0,0,0),e){Ht=new Im(ui),it=2,Qe=100,Re=4,Pn=40,gt.gain(12),N("game").classList.add("breakneck"),document.querySelector(".brand small").textContent="OPERATION BREAKNECK",Er.set(4350072),vo.copy(Er),_s.update(Ht,xn,0);for(const n of Ps.strips)n.position.y=-112;Te("KEEP IT ON RADAR"),Mt.horn()}Dn("play"),e?(N("chaseHUD").hidden=N("chaseLabels").hidden=!1,ym()):he?(it=1,Re=6,Te("BLACK TIDE")):i?lb():Ho(),qe(300,.4,"triangle",.09,750),Kl()}function Pe(i){const t=i.clone().project(nn);return{x:(t.x+1)*innerWidth/2,y:(1-t.y)*innerHeight/2,visible:t.z<1&&t.z>-1&&Math.abs(t.x)<1.1&&Math.abs(t.y)<1.1}}function Qn(i,t,e,n=0,s,r){const o=r??Vl.enemy(n);o.position.set(i,t,e),ye.add(o);const a=document.createElement("div");a.className="enemy-tag",N("target-layer").append(a);const c=n===2?Gf.warden:n===1?4:2;Ut.push({obj:o,hp:c,max:c,baseX:i,baseY:t,age:0,phase:bi(0,Math.PI*2),kind:n,shot:bi(1,3),tag:a,near:!1,formation:s})}const ab={aim:{title:"LINE UP THE TARGET",detail:"Move the mouse / right stick to aim. WASD / left stick moves the aircraft."},cannon:{title:"CANNON TAKEDOWN",detail:"Hold left click / Space / RT. Keep the reticle on the drone."},missile:{title:"MISSILE TAKEDOWN",detail:"Aim until the targeting reticle turns red. Right click / F / LT fires a guided missile."},boost:{title:"CHARGE YOUR RELOAD",detail:"Hold Shift / A to boost. Watch the amber ring fill."},roll:{title:"BARREL ROLL TO RELOAD",detail:"Press Q / E or LB / RB when the ring is full."},route:{title:"CHOOSE YOUR ROUTE",detail:"Fly through a gate to acquire its upgrade and begin the mission."}},cb={aim:"Steer with the joystick to line up the drone.",cannon:"Hold FIRE while lined up with the drone.",missile:"Steer until the reticle turns red. Tap MSL.",boost:"Hold BOOST until the amber ring fills.",roll:"Tap ROLL to reload.",route:"Steer through a gate."};function pm(){const i=ab[je];N("trainingTitle").textContent=i.title,N("trainingDetail").textContent=matchMedia("(pointer:coarse)").matches?cb[je]:i.detail,N("training").hidden=it!==0||je==="route"||Nt!=="play",N("trainingProgress").replaceChildren(...Uo.map((t,e)=>{const n=document.createElement("i");return n.className=e<Uo.indexOf(je)?"done":t===je?"current":"",n}))}function lb(){je="aim",So=0,bo=0,Qn(6,7,-65),pm()}function Bo(i){if(it!==0)return;const t=LS(je,i);if(t!==je){if(t==="complete"){id=!0;try{localStorage.setItem("iron-skies-trained","yes")}catch{}N("training").hidden=!0;return}je=t,So=0,pm(),qe(580,.18,"triangle",.08,950),t==="missile"&&(bo=.7),t==="boost"&&(hi=new Gl,Qe=Math.max(Qe,65),Re=Math.min(Re,ss-2)),t==="route"&&Ho()}}const Ln=new yM,Qa=new wM(H,N("combatFX"));let Ai=new $0,ve=new J0,Fi=0,uf=0,dl=0,mm=!1;const jh=new T,hb=new T;function cd(){let i,t=-1;for(const e of Ut){if(e.hp<=0||e.naval==="intake"&&!tt.open)continue;const n=e.obj.position,s=hb.copy(n).sub(H.position),r=s.dot(Ia)/Math.max(.001,s.length());if(!SM(s.x,s.y,s.z,r,e===xe)||(jh.copy(n).project(nn),Math.abs(jh.x)>.98||Math.abs(jh.y)>.98)||e!==xe&&r<=t)continue;let o=!1;for(const a of qf){if(he)break;const c=a.strip.position.z+a.z;if(c>=0||c<=s.z)continue;const l=c/s.z;if(Math.abs(H.position.x+l*s.x-a.x)<a.radius&&H.position.y+l*s.y<a.top){o=!0;break}}if(Math.max(Math.abs(n.x),Math.abs(H.position.x))>19)for(let a=4;a<-s.z&&!o;a+=4){const c=a/-s.z,l=H.position.x+s.x*c,h=H.position.y+s.y*c;Math.abs(l)>19&&(W0(js.value+a,h,Math.sign(l))-l)*Math.sign(l)<0&&(o=!0)}if(!o){if(e===xe)return e;i=e,t=r}}return i}function ub(){if(!Ln.due)return;const i=cd(),t=Ln.take(!!i);if(t<0||!i)return;const e=Qa.muzzle(t),n=tr($f,Xl,e),s=i.obj.position.clone().sub(e).normalize().multiplyScalar(138);Ne.push({obj:n,v:s,life:1.1,damage:1,mode:"return",hostile:!1,returned:!0,target:i}),Mt.returnFire(t)}let pe=new Q0,wo=0;const wi=gM(),gm=new T;function tc(i){N("rookLine").textContent=i,wo=2.45,N("rookRadio").hidden=!1,Mt.intercept()}function fb(){pe.enter(it),wi.shell.visible=pe.armour>0,Qn(-Ls*15,12,-94,1,void 0,wi.jet);const i=Ut[Ut.length-1];i.hp=i.max=pe.strength,i.shot=1/0,i.tag.className="rookTag",i.tag.textContent=it===1?"ROOK  /  ARMOUR":"ROOK",tc(it===1?"That freight is mine.":it===3?"Warden, take the wings.":ve.broken?"That was my ride home.":pe.armour?"Still flying my route?":"I liked that paint job.")}function vm(i,t=!1){Qi(i),i.hp=0,i.tag.remove(),kr(i.obj),pe.escaped=!0,pe.armed=!1,t?(bn(1500),Un(i.obj.position,21),Bn.shockwave(i.obj.position,!0,16734257),Mt.explosion(!1),tc("Keep the armour. I’ll be back.")):it===2&&tc("See you at the fortress.")}function db(i){const t=i.age,e=i.obj.position,n=kt.smoothstep(t,0,1.2),s=kt.smoothstep(t,pe.limit-.72,pe.limit),r=Math.sin((t-1.3)*1.49)*11;if(e.set(kt.lerp(-Ls*15,r,n),9+Math.sin(t*2)*2+s*19,-94+n*42+Math.sin(t*1.9)*9-s*38),i.obj.rotation.set(.05+s*.65,0,-Math.cos((t-1.3)*1.49)*.5+s*3.7),t>=pe.limit){vm(i);return}const o=pe.attack(t,H.position.x,H.position.y,be);if(o==="mark"&&(gm.set(pe.aimX,pe.aimY,-2),Mt.prime()),o==="fire"){for(const c of[-2.7,0,2.7]){const l=new T(pe.aimX+c,pe.aimY,0).sub(e).normalize().multiplyScalar(65);Ne.push({obj:tr(mc,dc,e),v:l,life:2,damage:10,hostile:!0})}Mt.battery(),Un(e,5)}i.tag.style.setProperty("--health",100*i.hp/i.max+"%");const a=it===1?"ROOK  /  ARMOUR":"ROOK   "+Math.ceil(pe.limit-t)+"s";i.tag.textContent!==a&&(i.tag.textContent=a),i.tag.classList.toggle("charging",pe.armed),wi.lamps.color.setHex(pe.armed?16774063:16726049)}function pb(i){wo=Math.max(0,wo-i),N("rookRadio").hidden=!wo||dn>=0;const t=N("rookMark");if(t.hidden=!pe.armed||dn>=0,!t.hidden){const e=Pe(gm);t.style.left=e.x+"px",t.style.top=e.y+"px"}}const fe=new _M(ye);let Ls=1,Ma=0;const Ui=new T;function mb(i){const t=ve.time;ve.step(i,fe.down,!Ut.some(o=>o.hp>0));const e=ve.time;if(ve.strike&&!ve.broken){const o=Fi;Fi+=i,Fi>2&&Fi<Ur&&Math.floor(o*2)!==Math.floor(Fi*2)&&Mt.escapePulse(Fi>Ur-1.6)}if(fe.advance(e,i,mr,Ls,Fi,ve.broken?ve.exitAge:-1),t<2.1&&e>=2.1&&Mt.freight(),ve.broken){if(ve.exitAge<2.8&&(Ma-=i)<=0&&(Ma=.065,fe.enginePoint(Ui),Ui.y+=2,Ri.burn(Ui,1.5,!1),Un(Ui,6)),ve.blasts<7&&ve.exitAge>=ve.blasts*.22){const o=ve.blasts++;Ui.set(fe.x,5,fe.z-91+o*20),Un(Ui,34,!0),Zs.ignite(Ui,6),Ri.breakUp(Ui,1),Bn.shockwave(Ui,!0,16756017),Mt.explosion(o%3===0),fn.impact(-Ls,.4,o===0?.64:.21)}}else if(ve.strike&&e<Hf){if(t<ys){Qn(fe.x,11.3,fe.z-87,1,void 0,fe.heart);const o=Ut[Ut.length-1];o.max=o.hp=Gf.engine,o.tag.className="battery reactor",o.tag.textContent="CORE",o.shot=1/0}fe.heart.position.z=fe.z-87,fe.heart.children[0].rotation.y=Math.sin(xn*6)*.6,fe.heart.scale.setScalar(1.15+.16*Math.sin(xn*12))}const n=1-kt.smoothstep(Math.abs(H.position.x-fe.x),3.95,7.6),s=fe.z-91,r=kt.smoothstep(28-s,0,25)*(1-kt.smoothstep(-fe.z,36,58));if(H.position.y=Math.max(H.position.y,1.4+n*r*(5+3*(1-kt.smoothstep(Math.abs(s),10,29)))),(Ma-=i)<=0&&e>1&&e<47&&!ve.broken&&(Ma=.11,gb()),e>=ys)for(const o of Ut)o.battery!==void 0&&o.hp>0&&(Qi(o),fe.stow(o.battery),o.hp=0,o.tag.remove(),kr(o.obj))}function gb(){for(let i=0;i<3;i++)fe.down[i]&&(Ui.set(fe.x,4.53,fe.z+Qu[i]),Ri.burn(Ui,.88,!1));for(const i of[-1,1])Ri.stack(fe.x+i*1.67,fe.z-95)}function vb(){if(ve.time>=ys){if(Fi>=Ur)for(const r of Ut)r.obj===fe.heart&&r.hp>0&&(Qi(r),r.hp=0,r.tag.remove(),kr(r.obj));return}const i=MM[uf];if(i&&ve.time>=i.at){const r=vM(uf++);if(fe.down[r]){const o=Ut.find(a=>a.battery!==void 0&&a.hp>0);o&&(o.volley={x:H.position.x+i.side*2.5,y:H.position.y,sent:0},o.age=0,Mt.prime())}else{let o=Ut.find(c=>c.battery===r&&c.hp>0);if(!o){const c=fe.deploy(r);Qn(c.position.x,c.position.y,c.position.z,1,void 0,c),o=Ut[Ut.length-1],o.battery=r,o.max=o.hp=Gf.guns[r],o.shot=1/0,o.tag.className="battery",o.tag.textContent="0"+(r+1)}const a=H.position.x*i.side>15?-i.side:i.side;o.volley={x:H.position.x+a*i.offset,y:H.position.y,sent:0},o.age=0,Mt.prime()}}const t=ve.escort(Xt,Ut.filter(r=>r.escort&&r.hp>0).length,$n,Ge,gt.active);if(!t)return;const e=dl===0,n=e?1:(dl-1)%3;dl++;const s=++ql;Nr.set(s,{total:t,killed:0,escaped:!1}),t===4&&Te("INTERCEPTORS INBOUND");for(let r=0;r<t;r++){const o=r-(t-1)/2,a=e?o*5:n===0?fe.x-o*3*Ls:n===1?o*9:Ls*(o*5-7);Qn(Xe(a,-19,19),e?6+Math.abs(o):n===1?10-o*2:8+Math.abs(o)*2,(e?-82:-98)-Math.abs(o)*9,t===4&&r===1?1:0,s);const c=Ut[Ut.length-1];c.escort={shape:n,j:o},c.shot=e?2.5:1.2+Math.abs(o)*.43+(o+1)*.18}}function xb(i,t){const{shape:e,j:n}=i.escort,s=i.obj.position,r=kt.smoothstep(i.age,.4,3.8),o=e===0?n*8:e===1?-n*9:Ls*(9+n*4);s.z+=(26+(Pn-30)*.32)*t,s.x=kt.lerp(i.baseX,o,r),s.y=i.baseY+Math.sin(r*Math.PI)*(e===1?n*3:2)-r*2,i.obj.rotation.z=(i.baseX-o)*.026*Math.sin(r*Math.PI),i.obj.rotation.y=Math.PI+i.obj.rotation.z*.5}function _b(i){const t=i.battery,e=i.volley,n=e.sent<3;if(fe.aim(t,e.x,e.y,n?Math.min(1,i.age*2):0),i.tag.classList.toggle("primed",n),i.tag.style.setProperty("--health",100*i.hp/i.max+"%"),n&&i.age>=.53+e.sent*.26){const s=i.obj.position,r=new T(e.sent%2?-.92:.92,0,5.9).applyQuaternion(i.obj.quaternion).add(s),o=tr(mc,dc,r),a=new T(e.x,e.y,0).sub(r).normalize().multiplyScalar(52);Ne.push({obj:o,v:a,damage:9,hostile:!0,life:3}),Un(r,4),Mt.battery(),e.sent++}}function Un(i,t=12,e=!1){Bn.burst(i,t,e)}function Hn(i){vr=.62,Ss.material.color.setHex(i),Ss.position.copy(H.position),Ss.scale.setScalar(.6)}function Eo(i){i==="arm"?(qe(440,.22,"triangle",.09,880),setTimeout(()=>qe(850,.16,"sine",.06,1200),95)):i==="reload"?(qe(280,.18,"triangle",.08,620),setTimeout(()=>qe(620,.23,"triangle",.09,1040),100)):(qe(220,.19,"sawtooth",.045,440),setTimeout(()=>qe(440,.16,"triangle",.035,660),70))}function Jn(i,t=!1,e=H.position){const n=Qe;Qe=Xe(Qe+i,0,100);const s=Math.round(Qe-n);return t&&s>0&&Ze.transfer(Pe(e),"boost",Math.min(17,Math.max(3,Math.ceil(s/2)))),s}function Dl(i){dn>=0||Ja>0||(Ja=.24,it>0&&(!Rt||Rt.chosen!==void 0)&&(gt.gain(i?7:3),gt.event("near")),Ht&&Ht.reward("GRAZE • THRUST",11),he&&H.position.y<2.8?_r("SEA SKIM",500):bn(250*$n),Jn(qs.nearBoost,!0),Ze.evade(Pe(H.position)),qe(500,.13,"triangle",.055,930))}function xm(i=!1){if(Ka>0)return;Ka=.65,it>0&&(gt.gain(i?20:15),gt.event("perfect")),Ht&&(Jn(18,!0),Ht.reward("PERFECT ROLL • THRUST",14)),zn*=.5,bn(300*$n),yi=.28,ci=.25,Un(H.position,12);const t=Math.min(1,ss-Re);Re+=t,t?Ze.reload(Pe(H.position),t):Ze.evade(Pe(H.position)),Hn(7657983),qe(870,.18,"triangle",.07,390)}function yb(i){i.flash=.07,i.obj.traverse(t=>{t instanceof St&&(t.userData.savedMaterial||(t.userData.savedMaterial=t.material),t.material=FS)})}function Qi(i){i.obj.traverse(t=>{t instanceof St&&t.userData.savedMaterial&&(t.material=t.userData.savedMaterial,delete t.userData.savedMaterial)})}function Sa(i,t,e){if(i.naval==="intake"&&!tt.open){Mt.hit(!0);return}if(!he&&i.kind===2&&sn<4&&(Ut.some(o=>o.linked&&o.hp>0)&&e!=="ram"&&e!=="return"?t*=.18:(e==="cannon"||e==="boost")&&(t*=gt.active?.74:.63)),i.guard&&i.guard.hp>0&&e!=="ram"&&e!=="return"&&!gt.active){Mt.hit(!0);return}if(i.role==="bulwark"&&(e==="cannon"||e==="boost")&&!gt.active&&(t*=.22),i.hp<=0||it===0&&!IS(je,e))return;if(i.obj===wi.jet){const r=pe.armour>0;if(pe.damage(t),r&&!pe.armour&&(wi.shell.visible=!1,Un(i.obj.position,15),it===1)){vm(i,!0);return}it===2&&pe.hull&&wo<=0&&!pe.replied&&(e==="return"||e==="deflect"||e==="missile")&&(tc(e==="missile"?"That one cost me a fin.":"Those were my rounds!"),pe.replied=!0),pe.hull||(Qi(i),pe.armed=!1,bn(6e3),Te("ROOK DOWN   +6000"),tc("Fine. The sky’s yours."))}if(i.hp-=t,it>0&&e!=="return"&&(gt.idle=0,e==="missile"&&(gt.gain(i.hp<=0?23:8),i.hp<=0&&gt.event("missile")),i.hp<=0&&(e==="cannon"||e==="boost")&&(gt.event("cannon"),zn=Math.max(0,zn-.12))),e==="missile"&&(Mt.missileImpact(),fn.impact(.18,-1,.36),i.hp>0&&(Cl(i.obj.position,!0),Zs.ignite(i.obj.position,3.2)),Ys=.03),i.hp>0&&(!i.naval&&i.battery===void 0&&i.obj!==fe.heart&&i.obj!==wi.jet&&bS(i.obj,i.hp/i.max,r=>Un(r,12)),yb(i)),(e==="cannon"||Ht&&e==="boost")&&Jn(qs.cannonBoost,!0,i.obj.position),Ze.impact(Pe(i.obj.position),i.hp<=0,i.kind===2),i.hp<=0&&Un(i.obj.position,i.kind===2?55:28,i.kind===2),i.hp<=0&&(Cl(i.obj.position,i.kind===2||e==="missile"),i.kind>0?(Ys=.03,Mt.freeze()):yi=Math.max(yi,.055)),i.hp>0){Bn.ricochet(i.obj.position,i.kind),Mt.hit(i.kind>0);return}const n=i.obj.position.clone();Ri.breakUp(n,i.kind),Zs.ignite(n,e==="ram"?1.9:i.kind===2?12:i.kind===1?6.4:4.4),i.naval?(Qi(i),QS(i.naval)):i.obj===fe.heart?(Qi(i),ve.wreck(),bn(5e3),Te("TRAIN WRECKED   +5000"),yi=.32,Mt.freight()):i.battery!==void 0?(Qi(i),fe.destroy(i.battery),fe.destroyed===3&&(bn(3e3),Te("+3000   •   HIT THE CORE"),Mt.result(!0))):Kf.split(i.obj,i.kind,e==="ram"),!i.naval&&it>0&&i.obj!==wi.jet&&i.obj!==fe.heart&&i.battery===void 0&&i.kind!==2&&(e==="cannon"||e==="boost")&&n.z<0&&!ti.loaded&&!ti.stored&&(ti.drop(n.x,n.y,n.z,i.kind+1),!sf&&Fe.hidden&&!(it===1&&Xt<8)&&(Te("BOOST THROUGH THE WAKE"),sf=!0)),Ht&&(e==="cannon"||e==="boost"?(Jn(15,!0,n),Ht.reward("CANNON • THRUST",9)):e==="missile"?Ht.reward("MISSILE • SURGE",15):e==="ram"?Ht.reward("RAM • SHOCK DRIVE",19):(e==="return"||e==="deflect")&&(Jn(22,!0,n),Ht.reward("RETURN • THRUST",12))),$n=Xe($n+1,1,16),Es=5,Fo=Math.max(Fo,$n),e==="missile"?(Jn(qs.missileBoost,!0,i.obj.position),Hn(7726591),Eo("boost")):e==="ram"&&Hn(16561503);let s=Math.round((i.kind===2?5e3:i.kind===1?350:150)*$n);if(bn(s),gc++,i.elite&&(_r("KESTREL",5e3),gt.gain(30),Re=Math.min(ss,Re+2)),(e==="return"||e==="deflect")&&_r("RETURN KILL",2500),e==="ram"&&Vn.ram()&&_r("TRIPLE RAM",2e3),i.kind===2&&gt.active&&_r("OVERKILL",1e4),i.formation!==void 0){const r=Nr.get(i.formation);r&&(r.killed++,r.killed===r.total&&!r.escaped&&(_r("FORMATION",1e3),e!=="return"&&(gt.gain(10),gt.event("formation"),Jn(qs.formationBoost,!0,n)),Ze.charge(Pe(n)),qe(550,.3,"triangle",.065,1100),Nr.delete(i.formation)))}if(ci=i.kind===2?1.2:.24,e!=="missile"&&Mt.explosion(i.kind>0),n.distanceTo(H.position)<32&&fn.impact(Math.sign(H.position.x-n.x),.6,.45),Pl&&Ge>0&&(Ge=Math.min(100,Ge+Pl)),i.tag.remove(),kr(i.obj),(jl||gt.active)&&e!=="return")for(const r of Ut)r!==i&&r.hp>0&&r.obj.position.distanceTo(n)<(gt.active?21:16)&&Sa(r,gt.active?3:1);if(it===0&&(je==="cannon"?Bo("cannon-kill"):je==="missile"&&Bo("missile-kill")),i.kind===2&&!i.naval){dm(),Te("WARDEN DESTROYED"),dn=1.1,be=!1;for(const r of Ne)r.life=0}}function Mb(i){const t=Yf.release(),e=ti.fire();e&&(To("FORGE"),gt.event("heist"),Rr=.28,Mt.release(e));const n=[i];if(e===1||gt.active){const s=Ut.filter(r=>r!==i&&r.hp>0&&r.obj.position.z<-7).sort((r,o)=>r.obj.position.distanceToSquared(i.obj.position)-o.obj.position.distanceToSquared(i.obj.position));n.push(...s.slice(0,gt.active&&e===1?4:2)),gt.active&&n.length===1&&i.kind!==2&&n.push(i)}for(let s=0;s<n.length;s++){const r=n[s],o=s===0?0:s===1?-1:1,a=H.localToWorld(new T((o||t)*2.5,-.43,-1)),c=tr(GS,im,a),l=r.obj.position.clone().sub(a).normalize().multiplyScalar(190);l.x+=o*60,Ri.exhaust(a,l,!0);const h=!s&&he&&tt.ready&&r===xe&&r.naval&&r.naval!=="mast"?a.clone():void 0;Ne.push({obj:c,v:l,skip:h,life:4,damage:nd*(h?2:1)*(e===2?1.75:1)*(s?.6:1)*(gt.active?1.2:1),hostile:!1,target:r,missile:!0,mode:"missile",pattern:e,pierced:e===2?new Set:void 0})}}function Zp(i=!1){if(!(it===0&&(i&&je!=="missile"||!i&&je!=="cannon"))){if(i){if(Vi>0)return;if(Re<=0&&!gt.active){Vi=.8,Ze.reject(),qe(100,.12,"triangle",.065,60);return}const t=(xe&&xe.hp>0?xe:void 0)||(Ts==="forward"?Ut.filter(e=>e.hp>0&&e.obj.position.z<-7&&(e.naval!=="intake"||tt.open)).sort((e,n)=>e.obj.position.distanceTo(H.position)-n.obj.position.distanceTo(H.position))[0]:void 0);if(!t||t.naval==="intake"&&!tt.open){Vi=.5,Ze.reject(),qe(100,.12,"triangle",.065,60);return}gt.active||(Re--,Re===0&&(gt.empty=0)),Vi=gt.active?.21:.4,Ze.launch(Pe(H.position)),fn.impact(-.36,1,.32),Mt.missile(),Mb(t);return}if(!(Oo>0||Ee>0)){Gs.clearFire(),Oo+=ed*gt.rate,it>0&&(!Rt||Rt.chosen!==void 0)&&gt.volley(),ms=.055,fn.impact(Math.random()-.5,.86,gt.unleashed?.175:.118),hf*=-1;for(const t of[-1,1]){if(gt.active&&t!==hf)continue;const e=tr($f,gt.active?sb:be?im:Xl,(gt.active?Yl.arms[t<0?0:1]:om[t<0?0:1]).getWorldPosition(new T)),n=Za.clone().sub(e.position).normalize().multiplyScalar(215);n.x+=t*hm,e.quaternion.setFromUnitVectors(new T(0,0,-1),n.clone().normalize()),Ne.push({obj:e,v:n,life:1.5,damage:td*(gt.active?1:.5)*(be?1.5:1)*(gt.unleashed?1.35:1),pierced:gt.unleashed?new Set:void 0,hostile:!1,mode:be?"boost":"cannon"})}Mt.fire(be||gt.unleashed)}}}function ec(i){if(i.hp<=0||i.obj.position.z>-12)return;let t=i.role==="artillery"?7:i.kind===2?5:i.role==="hunter"?3:1;for(let e=0;e<t;e++){const n=i.obj.position.clone().add(new T((e-(t-1)/2)*3,0,3)),s=tr(mc,dc,n);let r=(i.mark??H.position).clone().sub(n);r.x+=(e-(t-1)/2)*(i.role==="artillery"?3:4),r.y+=bi(-1,1),i.role==="artillery"&&i.baseY===2&&(r.y=0),r.normalize().multiplyScalar(52+it*5),Ne.push({obj:s,v:r,damage:i.kind===2?10:13,hostile:!0,life:4})}}function Js(i,t=!0,e){if(Nt!=="play"||it===0||dn>=0||Ge<=0)return;if(Ee>0&&t){xm();return}if(gt.guard>0)return;Ht&&(Ht.impact(),Qe=Math.max(0,Qe-6));const n=gt.absorb(i);if(!n){Al.hit(e),Mt.shieldHit(),fn.impact(0,.55,.18),Hn(3801045);return}Ge=Math.max(0,Ge-n),Es=0,$n=1,ci=.45,fn.impact(Math.sign(e?H.position.x-e.x:Math.random()-.5),e?Math.sign(H.position.y-e.y):.6,Math.min(.85,i/20)),Mt.damage(),Al.hit(e),N("flash").style.opacity=".22",setTimeout(()=>N("flash").style.opacity="0",120)}function nc(i){if(Nt==="play"){if(Ht){Fb(i);return}if(N("nextChase").hidden=!(he&&i),Dn("end"),Mt.result(i),N("nextTide").hidden=he||!i,he)try{localStorage.setItem("iron-tide",String(Math.max(Ti,Number(localStorage.getItem("iron-tide")||0))))}catch{}else{xo=Math.max(xo,Ti);try{localStorage.setItem("iron-skies-best",String(xo))}catch{}N("best").textContent=String(xo).padStart(6,"0")}N("resultTitle").textContent=i?"MISSION COMPLETE":"FIGHTER LOST",N("resultTag").textContent=Vn.mode.name.toUpperCase()+" / "+(he?"BLACK TIDE / "+(i?"VICTORY":"REPORT"):i?"OPERATION DUSTFALL / VICTORY":"OPERATION DUSTFALL / REPORT"),N("rank").textContent=he?Ai.grade(i,tt.sunk,tt.sabotage):Ai.grade(i,ve.broken,!pe.hull),N("finalScore").textContent=String(Ti),N("finalKills").textContent=String(gc),N("finalCombo").textContent="×"+Fo,N("finalLoops").textContent=String(vc)}}const Sb=[{name:"Overclock",desc:"Cannon fires 30% faster.",apply:()=>ed*=.7},{name:"Heavy rounds",desc:"Cannon damage +50%.",apply:()=>td*=1.5},{name:"Missile swarm",desc:"Missile damage +3, capacity +3.",apply:()=>{nd+=3,ss+=3,Re=ss}},{name:"Field repairs",desc:"Restore 40% airframe integrity.",apply:()=>Ge=Math.min(100,Ge+40)},{name:"Vampire alloy",desc:"Every destroyed hostile restores 4% armour.",apply:()=>Pl+=4},{name:"Chain reaction",desc:"Destroyed enemies damage nearby aircraft.",apply:()=>jl=!0}],bb=[{hex:16111242,css:"#ffe6a8"},{hex:15180622,css:"#ffd28c"}];function wb(){if(Rt){ye.remove(Rt.group);const i=new Set;Rt.group.traverse(t=>{t instanceof St&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>i.add(e)):i.add(t.material))}),i.forEach(t=>t.dispose()),Rt=void 0}N("game").classList.remove("choosing-route"),N("routeSigns").hidden=!0,N("routeAward").hidden=!0,$i=0}function Jp(i,t,e){const n=bb[t],s=new jt;s.position.set(El(t),Si.centerY,0),i.add(s);const r=new Jt({color:n.hex,transparent:!0,opacity:.95,depthWrite:!1});he&&r.color.setRGB(5,2.5,.22);const o=new Ve({color:10122570,flatShading:!0,roughness:.35,metalness:.6}),a=new Jt({color:n.hex,transparent:!0,opacity:.15,blending:yn,depthWrite:!1}),c=Si.halfWidth,l=Si.halfHeight;for(const h of[-1,1]){ai(.74,l*2+.9,.9,o,[h*(c+.36),0,0],s),ai(.44,l*2,.44,r,[h*c,0,.48],s),ai(1.15,l*2+.4,.25,a,[h*c,0,.63],s);for(const f of[-1,1])ai(1.75,.28,.45,r,[h*(c-.7),f*l,.5],s),ai(.28,1.6,.45,r,[h*c,f*(l-.7),.5],s)}for(const h of[-1,1])ai(c*2+1.4,.72,.9,o,[0,h*(l+.36),0],s),ai(c*2,.44,.44,r,[0,h*l,.48],s),ai(c*2,.95,.25,a,[0,h*l,.63],s);for(let h=8;h<=72;h+=12)for(const f of[-1,1]){const d=ai(.33,.05,4.3,r,[f*2.1,he?-6.6:-9.8,h],s);d.rotation.y=f*.52}for(const h of[-1,1])ai(.18,.08,115,a,[h*(c-.7),-9.83,8],s),ai(.1,.08,110,r,[h*(c-.7),-9.79,8],s);for(const h of[18,36]){for(const f of[-1,1])ai(.13,13,.12,a,[f*c,-.5,h],s);ai(c*2,.15,.12,a,[0,l,h],s)}return{mesh:s,material:r,color:n.hex,accent:n.css,side:t,upgrade:e}}function Ho(){if(ti.clearWakes(),Rt)return;const i=Sb.filter(o=>hM(o.name,Ge,jl));for(let o=i.length-1;o>0;o--){const a=Math.floor(Math.random()*(o+1));[i[o],i[a]]=[i[a],i[o]]}Ne.forEach(o=>No(o.obj)),Ne=[],xe=void 0;const t=new jt;t.position.z=Si.startZ,ye.add(t);const e=new Ve({color:5780303,roughness:1,flatShading:!0,side:ke}),n=OS([-2,-2,12,2,-2,12,0,4,7,-3,-2,-13,3,-2,-13,-1,22,-11,2,18,-23,-3,-2,-65,3,-2,-65,0,10,-65],[0,1,2,0,2,5,0,5,3,1,4,5,1,5,2,3,5,6,3,6,7,4,8,6,4,6,5,7,6,9,7,9,8,8,9,6,3,7,8,3,8,4],e,t);n.visible=!he;const s=Jp(t,0,i[0]),r=Jp(t,1,i[1]);Rt={group:t,gates:[s,r],misses:0};for(const o of Rt.gates){const a=N("route"+o.side);a.style.setProperty("--route",o.accent),a.querySelector("span").textContent=he&&it===1?o.side?"RADAR • FEWER FIGHTERS":"PUMPS • +2s INTAKE":o.side?"RIGHT ROUTE":"LEFT ROUTE",a.querySelector("b").textContent=o.upgrade.name.toUpperCase(),a.querySelector("small").textContent=o.upgrade.desc}N("routeSigns").hidden=!1,N("game").classList.add("choosing-route"),N("routeInstruction").textContent="FLY THROUGH A GATE",_m(),qe(260,.4,"triangle",.07,650),Kl()}function Eb(i){if(!Rt||Rt.chosen!==void 0)return;const t=Rt.gates[i];Rt.chosen=i,it===0&&(xr=0,Ti=gc=Es=vc=0,$n=Fo=1,Re=3,Qe=75,gt=new Wf,zn=Ee=Oo=Vi=0,hi=new Gl),he&&it===1&&(tt.route=i),t.upgrade.apply(),Ai.kit.push(t.upgrade.name),N("routeSigns").hidden=!0,N("game").classList.remove("choosing-route");const e=N("routeAward");e.style.setProperty("--route",t.accent),N("routeAwardName").textContent=t.upgrade.name.toUpperCase(),N("routeAwardEffect").textContent=t.upgrade.desc,e.hidden=!1,e.classList.remove("arrive"),e.offsetWidth,e.classList.add("arrive"),$i=1.55,N("routeFlash").style.setProperty("--route",t.accent),N("routeFlash").classList.remove("burst"),N("routeFlash").offsetWidth,N("routeFlash").classList.add("burst"),Ze.routeReward(Pe(H.position),t.accent),Hn(t.color),Cl(H.position,!0),ci=.6,yi=.32,qe(230,.18,"triangle",.08,460),setTimeout(()=>qe(460,.18,"triangle",.08,920),100),setTimeout(()=>qe(680,.4,"triangle",.09,1360),205),it===0&&(Ls=i===0?-1:1,Bo("gate")),it++,Xt=0,gr=2.7,it>1&&(Re=Math.min(ss,Re+3)),Qe=Math.max(Qe,65),La=!1,Ll=!1,Er.set(it===1?i===0?12162176:11959908:it===2?i===0?8876943:11631491:i===0?7833500:10844304),Kl()}function Tb(i,t){if(!Rt)return;const e=Rt.group.position.z;if(Rt.group.position.z+=i*t,Rt.chosen===void 0){const n=CS(e,Rt.group.position.z,H.position.x,H.position.y);n.crossed&&(n.selected!==void 0?Eb(n.selected):(Rt.misses++,Rt.group.position.z=Si.startZ*.75,N("routeInstruction").textContent="MISSED GATE · TRY AGAIN",qe(120,.3,"triangle",.07,75)))}else{const n=Rt.chosen;if(Rt.gates.forEach(s=>{s.material.opacity=s.side===n?Math.max(.15,1-Rt.group.position.z/95):.16}),Rt.group.position.z>90){const s=$i,r=N("routeAward"),o=r.hidden;ye.remove(Rt.group);const a=new Set;Rt.group.traverse(c=>{c instanceof St&&(c.geometry.dispose(),Array.isArray(c.material)?c.material.forEach(l=>a.add(l)):a.add(c.material))}),a.forEach(c=>c.dispose()),Rt=void 0,$i=s,r.hidden=o}}}function _m(){if(!Rt||Rt.chosen!==void 0)return;const i=Xf(H.position.x,H.position.y);for(const t of Rt.gates){const e=N("route"+t.side),n=Pe(new T(El(t.side),Si.centerY+Si.halfHeight+2,Rt.group.position.z)),s=t.side===0?innerWidth*.235:innerWidth*.735,r=t.side===0?innerWidth*.265:innerWidth*.765;e.style.left=Xe(n.x,s,r)+"px",e.style.top=Xe(n.y,innerHeight*.32,innerHeight*.42)+"px",e.classList.toggle("lined-up",i===t.side),t.material.opacity=i===t.side?1:.78+.18*Math.sin(xn*4+t.side)}}function ff(i){if(dn>=0||zn>0)return;nf=gt.active?.38:.62,Ee=nf,lm=i,zn=gt.rollDelay,Ln.roll(Ln.count>0&&!!cd());const t=ti.roll();t&&(Rr=.32,Mt.forge(t),Hn(t===1?4388351:16753461),Te(t===1?"SPLIT SEEKERS":"PIERCING DRILL"));const e=hi.convert(ss-Re);Re+=e,t&&Re===0&&(Re=1),e?(Ht&&(Jn(12,!0),Ht.reward("RELOAD • THRUST",8)),it>0&&(!Rt||Rt.chosen!==void 0)&&gt.event("reload"),vc++,it===0&&je==="roll"&&Bo("reloaded"),Ze.reload(Pe(H.position),e),Hn(11135487),ci=.35,t||Eo("reload")):t?Ze.evade(Pe(H.position)):hi.armed?(Ze.reject(),Ze.evade(Pe(H.position)),qe(620,.22,"triangle",.05,200)):(Ze.evade(Pe(H.position)),qe(620,.22,"triangle",.05,200))}let Go=0;const Ab=kl.map(([i,t])=>{const e=document.createElement("i");return e.title=i+" • "+t,N("skillLights").append(e),e});function To(i){if(it===0||!Ai.claim(i))return;const t=Math.round(500*gt.multiplier*Vn.mode.score);bn(500),Go=1.8,N("skillHint").textContent=i+"  +"+t,N("skills").classList.add("earned"),qe(1080,.19,"triangle",.04,1580)}function Rb(){const i=Rt&&Rt.chosen===void 0,t=Ut.find(a=>a.kind===2&&a.hp>0),e=Ut.find(a=>a.practice&&a.hp>0),n=N("skills");if(n.hidden=it===0||!!i,N("chainBar").hidden=$n<2,N("chainTime").style.width=Xe(Es*20,0,100)+"%",N("chainBar").classList.toggle("short",Es<1.4),!n.hidden){Ab.forEach((c,l)=>c.classList.toggle("lit",Ai.skills.has(kl[l][0]))),n.classList.toggle("earned",Go>0);const a=N("skillHint");Go<=0&&(a.textContent=e?gt.canRam(0)&&!Ee?"RAM DRONE":"DODGE DRONE":gt.hot?"COOL CANNON":ti.loaded?ti.loaded===1?"SALVO READY":"PIERCE READY":ti.stored?"ROLL TO FORGE":hi.armed&&Re<ss?"ROLL • RELOAD":Ln.count?"RETURN  "+Ln.count+"/3":"SKILLS  "+Ai.skills.size+"/5")}N("boss").hidden=!t,t&&(N("bossFill").style.width=100*t.hp/t.max+"%",N("bossHP").textContent="P"+sn+"  "+Math.ceil(t.hp)+" / "+t.max);const s=it===0?"TRAINING":it===1?"FREIGHT":it===2?"PURSUIT":"FORTRESS";N("sector").textContent=it?"0"+it+" / 03   "+s:s;const r=N("progress"),o=it===0?(Uo.indexOf(je)+1)/Uo.length:it===3?t?1-t.hp/t.max:dn>=0?1:0:it===1?ve.broken?.96+.01*ve.exitAge:ve.time/Hf:Math.min(.97,Xt/41);r.style.width=(i?100:Xe(o*100,0,100))+"%",N("objective").textContent=i?"CHOOSE A ROUTE":it===0?"FLIGHT TRAINING":it===3?dn>=0?"WARDEN DOWN":Ut.some(a=>a.linked&&a.hp>0)?"BREAK SHIELD RELAY":"DESTROY THE WARDEN":it===1?ve.broken?"FLY CLEAR":ve.strike?Fi>=Ur?"TRAIN ESCAPING":"HIT CORE   "+(Ur-Fi).toFixed(1)+"s":ve.time>=ys?"TRAIN ESCAPING":ve.time<3?"BREAK THE AMBUSH":ve.time<5?"DISARM THE TRAIN":"BATTERIES  "+fe.destroyed+" / 3":pe.hull&&(pe.sector<2||!pe.escaped)?"DOWN ROOK BEFORE HE FLEES":e?"SHIELD RAM DRILL":"INTERCEPT THE SQUADRON",he&&ib(!!i),t&&sn===4&&(N("objective").textContent="MELTDOWN • FIRE AT WILL")}function Cb(){if(Ht){N("outcome").textContent=Ht.gates+" GATES • "+Ht.hot+" DANGER ROUTES • "+Math.round(Ht.peak*Tr*3.6)+" KM/H",N("badges").textContent="FLIGHT TIME "+ml(Ht.time)+"   /   GAP "+Math.round(Ht.gap*Tr)+" M",N("loadout").textContent="BREAKNECK • INTERCEPT TRIAL",N("practiceList").replaceChildren();return}const i=[ve.broken?"TRAIN DOWN":fe.destroyed+" / 3 GUNS",pe.hull?it<2?"ROOK AT LARGE":pe.escaped?"ROOK ESCAPED":"ROOK ACTIVE":"ROOK DOWN"];N("outcome").textContent=he?[tt.sunk?"ESCORT SUNK":"ESCORT ACTIVE",tt.sabotage?tt.route?"RADAR DOWN":"PUMPS DOWN":"RIG INTACT",tt.skips+" SKIPS"].join(" / "):i.join("    /    "),N("badges").textContent=Ai.report,N("loadout").textContent=Ai.kit.join("   /   ")||"STANDARD LOADOUT",N("practiceList").replaceChildren(...kl.map(([t,e])=>{const n=document.createElement("div"),s=Ai.skills.has(t);n.classList.toggle("done",s);const r=document.createElement("b");return r.textContent=(s?"◆ ":"◇ ")+t,n.append(r,he&&t==="EVADE"?"Dodge a naval barrage":e),n}))}function Kl(){Rb(),Ht&&ym(),Il-=.065,Il<=0&&(N("bonus").hidden=!0),xr=Ti-xr<5?Ti:xr+Math.ceil(.48*(Ti-xr)),N("score").textContent=String(xr).padStart(6,"0"),N("combo").textContent="×"+$n,N("game").classList.toggle("boost-active",be),N("game").classList.toggle("critical",Ge<30),N("game").classList.toggle("reload-armed",hi.armed),N("warning").textContent=Ge<30?"AIRFRAME CRITICAL":""}let $p=!1;function Pb(){let i;if(!$p)try{i=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{$p=!0}N("padState").textContent=i?"GAMEPAD CONNECTED":"KEYBOARD / GAMEPAD";let t=i?.buttons.map(n=>n.pressed)||[];const e=n=>t[n]&&!jp[n];return Nt==="menu"&&e(3)?fi(!1,!1,!0):(Nt==="menu"||Nt==="end")&&e(2)?fi(!1,!0):Nt==="menu"&&(e(14)||e(15))?$a((ui+(e(15)?1:2))%3):Nt==="menu"&&(e(0)||e(9))?fi():Nt==="play"?e(9)?Dn("paused"):e(4)?ff(-1):e(5)&&ff(1):Nt==="paused"&&(e(9)||e(0))?Dn("play"):Nt==="end"&&e(0)&&fi(!1,he,!!Ht),jp=t,i}function Lb(i,t){if(mm=!!t,Ja=Math.max(0,Ja-i),Go=Math.max(0,Go-i),Ln.advance(i),dn>=0){dn-=i,dn<=0&&nc(!0);return}(!Rt||Rt.chosen!==void 0)&&(Xt+=i),$i>0&&($i=Math.max(0,$i-i),$i===0&&(N("routeAward").hidden=!0)),Ka=Math.max(0,Ka-i),it===0&&je!=="cannon"&&Gs.clearFire(),Ht?.tagged&&(Qe=Math.max(Qe,65)),it===0&&je==="missile"&&Re===0&&!Ne.some(u=>u.missile)&&(Re=1);const e=!!(Gs.fireQueued||on.has("Space")||Yo||t?.buttons[7]?.pressed||t?.buttons[2]?.pressed);Oo=US(Oo,i,e&&Ee<=0),Vi=Math.max(0,Vi-i),zn=Math.max(0,zn-i),Ee=Math.max(0,Ee-i),Es>0&&Ut.some(u=>u.hp>0&&u.obj.position.z<-4&&u.obj.position.z>=-100)&&(Es-=i,Es<=0&&($n=1));let n=Number(on.has("KeyD")||on.has("ArrowRight"))-Number(on.has("KeyA")||on.has("ArrowLeft")),s=Number(on.has("KeyW")||on.has("ArrowUp"))-Number(on.has("KeyS")||on.has("ArrowDown"));const r=t?.axes[0]||0,o=t?.axes[1]||0;n+=Math.abs(r)>.15?r:0,s+=Math.abs(o)>.15?-o:0,n=Xe(n+zo,-1,1),s=Xe(s+ko,-1,1);const a=on.has("KeyQ")||on.has("KeyE");(Gs.takeRoll()||a&&!af)&&ff(on.has("KeyQ")?-1:1),af=a,it>0&&(!Rt||Rt.chosen!==void 0)&&(gt.starts&&To("DRIVE"),gt.tick(i,e&&Ee===0,H.position.y<2.8,Re===0)&&(Re=1,Vi=0,Ze.reload(Pe(H.position),1),Eo("reload"))),Ar=on.has("KeyC")||!!t?.buttons[3]?.pressed;const c=on.has("ShiftLeft")||on.has("ShiftRight")||!!t?.buttons[0]?.pressed;(!c||Ht&&Qe>=25)&&(La=!1),be=(gt.active||Qe>0&&!La)&&Ee===0&&c&&!Ar,Qe=Xe(Qe+(be&&!gt.active?-(Ht?21:qs.boostDrain):gt.boostRecovery+(Ht?2:0))*i,0,100),Qe<=0&&(La=!0),be&&!Ll&&(Ze.activate(Pe(H.position)),Mt.boost(),Eo("boost")),Ll=be,hi.tick(i,be&&(it>0||je==="boost"||je==="roll"))&&(it>0&&(!Rt||Rt.chosen!==void 0)&&gt.event("boost"),it===0&&je==="boost"&&Bo("armed"),Ze.charge(Pe(H.position)),Hn(16760155),Eo("arm"));let l=be?15:11.8;const h=it===0||Rt&&Rt.chosen===void 0?18:24;if(H.position.x=Xe(H.position.x+n*l*i,-h,h),H.position.y=Xe(H.position.y+s*l*.8*i,1.4,15),cf=H.position.y<2.8,cf&&!be&&Ee===0?(Jn(7*i),va+=i,va>1.8&&(va=0,Ze.transfer(Pe(H.position),"boost",3))):va=0,H.rotation.z=Ee>0?lm*(1-Ee/nf)*Math.PI*2:kt.lerp(H.rotation.z%(2*Math.PI),-n*.57,1-Math.exp(-i*12)),Ee===0&&Math.abs(H.rotation.z)>Math.PI&&(H.rotation.z-=Math.sign(H.rotation.z)*Math.PI*2),H.rotation.x=kt.lerp(H.rotation.x,s*.22,i*7),H.rotation.y=kt.lerp(H.rotation.y,-n*.11,i*6),he){if(tt.fly(H.position.y,i)&&!Rt&&Mt.skim(),tt.escape){(Ut.length||Ne.length)&&Da();const u=Math.floor(tt.escape*5);tt.escape+=i,Math.floor(tt.escape*5)!==u&&(Un(new T((u%2?1:-1)*(9+5*tt.escape),6,-46+tt.escape*21),25,!0),u%3===0&&Mt.explosion(!0)),tt.escape>5&&nc(!0);return}}else it===1&&(!Rt||Rt.chosen!==void 0)&&mb(i);KS(t);const f=Ut.filter(u=>u.hp>0&&u.obj.position.z<-7),d=u=>{const m=u.obj.position;return u.naval==="intake"&&!tt.open||u.guard&&u.guard.hp>0&&!gt.active?1/0:tt.ready&&u.naval&&u.naval!=="mast"?Math.abs(m.x-H.position.x-m.z*Ia.x/Ia.z):new sc(H.position,Ia).distanceToPoint(m)};xe=f.filter(u=>d(u)<(u.kind===2?10:4)).sort((u,m)=>d(u)-d(m))[0],xe?.naval&&Ts==="forward"&&d(xe)<4&&Za.copy(xe.obj.position),xe&&!of&&Mt.lock(),of=xe,it===0&&(je==="aim"&&(So=xe?So+i:0,So>.35&&Bo("lock")),bo>0&&(bo-=i,bo<=0&&Qn(-7,9,-60)));const p=Gs.takeMissile();if(!Rt||Rt.chosen!==void 0?(ub(),e&&Zp(),(p||on.has("KeyF")||Ko||t?.buttons[6]?.pressed||t?.buttons[1]?.pressed)&&Zp(!0)):Gs.clearFire(),it>0&&!(Rt&&Rt.chosen===void 0)&&!Ht)if(ob(i),he)eb(i);else if(pe.due(it,Xt)&&!wi.jet.parent&&fb(),it===1){if(vb(),ve.time>=Hf&&!Rt&&!Ut.some(u=>u.hp>0)){bn(1e3),Ho();return}}else if(it<3){if(gr-=i,Ut.filter(u=>u.hp>0).length,!Ai.practice&&pe.sector===2&&(pe.escaped||!pe.hull)&&(Ai.practice=!0,!gt.ramCount)){Ms=0,N("callout").style.opacity="0",gt.gain(30),Qn(Xe(H.position.x+(H.position.x>0?-6:6),-16,16),Xe(H.position.y,4,12),-96);const u=Ut[Ut.length-1];u.practice=!0,u.shot=1/0,u.tag.classList.add("practice"),gr=3.4}if(Xt>=41&&!Rt&&Ut.filter(u=>u.hp>0).length===0){bn(1e3),Ho();return}}else{!Ya&&Xt>2&&(Ya=!0,Qn(0,8,-155,2),Te("IRON WARDEN INBOUND")),gr-=i;const u=Ut.find(m=>m.kind===2&&m.hp>0);if(u&&sn<4&&gr<=0&&uM(u.age,De.next,De.charging,De.firing)){Qn(u.obj.position.x+(u.obj.position.x>0?-6:6),u.obj.position.y,-55,1);const m=Ut[Ut.length-1];m.linked=!0,m.shot=1/0,m.tag.classList.add("linked"),Fe.hidden&&Te(gt.canRam(2)?"RAM THE RELAY":"SHOOT THE RELAY"),gr=4.6}}for(const u of Ut){if(u.hp<=0)continue;if(dn>=0)break;u.flash&&(u.flash=Math.max(0,u.flash-i),u.flash===0&&Qi(u)),u.age+=i;let m=u.obj.position;if(u.naval){u.tag.style.setProperty("--health",100*u.hp/u.max+"%"),u.tag.classList.toggle("sealed",u.naval==="intake"&&!tt.open),u.naval!=="intake"&&(u.shot-=i)<=0&&Fe.hidden&&tt.next-Xt>3&&(ec(u),u.shot=it===3?3.6:3);continue}if(u.role)rb(u,i);else if(u.obj===wi.jet){db(u);continue}if(u.obj===fe.heart){u.tag.style.setProperty("--health",100*u.hp/u.max+"%");continue}if(!u.role)if(u.battery!==void 0){_b(u);continue}else if(u.linked)m.z+=43*i,u.obj.rotation.z=.3*Math.sin(u.age*5);else if(u.practice)m.z+=25*i,u.obj.rotation.z=.15*Math.sin(u.age*4),u.tag.textContent=gt.canRam(0)&&Ee===0?"RAM":"EVADE";else if(Ht&&u.chaseGate!==void 0)m.z=Ht.distance-Hi[u.chaseGate]+22,m.x=u.baseX+.45*Math.sin(u.age*4),m.y=u.baseY,u.obj.rotation.z=.2*Math.cos(u.age*4);else if(u.escort)xb(u,i);else if(it===0)m.z=-62,m.x=u.baseX+Math.sin(u.age*.75+u.phase)*.8,m.y=u.baseY+Math.sin(u.age*.6)*.3,u.obj.rotation.z=Math.sin(u.age)*.12;else if(u.kind===2)m.z=Math.min(-58,m.z+19*i),m.x=Math.sin(u.age*.8)*9,m.y=8+Math.sin(u.age*.5)*3,ZS(u);else{m.z+=(Ht?24+(Pn-40)*.24:28+(Pn-30)*.48)*i;const g=u.age*1.1+u.phase,v=kt.smoothstep(m.z,-135,-62),y=u.baseX>=0?1:-1;m.x=Xe(u.baseX+Math.sin(g)*2.1+y*(1-v)*(u.kind?3:7),-21,21),m.y=u.baseY+Math.sin(u.age*.9+u.phase)*.8+(1-v)*(u.kind?3:7),u.obj.rotation.z=.36*Math.cos(g)-y*Math.sin(v*Math.PI)*.52,u.obj.rotation.x=-.19*Math.sin(v*Math.PI),u.obj.rotation.y=Math.PI+Math.cos(g)*.12-y*Math.sin(v*Math.PI)*.2}if(u.role||(u.shot-=i),!u.role&&it>0&&u.shot<0&&m.z>-100&&!(u.kind===2&&(De.charging||De.firing))&&(ec(u),u.shot=u.kind===2?1.7:bi(2.1,3.7)),m.z>-4&&m.z<9&&!u.near){u.near=!0;const g=Math.hypot(m.x-H.position.x,m.y-H.position.y);if(it>0&&qM(gt,u.linked?2:u.kind,m.x-H.position.x,m.y-H.position.y,H.rotation.z,Ee>0)){const v=gt.shield>=75||gt.active;if(gt.ram(u.linked?2:u.kind),To("RAM"),Jn(20,!0),Ys=.045,fn.impact(0,-1,.72),Mt.ram(),Hn(4390875),Bn.shockwave(m,!0,gt.active?16760629:3604463),Sa(u,u.hp,"ram"),u.linked){const y=Ut.find(_=>_.kind===2&&_.hp>0);y&&(y.shot+=1.4,Sa(y,18,"ram"),y.hp>0&&Te("WARDEN STAGGERED"))}if(v)for(const y of Ut)y.hp>0&&y.obj.position.distanceToSquared(m)<196&&Sa(y,3,"ram");continue}else g<2.3?Js(16):g<5.5&&Dl(be)}if(m.z>17){if(u.formation!==void 0){const g=Nr.get(u.formation);g&&(g.escaped=!0)}u.hp=0,u.tag.remove(),kr(u.obj)}}for(let u=Ne.length-1;u>=0;u--){const m=Ne[u];if(dn>=0){No(m.obj),Ne.splice(u,1);continue}!m.scaled&&m.hostile&&(m.v.multiplyScalar(Vn.mode.speed),m.scaled=!0),m.life-=i;const g=XS.copy(m.obj.position);if(m.returned&&m.target&&m.target.hp>0&&m.v.copy(m.target.obj.position).sub(g).normalize().multiplyScalar(138),m.skip&&m.target&&m.target.hp>0){const y=Math.min(1,(4-m.life)/.48),_=m.target.obj.position;m.obj.position.lerpVectors(m.skip,_,y),m.obj.position.y=.18+(y<.5?m.skip.y*(1-y*2):_.y*(2*y-1)**1.35),y>=.5&&!m.near&&(m.near=!0,ln.splash.position.copy(m.obj.position),ln.spray=.35,Mt.skipCrack(),Bn.shockwave(m.obj.position,!1,7011071)),m.v.copy(m.obj.position).sub(g).normalize().multiplyScalar(158),Ri.exhaust(m.obj.position,m.v)}else m.missile&&m.target&&m.target.hp>0&&(m.v.lerp(jS.copy(m.target.obj.position).sub(m.obj.position).normalize().multiplyScalar(m.reflected?115:245),Math.min(1,i*22)),Ri.exhaust(m.obj.position,m.v)),m.obj.position.addScaledVector(m.v,i);cm.set(g,m.obj.position);const v=qS;if(m.hostile){const y=v(H.position);if(Ee>0&&y<2.8){xm(!0),m.hostile=!1,m.reflected=!0,m.near=!0,m.mode="deflect",m.damage=5,m.life=2.5,m.obj.material=Xl;const _=Ut.filter(x=>x.hp>0&&x.obj.position.z<-6).sort((x,w)=>x.obj.position.distanceTo(H.position)-w.obj.position.distanceTo(H.position))[0];m.v.copy(_?_.obj.position.clone().sub(m.obj.position).normalize().multiplyScalar(120):new T(0,0,-120)),m.missile=!!_,m.target=_}else y<1.6?(Js(m.damage,!0,m.obj.position),m.life=0):!m.near&&y<3.4&&g.z<0&&m.obj.position.z>=0&&(m.near=!0,Dl(be),Ln.catchRound(y,Ee>0)&&(Qa.collect(am,Ln.count-1),Mt.catchRound(Ln.count),m.life=0))}else for(const y of Ut)if(y.hp>0&&(!m.skip||m.target===y)&&!m.pierced?.has(y)&&(v(y.obj.position)<(y.naval&&y.kind===2?5:y.kind===2?7:y.kind===1?2.9:2.1)||y.naval&&$S(y,v))){m.returned&&(Ln.hits++,To("RETURN"));const _=!!m.skip;if(m.skip&&((y.naval!=="intake"||tt.open)&&(tt.skips++,Te("SKIP STRIKE   ×2"),Mt.battery()),m.skip=void 0),Sa(y,m.damage,m.mode),_&&(m.damage*=.5),m.pierced){m.pierced.add(y),y===m.target&&(m.target=void 0);continue}m.life=0;break}m.life<=0&&(No(m.obj),Ne.splice(u,1))}Ut=Ut.filter(u=>u.hp>0)}function Ib(i){for(const s of Jf)s.visible=Nt==="play"&&(be||!!Ht&&Pn>65),s.position.z+=i*(Ht?Pn*2.65:110),s.position.z>13&&(s.position.z=-150,s.position.x=bi(-24,24),s.position.y=bi(0,23));Pn=kt.damp(Pn,Ht?Lm(be,gt.active,Ar,Ht.kick,Ht.stall):Ar?16:be?55:30,Ar?10:Ht?4.6:7,i);const t=Nt==="play"?Pn:12,n=Nt==="play"&&Rt&&Rt.chosen===void 0&&Rt.group.position.z>-45&&Xf(H.position.x,H.position.y)===void 0?Math.min(t,16):t;if(mr=n,Ht?Ub(i,n):he?nb(i,n):Ps.advance(i,n),Nt==="play"&&it>0&&dn<0){const s=ti.tick(i,n,H.position.x,H.position.y,be);s&&(Rr=.26,Mt.capture(s),Hn(s===1?4388351:16753461),Te("ROLL TO FORGE"))}if(js.value=(js.value+i*n)%57600,!he&&Nt==="play"&&it>0&&!Rt&&(!Ht||Ht.distance>950*Ei&&Ht.distance<3500*Ei)){ga=Math.max(0,ga-i);const s=H.position.x,r=Math.sign(s);if(Math.abs(s)>16){const o=gt.active?5.4:4.1,a=H.position.y+r*o*Math.sin(H.rotation.z),c=W0(js.value+1,Math.max(0,a),r);(s+r*o-c)*r>=0&&(H.position.x=c-r*(o+.7),ga<=0&&(ga=.9,Js(14,!1),fn.impact(-r,.1,.38),Un(H.position,8)))}}if(Nt==="play"&&(Tb(i,n),!he&&!Rt&&it>0&&dn<0&&!Ht))for(const s of qf){const r=s.strip.position.z+s.z;if(!s.passed&&r>=-2.8&&r<5){s.passed=!0;const o=Math.abs(H.position.x-s.x);be&&o<11&&H.position.y<s.top+7&&Mt.flyby(),o<s.radius&&H.position.y<s.top+.7?Js(22,!1):o<s.radius+2.2&&H.position.y<s.top+2.2&&Dl(be)}}Nt==="menu"&&(zS.update(i,0,0,0,.25,!1,2),ws.rotation.y=-.51+.21*Math.sin(xn*.42),ws.rotation.z=-.15+Math.sin(xn*.8)*.06,ws.position.y=7+Math.sin(xn*1.2)*.6)}function Db(i){if(!Ht||Ht.tagged)return;const t=i%2===0?-1:1,e=++ql,n=i===0?2:i%3===0?3:2+(ui>0?1:0);Nr.set(e,{total:n,killed:0,escaped:!1});for(let s=0;s<n;s++){const r=i>1&&i%3!==1&&s===0,o=i%3===1?t*(8+s*5):(s-(n-1)/2)*8,a=i===0?6:i%4===2?10:i%4===3?4.5:6+s*2;Qn(o,a,-105-s*9,r?1:0,e);const c=Ut[Ut.length-1];c.hp=c.max=r?8+ui*2:3+ui,c.shot=1.45+s*.35,i%3===1&&s===0&&i>2&&(c.role="artillery",c.hp=c.max=7+ui*2,Bf(c.obj,"artillery"))}}function Ub(i,t){const e=Ht;Ps.advance(i,t);const n=e.distance/Ei,s=-112*(1-kt.smoothstep(n,380,920))-92*kt.smoothstep(n,3240,4090);for(const a of Ps.strips)a.position.y=s;const r=n<880;if(Wl.sea(r),kn.visible=r,zr.mesh.visible=!r,ln.visible=!1,r?(kn.step(i,t,H.position,!1,!1),kn.position.y=-3.5,kn.u.ship.value.copy(_s.ship.g.position)):kn.position.y=0,Er.set(n<900?6389133:n<3400?7692651:n<4400?5136509:8623801),ye.fog.density=n>3500?.0048:.0032,e.tagged){e.escapeAge+=i,_s.update(e,xn,i),e.escapeAge>=2.7&&nc(!0);return}if(Ge<=0)return;const o=e.step(i,t,H.position.x,H.position.y);if(o.failed){nc(!1);return}if(o.charge&&(Mt.horn(),Te("CARRIER CHARGING RESERVE THRUST")),o.surge&&(Mt.boost(),Mt.flyby(),Bn.shockwave(_s.ship.g.position,!0,16752708),Te("CARRIER BURNING AWAY")),o.intercept&&(Te("RESERVES EXHAUSTED • INTERCEPT NOW"),Mt.freight(),Hn(16756560),Zs.ignite(_s.ship.g.position,4.8),fn.impact(0,-.7,.42)),o.barrier==="clear"?(e.barrierClears++,Jn(13,!0),e.reward("THREAD THE NEEDLE • THRUST",13),bn(750),Mt.flyby(),Ze.evade(Pe(H.position))):o.barrier==="contact"&&(Ee<=0&&gt.ram(1)?(e.barrierRams++,e.reward("BULKHEAD RAM • SHOCK DRIVE",19),Jn(28,!0),bn(1800),fn.impact(0,1,.8),Mt.ram(),Hn(3735516),Bn.shockwave(H.position,!0,3604463),Un(H.position,32,!0)):(e.barrierHits++,Js(38,!1),e.impact(!0),Qe=Math.max(0,Qe-22),e.reward("COLLISION • MOMENTUM LOST",0),e.tagged&&(e.tagged=!1,o.tagged=!1),fn.impact(0,1,.84),Un(H.position,18),Mt.explosion(!1))),o.tailCue&&(Yp.copy(H.position),Mt.horn(),Te("TAIL GUNS LOCKED • EVADE")),o.tailFire){const a=_s.ship.g.position.clone();a.y-=4,a.z+=21;for(let c=-2;c<=2;c++){const l=a.clone().add(new T(c*4,0,0)),h=tr(mc,dc,l),f=Yp.clone();f.x+=c*3.3;const d=f.sub(l).normalize().multiplyScalar(115);Ne.push({obj:h,v:d,damage:19,hostile:!0,life:4})}Mt.battery()}if(e.gateIndex<Hi.length&&e.gateIndex!==e.guardIndex&&Hi[e.gateIndex]-e.distance<155&&Hi[e.gateIndex]-e.distance>65&&!e.ready){e.guardIndex=e.gateIndex;const a=Ul(e.gateIndex).hot;Qn(a.x,a.y,-(Hi[e.gateIndex]-e.distance)+22,e.gateIndex%3===2?1:0);const c=Ut[Ut.length-1];c.chaseGate=e.gateIndex,c.hp=c.max=c.kind?7+ui:3+ui,c.shot=.85}if(o.wave!==void 0&&Db(o.wave),o.leg!==void 0&&!o.intercept&&(Mt.horn(),Te(Na[e.leg].name)),o.gate&&o.gate!=="miss"){const a=o.gate==="hot";Jn(a?38:23,!0),e.reward(a?"DANGER GATE • SURGE":"CHECKPOINT • THRUST",a?19:11),a&&(gt.gain(12),gt.event("near")),bn(a?1500:500),Hn(a?16759114:5698559),Ze.activate(Pe(H.position)),Bn.shockwave(H.position,!0,a?16759114:5698559),Mt.flyby(),Eo("boost"),fn.impact(0,.45,.24)}else o.gate==="miss"&&(e.reward("GATE MISSED",0),qe(190,.15,"triangle",.045,100));o.sonic&&(Bn.shockwave(H.position,!0,12973311),Mt.boost(),Mt.flyby(),e.reward("SUPERSONIC",e.kick),fn.impact(0,-.4,.45)),o.tagged&&(Da(),bn(5e3),Te("TRACKER ATTACHED"),Mt.freight(),Hn(6553599),Ge=Math.max(1,Ge),e.escapeAge=0),_s.update(e,xn,i)}function ym(){const i=Ht,t=i.closing>=0,e=i.gap>i.maxGap*.72||i.remaining<1700;N("sector").textContent="2.5  /  "+Na[i.leg].name,N("progress").style.width=100*(i.tagged?1:Math.min(.99,i.progress))+"%",N("objective").textContent=i.tagged?"TRACKER ATTACHED":i.ready?"ALIGN WITH BLUE TRACKING RING • HOLD SPEED":Na[i.leg].goal,N("chaseGap").textContent=Math.round(i.gap*Tr).toLocaleString("en-GB"),N("chaseSpeed").textContent=String(Math.round(i.speed*Tr*3.6)),N("chaseTime").textContent=ml(i.time),N("chaseTrend").textContent=i.tagged?"INTERCEPTED":i.ready?"TRACKING BAY OPEN":i.surging?"▲ ESCAPE BURN":i.charging?"▲ CHARGING THRUST":t?"▼ CLOSING":"▲ LOSING GROUND",N("chaseWindow").textContent=i.tagged?"TRACKER ATTACHED":i.intercept?"INTERCEPT WINDOW OPEN":"INTERCEPT AT 75% • "+Math.floor(i.progress*100)+"%",N("chaseHUD").classList.toggle("critical",e),N("chaseHUD").classList.toggle("window-open",i.intercept),N("game").classList.toggle("carrier-surge",i.surging),N("game").classList.toggle("chase-terminal",i.intercept),N("chaseEscapeText").textContent="ESCAPE RANGE "+Math.round(i.remaining*Tr).toLocaleString("en-GB")+" M",N("chaseHUD").classList.toggle("losing",!t&&!i.tagged),N("chaseHUD").classList.toggle("tagging",i.ready),N("chaseRange").style.width=100*Math.min(1,i.gap/i.maxGap)+"%",N("chaseEscape").style.width=100*i.remaining/ol+"%",N("chaseTag").style.width=Math.min(100,i.tag/e0*100)+"%",N("chaseReward").textContent=i.rewardTime>0?i.lastReward:"",N("chaseReward").style.opacity=String(Math.min(1,i.rewardTime*3)),N("game").classList.toggle("mach",i.sonic)}function Nb(){const i=Ht,t=i.gateIndex<Hi.length?Hi[i.gateIndex]-i.distance:99999,e=Ul(i.gateIndex);for(const l of["safe","hot"]){const h=e[l],f=N("chase-"+l),d=Pe(new T(h.x,h.y+h.ry+1,-t));f.hidden=i.tagged||t>210||t<10||!d.visible,f.style.left=d.x+"px",f.style.top=d.y+"px",f.classList.toggle("aligned",Math.abs(H.position.x-h.x)<h.rx&&Math.abs(H.position.y-h.y)<h.ry)}const n=N("carrierMark"),s=Pe(_s.ship.g.position.clone().add(new T(0,10,0)));n.hidden=!s.visible||i.tagged||i.ready,n.style.left=s.x+"px",n.style.top=s.y+"px",n.textContent=i.tailWarning?"⚠ TAIL GUNS":i.surging?"▲ RESERVE BURN":i.charging?"◇ CHARGING":i.intercept?"◇ INTERCEPT":"◇ CARRIER",n.classList.toggle("urgent",i.surging||i.charging||i.tailWarning);const r=(pl[i.barrierIndex]??99999)-i.distance,o=df(i.barrierIndex,i.time,i.difficulty),a=N("chaseHazard"),c=Pe(new T(o.x,16,-r));a.hidden=i.tagged||r>205||r<10||!c.visible,a.style.left=c.x+"px",a.style.top=c.y+"px",a.textContent=gt.canRam(1)&&Ee<=0?"CLEAR SLOT / RAM READY":"CLEAR SLOT • DODGE",a.classList.toggle("armed",gt.canRam(1)&&Ee<=0)}function Fb(i){const t=Ht;!i&&Ge<=0&&(t.destroyed=!0),Dn("end"),Mt.result(i),N("nextChase").hidden=N("nextTide").hidden=!0;let e=!1,n=0;try{n=Number(localStorage.getItem(gd(ui))||0),i&&(!n||t.time<n)&&(n=t.time,localStorage.setItem(gd(ui),String(n)),e=!0)}catch{}if(N("resultTitle").textContent=i?"CARRIER INTERCEPTED":Ge<=0?"FIGHTER LOST":"CARRIER ESCAPED",N("resultTag").textContent="BREAKNECK / "+Vn.mode.name.toUpperCase()+" / "+(e?"NEW RECORD":"INTERCEPT TRIAL"),N("rank").textContent=t.grade(i),N("finalScore").textContent=String(Ti),N("finalKills").textContent=String(gc),N("finalCombo").textContent="×"+Fo,N("finalLoops").textContent=String(vc),N("outcome").textContent=ml(t.time)+"  •  "+t.gates+" GATES  •  "+t.hot+" DANGER ROUTES  •  "+t.barrierRams+" RAMS",N("badges").textContent=n?"PERSONAL BEST  "+ml(n)+"  /  "+Math.round(t.peak*Tr*3.6)+" KM/H PEAK":"GAP "+Math.round(t.gap*Tr)+" M",i)try{localStorage.setItem("iron-breakneck-intercept","yes")}catch{}}function Ob(i){Qa.update(i,Ln.count,xn);const t=Nt==="play"&&gt.active;Yl.step(i,t,ms>0),t!==ef&&Nt==="play"&&(ef=Mt.overdrive=t,Mt.surge(t),t&&(Te("OVERDRIVE"),Hn(16768630),zn=Math.min(zn,.5),Vi=0)),kS.update(gt,be,i,Ee>0||it===0);const e=t?1:Xe((Pn-(Ht?30:16))/(Ht?57:39),0,1);if(Yf.update(i,H.rotation.x,H.rotation.y,Math.sin(H.rotation.z),e,Ar||Pn>34&&!be,t?Math.max(2,Re):Re,ms>0),fr.update(i,e,t),Ca.value+=i,sm.update(i,Ca.value),Nt==="play"&&Ys<=0){const d=i*(yi>0?.45:1);Kf.update(d,mr,js.value,BS),Zs.update(d,mr)}Ri.update(i,mr,H,Ge,ms),!he&&!Ht&&Nt==="play"&&rm.update(i,mr,js.value,Ca.value,fr.load,Ee>0),Rr=Math.max(0,Rr-i),HS.update(i,be,ti.stored,ti.loaded,Re,Rr,ti.wakes),ms=Math.max(0,ms-i);for(const d of om)d.visible=ms>0&&Nt==="play",d.material.color.setHex(t?16762707:8908543),d.scale.set(3.9*ms/.055,1.72*ms/.055,1);Bn.update(i),Zf.update(Ne,t),Al.update(i),SS(H,Math.sin(H.rotation.z),H.rotation.x,i),vo.lerp(Er,Math.min(1,i*1.2)),ye.background.copy(vo),ye.fog.color.copy(he?JS:vo),Nt==="play"?Tl.update(H,i,mr,be,H.rotation.z,Ee>0):Tl.reset();for(const d of WS){const p=be?1.23:.78;d.scale.set(p,p,1),d.material.opacity=be?.5:.23}for(const d of Rl){if(d.life<=0)continue;d.life-=i;const p=Math.max(0,d.life/d.max);d.obj.material.opacity=p*p*.7,d.obj.scale.setScalar(d.size*(1+(1-p)*.6)),d.life<=0&&(d.obj.visible=!1)}xs.position.copy(H.position),xs.position.z+=1.3,xs.visible=Nt==="play"&&hi.progress>0,xs.rotation.z+=i*1.7,xs.scale.setScalar(1+.08*Math.sin(xn*7)),xs.material.opacity=hi.armed?.8+.18*Math.sin(xn*7):hi.progress*.25,vr=Math.max(0,vr-i),Ss.position.copy(H.position),Ss.visible=Nt==="play"&&vr>0,Ss.scale.setScalar(.6+(1-vr/.62)*3.2),Ss.material.opacity=vr/.62*.8,Ms>0&&(Ms-=i,Ms<=0&&(N("callout").style.opacity="0"));const n=!he&&it===1&&Nt==="play"?kt.smoothstep(Xt,0,2)*(1-kt.smoothstep(ve.time,46,49)):0,s=Xe((1.25-nn.aspect)/.65,0,1),r=Nt==="menu"?new T(0,9,18):new T(kt.lerp(H.position.x*(.55+.33*s),Xe(H.position.x*1.11,-19,19),n),6.65+H.position.y*.76+s*2+n*.88,18.6+s*12.4+n*1.4);if(fn.follow(nn,r,i),ci=Math.max(0,ci-i*2.6),ci>0&&(nn.position.x+=bi(-ci,ci),nn.position.y+=bi(-ci,ci)),nn.lookAt(Nt==="menu"?new T(0,8,-40):new T(H.position.x*kt.lerp(.22+.46*s,.59+.17*s,n),8.95-2.25*n+H.position.y*.37-Math.max(0,5-H.position.y)*(he?.52:1.68),-43)),fn.update(nn,Nt==="play"?H.rotation.z:0,Ee>0,i),Nt==="play"){const d=.043*fr.load+.019*Math.abs(Math.sin(H.rotation.z));nn.position.y+=d*(Math.sin(xn*101)+.37*Math.sin(xn*57)),nn.position.x+=d*.63*Math.sin(xn*86)}nn.fov=kt.lerp(nn.fov,Nt==="play"?Ht?Xe(60+(Pn-40)*.43,56,86):(t?70:61)+(Pn-30)*(t?.36:.52):61,i*6),nn.updateProjectionMatrix(),nn.updateMatrixWorld(),zr.update(nn,vo),Ht&&Nt==="play"&&Nb(),Nt==="play"&&fr.project(nn),Wl.setHeat(fr.jets,Nt==="play"?fr.load:0);const o=Pe(Za),a=Pe(H.position.clone().add(new T(0,0,-75))),c=Pe(H.position.clone().add(new T(12,0,-75))),l=Pe(H.position.clone().add(new T(0,8,-75))),h=N("aimEnvelope");h.style.left=a.x+"px",h.style.top=a.y+"px",h.style.width=Math.max(20,Math.abs(c.x-a.x)*2)+"px",h.style.height=Math.max(20,Math.abs(l.y-a.y)*2)+"px",h.classList.toggle("at-limit",lf),N("reticle").style.left=o.x+"px",N("reticle").style.top=o.y+"px",N("reticle").classList.toggle("locked",!!xe),N("reticle").classList.toggle("limited",lf);const f=he&&tt.ready&&!!xe?.naval&&xe.naval!=="mast"&&(xe.naval!=="intake"||tt.open);N("reticle").classList.toggle("skipping",f),N("lockText").textContent=xe&&xe.hp>0?(f?"SKIP ×2":xe.naval?xe.naval.toUpperCase():xe.kind===2?"WARDEN":xe.obj===wi.jet?"ROOK":xe.battery!==void 0?"GUN":xe.obj===fe.heart?"CORE":xe.linked?"RELAY":"LOCK")+"  "+Math.ceil(xe.hp)+" HP":"";for(const d of Ut){const p=Pe(d.obj.position);d.tag.style.display=p.visible?"block":"none",d.tag.style.left=p.x+"px",d.tag.style.top=p.y+"px",d.tag.classList.toggle("selected",d===xe),!(d.elite||d.naval||d.battery!==void 0||d.obj===fe.heart||d.obj===wi.jet)&&(d.tag.classList.toggle("ram-ready",it>0&&Ee<=0&&d.kind<2&&gt.canRam(d.linked?2:d.kind)&&d.obj.position.z>-55),d.tag.classList.toggle("ram-risk",it>0&&Ee<=0&&d.kind<2&&!gt.canRam(d.linked?2:d.kind)&&d.obj.position.z>-55))}if(Nt==="play"){N("touch").classList.toggle("cannon-off",it===0&&je!=="cannon"),N("touch").classList.toggle("rolling",Ee>0),pb(i),_m(),Ze.draw(i,{training:it===0,core:gt,rollCooldown:zn,missileCd:Vi,boost:Qe,charge:hi.progress,missiles:Re,capacity:ss,health:Ge,boosting:be,rolling:Ee>0,armed:hi.armed,rollReady:zn===0,plane:Pe(H.position),aim:o,clock:xn,touch:matchMedia("(pointer:coarse)").matches});const d=Ln.count?cd():void 0,p=mm?"LB / RB":uc?"TAP ROLL":"Q / E",u=Ln.count>0&&!!d&&zn===0&&!d.practice;N("touch").classList.toggle("return-ready",u),it>0&&dn<0&&(!Rt||Rt.chosen!==void 0)&&Qa.draw(Ln,Ne,d?.obj.position,zn===0,nn,xn,p,it===1,Ms>0||!Fe.hidden||Ut.some(m=>m.practice&&m.hp>0))}}od(!1);N("start").onclick=()=>fi();N("retry").onclick=()=>fi(!1,he,!!Ht);N("tide").onclick=N("nextTide").onclick=()=>fi(!1,!0);N("breakneck").onclick=N("nextChase").onclick=()=>fi(!1,!1,!0);N("trainingReplay").onclick=()=>fi(!0);N("hangar").onclick=()=>{ad(),Dn("menu")};N("abort").onclick=()=>{ad(),Dn("menu")};N("pause").onclick=()=>{Nt==="play"?Dn("paused"):Nt==="paused"&&Dn("play")};N("resume").onclick=()=>Dn("play");const Ua=N("mute");function Mm(){const i=xa?"SOUND OFF":Mt.blocked?"TAP FOR SOUND":"SOUND ON";Ua.textContent!==i&&(Ua.textContent=i,Ua.setAttribute("aria-label",i))}Ua.onclick=()=>{xa=!xa&&!Mt.blocked,Mt.setMuted(xa),xa||um(),Mm()};for(const i of["pointerdown","pointerup","keydown"])window.addEventListener(i,t=>{t.isTrusted&&t.target!==Ua&&Mt.resumeIfSuspended()},!0);window.addEventListener("keydown",i=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),on.add(i.code),!i.repeat&&(i.code==="Escape"&&(Nt==="play"?Dn("paused"):Nt==="paused"&&Dn("play")),Nt==="menu"&&i.code==="KeyV"&&$a((ui+1)%3),i.code==="Digit2"&&Nt==="menu"&&fi(!1,!0),i.code==="Digit3"&&Nt==="menu"&&fi(!1,!1,!0),i.code==="Enter")){if(i.target instanceof HTMLButtonElement)return;i.preventDefault(),Nt==="menu"?fi():Nt==="end"?fi(!1,he,!!Ht):Nt==="paused"&&Dn("play")}});window.addEventListener("keyup",i=>on.delete(i.code));window.addEventListener("blur",()=>{on.clear(),zo=ko=0,Nt==="play"&&Dn("paused")});const Cr=N("joystick");let Vo=null;function Sm(i){const t=Cr.getBoundingClientRect();zo=Xe((i.clientX-t.left-t.width/2)/(t.width*.38),-1,1),ko=Xe(-(i.clientY-t.top-t.height/2)/(t.height*.38),-1,1),N("stick").style.transform="translate("+zo*32+"px,"+-ko*32+"px)"}Cr.onpointerdown=i=>{Vo===null&&(Ts="forward",Vo=i.pointerId,Cr.setPointerCapture(i.pointerId),Sm(i))};Cr.onpointermove=i=>{Vo===i.pointerId&&Sm(i)};Cr.onlostpointercapture=Cr.onpointerup=Cr.onpointercancel=i=>{i.pointerId===Vo&&(Vo=null,zo=ko=0,N("stick").style.transform="")};const Zl=N("game");Zl.addEventListener("pointermove",i=>{Nt==="play"&&i.pointerType==="mouse"&&(sd=i.clientX,rd=i.clientY,Ts="mouse")});Zl.addEventListener("pointerdown",i=>{Nt!=="play"||i.pointerType!=="mouse"||i.target instanceof Element&&i.target.closest("button")||(sd=i.clientX,rd=i.clientY,Ts="mouse",i.button===0&&(Yo=!0),i.button===2&&(Ko=!0))});window.addEventListener("pointerup",i=>{i.pointerType==="mouse"&&(i.button===0&&(Yo=!1),i.button===2&&(Ko=!1))});Zl.addEventListener("pointercancel",i=>{i.pointerType==="mouse"&&(Yo=Ko=!1)});Zl.addEventListener("contextmenu",i=>{Nt==="play"&&i.preventDefault()});document.addEventListener("visibilitychange",()=>{document.hidden&&Nt==="play"&&Dn("paused")});window.addEventListener("resize",()=>{nn.aspect=innerWidth/innerHeight,nn.updateProjectionMatrix(),mi.setSize(innerWidth,innerHeight),Ze.resize()});nn.position.set(0,10,18);Dn("menu");let Qp=performance.now(),qh=0,rl=0,Yh=0,uo=jf;function bm(i){const t=(i-Qp)/1e3,e=Math.min(.035,t);if(Qp=i,xn+=e,t<1&&Nt==="play"&&(rl+=t,Yh++,rl>2.5)){const r=Yh/rl,o=r<50?Math.max(uc?.69:.8,uo-.15):r>59.5?Math.min(jf,uo+.05):uo;Math.abs(o-uo)>.025&&(uo=o,mi.setPixelRatio(uo)),rl=Yh=0}Mm();const n=Pb(),s=Ys>0;if(Ys=Math.max(0,Ys-e),Nt==="play"&&!s&&(yi=Math.max(0,yi-e),Lb(e*(yi>0?.45:1),n)),(Nt==="play"||Nt==="menu")&&(s||Ib(e*(yi>0?.45:1)),Ob(e)),dn>=0&&Ne.length){for(const r of Ne)No(r.obj);Ne.length=0,Zf.update(Ne,gt.active)}Nt==="play"&&Ge<=0&&(dn>=0||tt.escape?Ge=1:(Un(H.position,50,!0),nc(!1))),Nt==="play"&&(qh+=e,qh>.065&&(qh=0,Kl())),Mt.update(e,Nt==="play",be,Math.abs(Math.sin(H.rotation.z)),Ge,yi>0||s,Pn,fr.load*Xe((5-H.position.y)/3.6,0,1)),Wl.draw(ye),requestAnimationFrame(bm)}requestAnimationFrame(bm);
