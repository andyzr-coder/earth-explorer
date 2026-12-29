/*!
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Copyright (c) 2024, Mapbox
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of pbf nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Copyright (c) 2024, Mapbox

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Copyright (c) 2024, Mapbox

All rights reserved.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

    * Redistributions of source code must retain the above copyright notice,
      this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright notice,
      this list of conditions and the following disclaimer in the documentation
      and/or other materials provided with the distribution.
    * Neither the name of Mapbox nor the names of its contributors
      may be used to endorse or promote products derived from this software
      without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

*/
(()=>{var Pf=0,vc=1,If=2;var vh=1,Lf=2,Un=3,hi=0,Ge=1,Nn=2,li=0,rr=1,_c=2,Mc=3,bc=4,Df=5,Ti=100,Uf=101,kf=102,Nf=103,Ff=104,Of=200,zf=201,Bf=202,Vf=203,ga=204,xa=205,Hf=206,Gf=207,Wf=208,Xf=209,qf=210,Yf=211,Zf=212,Jf=213,$f=214,ya=0,va=1,_a=2,lr=3,Ma=4,ba=5,Sa=6,wa=7,_h=0,Kf=1,jf=2,ci=0,Qf=1,td=2,ed=3,nd=4,id=5,rd=6,sd=7;var Mh=300,cr=301,hr=302,Ta=303,Ea=304,lo=306,mn=1e3,Ci=1001,Aa=1002,Ze=1003,od=1004;var vs=1005;var Ce=1006,Bo=1007;var Fn=1008,bh=1008,De=1009,Sh=1010,wh=1011,Wr=1012,Rl=1013,Ri=1014,On=1015,Zr=1016,Pl=1017,Il=1018,ur=1020,Th=35902,Eh=1021,Ah=1022,pn=1023,Ch=1024,Rh=1025,sr=1026,fr=1027,co=1028,Ll=1029,Ui=1030,Dl=1031;var Ul=1033,Vs=33776,Hs=33777,Gs=33778,Ws=33779,Ca=35840,Ra=35841,Pa=35842,Ia=35843,La=36196,Da=37492,Ua=37496,ka=37808,Na=37809,Fa=37810,Oa=37811,za=37812,Ba=37813,Va=37814,Ha=37815,Ga=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,Za=37821,Xs=36492,Ja=36494,$a=36495,Ph=36283,Ka=36284,ja=36285,Qa=36286;var qs=2300,tl=2301,Vo=2302,Sc=2400,wc=2401,Tc=2402;var ad=3200,ld=3201;var cd=0,hd=1,ai="",en="srgb",xr="srgb-linear",ho="linear",le="srgb";var Hi=7680;var Ec=519,ud=512,fd=513,dd=514,Ih=515,pd=516,md=517,gd=518,xd=519,Ac=35044;var Cc="300 es",zn=2e3,Ys=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,el=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function He(n,t,e){return Math.max(t,Math.min(e,n))}function yd(n,t){return(n%t+t)%t}function Go(n,t,e){return(1-e)*n+e*t}function Nr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ee=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let p=this.elements;return p[0]=t,p[1]=r,p[2]=a,p[3]=e,p[4]=s,p[5]=l,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],p=i[4],u=i[7],h=i[2],m=i[5],g=i[8],x=r[0],f=r[3],d=r[6],S=r[1],y=r[4],M=r[7],C=r[2],A=r[5],T=r[8];return s[0]=o*x+a*S+l*C,s[3]=o*f+a*y+l*A,s[6]=o*d+a*M+l*T,s[1]=c*x+p*S+u*C,s[4]=c*f+p*y+u*A,s[7]=c*d+p*M+u*T,s[2]=h*x+m*S+g*C,s[5]=h*f+m*y+g*A,s[8]=h*d+m*M+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*s*p+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],u=p*o-a*c,h=a*l-p*s,m=c*s-o*l,g=e*u+i*h+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*c-p*i)*x,t[2]=(a*i-r*o)*x,t[3]=h*x,t[4]=(p*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Ht;function Lh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=Zs("canvas");return n.style.display="block",n}var Rc={};function Vr(n){n in Rc||(Rc[n]=!0,console.warn(n))}function _d(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Md(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=Bn(n.r),n.g=Bn(n.g),n.b=Bn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=or(n.r),n.g=or(n.g),n.b=or(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ai?ho:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pc=[.64,.33,.3,.6,.15,.06],Ic=[.2126,.7152,.0722],Lc=[.3127,.329],Dc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[xr]:{primaries:Pc,whitePoint:Lc,transfer:ho,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:Ic,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Pc,whitePoint:Lc,transfer:le,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:Ic,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Gi,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=Zs("canvas")),Gi.width=t.width,Gi.height=t.height;let i=Gi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Bn(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sd=0,Js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xo(r[o].image)):s.push(Xo(r[o]))}else s=Xo(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wd=0,Ee=class n extends ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ci,r=Ci,s=Ce,o=Fn,a=pn,l=De,c=n.DEFAULT_ANISOTROPY,p=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Jr(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=Mh;Ee.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],p=l[4],u=l[8],h=l[1],m=l[5],g=l[9],x=l[2],f=l[6],d=l[10];if(Math.abs(p-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(p+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(m+1)/2,C=(d+1)/2,A=(p+h)/4,T=(u+x)/4,v=(g+f)/4;return y>M&&y>C?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=T/i):M>C?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=v/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=T/s,r=v/s),this.set(i,r,s,e),this}let S=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(h-p)*(h-p));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(u-x)/S,this.z=(h-p)/S,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ee(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Js(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$s=class extends Ee{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends Ee{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],p=i[r+2],u=i[r+3],h=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=p,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==h||c!==m||p!==g){let f=1-a,d=l*h+c*m+p*g+u*x,S=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let C=Math.sqrt(y),A=Math.atan2(C,d*S);f=Math.sin(f*A)/C,a=Math.sin(a*A)/C}let M=a*S;if(l=l*f+h*M,c=c*f+m*M,p=p*f+g*M,u=u*f+x*M,f===1-a){let C=1/Math.sqrt(l*l+c*c+p*p+u*u);l*=C,c*=C,p*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],p=i[r+3],u=s[o],h=s[o+1],m=s[o+2],g=s[o+3];return t[e]=a*g+p*u+l*m-c*h,t[e+1]=l*g+p*h+c*u-a*m,t[e+2]=c*g+p*m+a*h-l*u,t[e+3]=p*g-a*u-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),p=a(r/2),u=a(s/2),h=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*p*u+c*m*g,this._y=c*m*u-h*p*g,this._z=c*p*g+h*m*u,this._w=c*p*u-h*m*g;break;case"YXZ":this._x=h*p*u+c*m*g,this._y=c*m*u-h*p*g,this._z=c*p*g-h*m*u,this._w=c*p*u+h*m*g;break;case"ZXY":this._x=h*p*u-c*m*g,this._y=c*m*u+h*p*g,this._z=c*p*g+h*m*u,this._w=c*p*u-h*m*g;break;case"ZYX":this._x=h*p*u-c*m*g,this._y=c*m*u+h*p*g,this._z=c*p*g-h*m*u,this._w=c*p*u+h*m*g;break;case"YZX":this._x=h*p*u+c*m*g,this._y=c*m*u+h*p*g,this._z=c*p*g-h*m*u,this._w=c*p*u-h*m*g;break;case"XZY":this._x=h*p*u-c*m*g,this._y=c*m*u-h*p*g,this._z=c*p*g+h*m*u,this._w=c*p*u+h*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],u=e[10],h=i+a+u;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(p-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(p-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+p)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+r*c-s*l,this._y=r*p+o*l+s*a-i*c,this._z=s*p+o*c+i*l-r*a,this._w=o*p-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),p=Math.atan2(c,a),u=Math.sin((1-e)*p)/c,h=Math.sin(e*p)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),p=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*p,this.y=i+l*p+a*c-s*u,this.z=r+l*u+s*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new et,kc=new fi,Pi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_s.copy(i.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Ms.subVectors(this.max,Fr),Wi.subVectors(t.a,Fr),Xi.subVectors(t.b,Fr),qi.subVectors(t.c,Fr),ei.subVectors(Xi,Wi),ni.subVectors(qi,Xi),yi.subVectors(Wi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-yi.z,yi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,yi.z,0,-yi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-yi.y,yi.x,0];return!Yo(e,Wi,Xi,qi,Ms)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,Wi,Xi,qi,Ms))?!1:(bs.crossVectors(ei,ni),e=[bs.x,bs.y,bs.z],Yo(e,Wi,Xi,qi,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new et,new et,new et,new et,new et,new et,new et,new et],un=new et,_s=new Pi,Wi=new et,Xi=new et,qi=new et,ei=new et,ni=new et,yi=new et,Fr=new et,Ms=new et,bs=new et,vi=new et;function Yo(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vi.fromArray(n,s);let a=r.x*Math.abs(vi.x)+r.y*Math.abs(vi.y)+r.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),p=i.dot(vi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var Td=new Pi,Or=new et,Zo=new et,Xr=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Td.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Or,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Zo)),this.expandByPoint(Or.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new et,Jo=new et,Ss=new et,ii=new et,$o=new et,ws=new et,Ko=new et,sl=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Jo.copy(t).add(e).multiplyScalar(.5),Ss.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Jo);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ss),a=ii.dot(this.direction),l=-ii.dot(Ss),c=ii.lengthSq(),p=Math.abs(1-o*o),u,h,m,g;if(p>0)if(u=o*l-a,h=o*a-l,g=s*p,u>=0)if(h>=-g)if(h<=g){let x=1/p;u*=x,h*=x,m=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),m=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),m=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),m=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jo).addScaledVector(Ss,h),m}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let i=Pn.dot(this.direction),r=Pn.dot(Pn)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,p=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),p>=0?(s=(t.min.y-h.y)*p,o=(t.max.y-h.y)*p):(s=(t.max.y-h.y)*p,o=(t.min.y-h.y)*p),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,i,r,s){$o.subVectors(e,t),ws.subVectors(i,t),Ko.crossVectors($o,ws);let o=this.direction.dot(Ko),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);let l=a*this.direction.dot(ws.crossVectors(ii,ws));if(l<0)return null;let c=a*this.direction.dot($o.cross(ii));if(c<0||l+c>o)return null;let p=-a*ii.dot(Ko);return p<0?null:this.at(p/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,r,s,o,a,l,c,p,u,h,m,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,p,u,h,m,g,x,f)}set(t,e,i,r,s,o,a,l,c,p,u,h,m,g,x,f){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=p,d[10]=u,d[14]=h,d[3]=m,d[7]=g,d[11]=x,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Yi.setFromMatrixColumn(t,0).length(),s=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),p=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*p,m=o*u,g=a*p,x=a*u;e[0]=l*p,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*p,m=l*u,g=c*p,x=c*u;e[0]=h+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*p,e[9]=-a,e[2]=m*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*p,m=l*u,g=c*p,x=c*u;e[0]=h-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*p,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*p,m=o*u,g=a*p,x=a*u;e[0]=l*p,e[4]=g*c-m,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*p,e[4]=x-h*u,e[8]=g*u+m,e[1]=u,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=m*u+g,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*p,e[4]=-u,e[8]=c*p,e[1]=h*u+x,e[5]=o*p,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*p,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Ad)}lookAt(t,e,i){let r=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),ri.crossVectors(i,qe),ri.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),ri.crossVectors(i,qe)),ri.normalize(),Ts.crossVectors(qe,ri),r[0]=ri.x,r[4]=Ts.x,r[8]=qe.x,r[1]=ri.y,r[5]=Ts.y,r[9]=qe.y,r[2]=ri.z,r[6]=Ts.z,r[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],p=i[1],u=i[5],h=i[9],m=i[13],g=i[2],x=i[6],f=i[10],d=i[14],S=i[3],y=i[7],M=i[11],C=i[15],A=r[0],T=r[4],v=r[8],_=r[12],w=r[1],E=r[5],I=r[9],L=r[13],N=r[2],W=r[6],B=r[10],X=r[14],H=r[3],V=r[7],Y=r[11],tt=r[15];return s[0]=o*A+a*w+l*N+c*H,s[4]=o*T+a*E+l*W+c*V,s[8]=o*v+a*I+l*B+c*Y,s[12]=o*_+a*L+l*X+c*tt,s[1]=p*A+u*w+h*N+m*H,s[5]=p*T+u*E+h*W+m*V,s[9]=p*v+u*I+h*B+m*Y,s[13]=p*_+u*L+h*X+m*tt,s[2]=g*A+x*w+f*N+d*H,s[6]=g*T+x*E+f*W+d*V,s[10]=g*v+x*I+f*B+d*Y,s[14]=g*_+x*L+f*X+d*tt,s[3]=S*A+y*w+M*N+C*H,s[7]=S*T+y*E+M*W+C*V,s[11]=S*v+y*I+M*B+C*Y,s[15]=S*_+y*L+M*X+C*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],u=t[6],h=t[10],m=t[14],g=t[3],x=t[7],f=t[11],d=t[15];return g*(+s*l*u-r*c*u-s*a*h+i*c*h+r*a*m-i*l*m)+x*(+e*l*m-e*c*h+s*o*h-r*o*m+r*c*p-s*l*p)+f*(+e*c*u-e*a*m-s*o*u+i*o*m+s*a*p-i*c*p)+d*(-r*a*p-e*l*u+e*a*h+r*o*u-i*o*h+i*l*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],u=t[9],h=t[10],m=t[11],g=t[12],x=t[13],f=t[14],d=t[15],S=u*f*c-x*h*c+x*l*m-a*f*m-u*l*d+a*h*d,y=g*h*c-p*f*c-g*l*m+o*f*m+p*l*d-o*h*d,M=p*x*c-g*u*c+g*a*m-o*x*m-p*a*d+o*u*d,C=g*u*l-p*x*l-g*a*h+o*x*h+p*a*f-o*u*f,A=e*S+i*y+r*M+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=S*T,t[1]=(x*h*s-u*f*s-x*r*m+i*f*m+u*r*d-i*h*d)*T,t[2]=(a*f*s-x*l*s+x*r*c-i*f*c-a*r*d+i*l*d)*T,t[3]=(u*l*s-a*h*s-u*r*c+i*h*c+a*r*m-i*l*m)*T,t[4]=y*T,t[5]=(p*f*s-g*h*s+g*r*m-e*f*m-p*r*d+e*h*d)*T,t[6]=(g*l*s-o*f*s-g*r*c+e*f*c+o*r*d-e*l*d)*T,t[7]=(o*h*s-p*l*s+p*r*c-e*h*c-o*r*m+e*l*m)*T,t[8]=M*T,t[9]=(g*u*s-p*x*s-g*i*m+e*x*m+p*i*d-e*u*d)*T,t[10]=(o*x*s-g*a*s+g*i*c-e*x*c-o*i*d+e*a*d)*T,t[11]=(p*a*s-o*u*s-p*i*c+e*u*c+o*i*m-e*a*m)*T,t[12]=C*T,t[13]=(p*x*r-g*u*r+g*i*h-e*x*h-p*i*f+e*u*f)*T,t[14]=(g*a*r-o*x*r-g*i*l+e*x*l+o*i*f-e*a*f)*T,t[15]=(o*u*r-p*a*r+p*i*l-e*u*l-o*i*h+e*a*h)*T,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,p=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,p*a+i,p*l-r*o,0,c*l-r*a,p*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,p=o+o,u=a+a,h=s*c,m=s*p,g=s*u,x=o*p,f=o*u,d=a*u,S=l*c,y=l*p,M=l*u,C=i.x,A=i.y,T=i.z;return r[0]=(1-(x+d))*C,r[1]=(m+M)*C,r[2]=(g-y)*C,r[3]=0,r[4]=(m-M)*A,r[5]=(1-(h+d))*A,r[6]=(f+S)*A,r[7]=0,r[8]=(g+y)*T,r[9]=(f-S)*T,r[10]=(1-(h+x))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Yi.set(r[0],r[1],r[2]).length(),o=Yi.set(r[4],r[5],r[6]).length(),a=Yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],fn.copy(this);let c=1/s,p=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=p,fn.elements[5]*=p,fn.elements[6]*=p,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=zn){let l=this.elements,c=2*s/(e-t),p=2*s/(i-r),u=(e+t)/(e-t),h=(i+r)/(i-r),m,g;if(a===zn)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ys)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=zn){let l=this.elements,c=1/(e-t),p=1/(i-r),u=1/(o-s),h=(e+t)*c,m=(i+r)*p,g,x;if(a===zn)g=(o+s)*u,x=-2*u;else if(a===Ys)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*p,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yi=new et,fn=new Me,Ed=new et(0,0,0),Ad=new et(1,1,1),ri=new et,Ts=new et,qe=new et,Nc=new Me,Fc=new fi,Gn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],p=r[9],u=r[2],h=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cd=0,Oc=new et,Zi=new fi,In=new Me,Es=new et,zr=new et,Rd=new et,Pd=new fi,zc=new et(1,0,0),Bc=new et(0,1,0),Vc=new et(0,0,1),Hc={type:"added"},Id={type:"removed"},Ji={type:"childadded",child:null},jo={type:"childremoved",child:null},gn=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Gn,i=new fi,r=new et(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ht}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Es.copy(t):Es.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(zr,Es,this.up):In.lookAt(Es,zr,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Zi.setFromRotationMatrix(In),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),u=o(t.shapes),h=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};gn.DEFAULT_UP=new et(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new et,Ln=new et,Qo=new et,Dn=new et,$i=new et,Ki=new et,Gc=new et,ta=new et,ea=new et,na=new et,ia=new Qt,ra=new Qt,sa=new Qt,Ei=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),dn.subVectors(t,e),r.cross(dn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){dn.subVectors(r,e),Ln.subVectors(i,e),Qo.subVectors(t,e);let o=dn.dot(dn),a=dn.dot(Ln),l=dn.dot(Qo),c=Ln.dot(Ln),p=Ln.dot(Qo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,m=(c*l-a*p)*h,g=(o*p-a*l)*h;return s.set(1-m-g,g,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return ia.setScalar(0),ra.setScalar(0),sa.setScalar(0),ia.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,i),sa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ia,s.x),o.addScaledVector(ra,s.y),o.addScaledVector(sa,s.z),o}static isFrontFacing(t,e,i,r){return dn.subVectors(i,e),Ln.subVectors(t,e),dn.cross(Ln).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),dn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;$i.subVectors(r,i),Ki.subVectors(s,i),ta.subVectors(t,i);let l=$i.dot(ta),c=Ki.dot(ta);if(l<=0&&c<=0)return e.copy(i);ea.subVectors(t,r);let p=$i.dot(ea),u=Ki.dot(ea);if(p>=0&&u<=p)return e.copy(r);let h=l*u-p*c;if(h<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector($i,o);na.subVectors(t,s);let m=$i.dot(na),g=Ki.dot(na);if(g>=0&&m<=g)return e.copy(s);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ki,a);let f=p*g-m*u;if(f<=0&&u-p>=0&&m-g>=0)return Gc.subVectors(s,r),a=(u-p)/(u-p+(m-g)),e.copy(r).addScaledVector(Gc,a);let d=1/(f+x+h);return o=x*d,a=h*d,e.copy(i).addScaledVector($i,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},As={h:0,s:0,l:0};function oa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=jt.workingColorSpace){if(t=yd(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=oa(o,s,t+1/3),this.g=oa(o,s,t),this.b=oa(o,s,t-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(t,e=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Dh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return jt.fromWorkingColorSpace(Le.copy(this),t),Math.round(He(Le.r*255,0,255))*65536+Math.round(He(Le.g*255,0,255))*256+Math.round(He(Le.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Le.copy(this),e);let i=Le.r,r=Le.g,s=Le.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=p<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=en){jt.fromWorkingColorSpace(Le.copy(this),t);let e=Le.r,i=Le.g,r=Le.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(As);let i=Go(si.h,As.h,e),r=Go(si.s,As.s,e),s=Go(si.l,As.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new se;se.NAMES=Dh;var Ld=0,dr=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Jr(),this.name="",this.blending=rr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=xa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ga&&(i.blendSrc=this.blendSrc),this.blendDst!==xa&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},js=class extends dr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new et,Cs=new ee,nn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ac,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}};var Qs=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var to=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vn=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dd=0,tn=new Me,aa=new gn,ji=new et,Ye=new Pi,Br=new Pi,we=new et,Ii=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?to:Qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ht().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(i,3))}else{for(let i=0,r=e.count;i<r;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Ye.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ye.min,Br.min),Ye.expandByPoint(we),we.addVectors(Ye.max,Br.max),Ye.expandByPoint(we)):(Ye.expandByPoint(Br.min),Ye.expandByPoint(Br.max))}Ye.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)we.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(we));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)we.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(t,c),we.add(ji)),r=Math.max(r,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<i.count;v++)a[v]=new et,l[v]=new et;let c=new et,p=new et,u=new et,h=new ee,m=new ee,g=new ee,x=new et,f=new et;function d(v,_,w){c.fromBufferAttribute(i,v),p.fromBufferAttribute(i,_),u.fromBufferAttribute(i,w),h.fromBufferAttribute(s,v),m.fromBufferAttribute(s,_),g.fromBufferAttribute(s,w),p.sub(c),u.sub(c),m.sub(h),g.sub(h);let E=1/(m.x*g.y-g.x*m.y);isFinite(E)&&(x.copy(p).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(E),f.copy(u).multiplyScalar(m.x).addScaledVector(p,-g.x).multiplyScalar(E),a[v].add(x),a[_].add(x),a[w].add(x),l[v].add(f),l[_].add(f),l[w].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let v=0,_=S.length;v<_;++v){let w=S[v],E=w.start,I=w.count;for(let L=E,N=E+I;L<N;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new et,M=new et,C=new et,A=new et;function T(v){C.fromBufferAttribute(r,v),A.copy(C);let _=a[v];y.copy(_),y.sub(C.multiplyScalar(C.dot(_))).normalize(),M.crossVectors(A,_);let E=M.dot(l[v])<0?-1:1;o.setXYZW(v,y.x,y.y,y.z,E)}for(let v=0,_=S.length;v<_;++v){let w=S[v],E=w.start,I=w.count;for(let L=E,N=E+I;L<N;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let r=new et,s=new et,o=new et,a=new et,l=new et,c=new et,p=new et,u=new et;if(t)for(let h=0,m=t.count;h<m;h+=3){let g=t.getX(h+0),x=t.getX(h+1),f=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),p.subVectors(o,s),u.subVectors(r,s),p.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),a.add(p),l.add(p),c.add(p),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),p.subVectors(o,s),u.subVectors(r,s),p.cross(u),i.setXYZ(h+0,p.x,p.y,p.z),i.setXYZ(h+1,p.x,p.y,p.z),i.setXYZ(h+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){let c=a.array,p=a.itemSize,u=a.normalized,h=new c.constructor(l.length*p),m=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*p;for(let d=0;d<p;d++)h[g++]=c[m++]}return new nn(h,p,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let p=0,u=c.length;p<u;p++){let h=c[p],m=t(h,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let u=0,h=c.length;u<h;u++){let m=c[u];p.push(m.toJSON(t.data))}p.length>0&&(r[l]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(e))}let s=t.morphAttributes;for(let c in s){let p=[],u=s[c];for(let h=0,m=u.length;h<m;h++)p.push(u[h].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=new Me,_i=new sl,Rs=new Xr,Xc=new et,Ps=new et,Is=new et,Ls=new et,la=new et,Ds=new et,qc=new et,Us=new et,Te=class extends gn{constructor(t=new Ii,e=new js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ds.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let p=a[l],u=s[l];p!==0&&(la.fromBufferAttribute(u,t),o?Ds.addScaledVector(la,p):Ds.addScaledVector(la.sub(e),p))}e.add(Ds)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(s),_i.copy(t.ray).recast(t.near),!(Rs.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Rs,Xc)===null||_i.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(s).invert(),_i.copy(t.ray).applyMatrix4(Wc),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,u=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let f=h[g],d=o[f.materialIndex],S=Math.max(f.start,m.start),y=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let M=S,C=y;M<C;M+=3){let A=a.getX(M),T=a.getX(M+1),v=a.getX(M+2);r=ks(this,d,t,i,c,p,u,A,T,v),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=g,d=x;f<d;f+=3){let S=a.getX(f),y=a.getX(f+1),M=a.getX(f+2);r=ks(this,o,t,i,c,p,u,S,y,M),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let f=h[g],d=o[f.materialIndex],S=Math.max(f.start,m.start),y=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=S,C=y;M<C;M+=3){let A=M,T=M+1,v=M+2;r=ks(this,d,t,i,c,p,u,A,T,v),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=g,d=x;f<d;f+=3){let S=f,y=f+1,M=f+2;r=ks(this,o,t,i,c,p,u,S,y,M),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function Ud(n,t,e,i,r,s,o,a){let l;if(t.side===Ge?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===hi,a),l===null)return null;Us.copy(a),Us.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Us);return c<e.near||c>e.far?null:{distance:c,point:Us.clone(),object:n}}function ks(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Ps),n.getVertexPosition(l,Is),n.getVertexPosition(c,Ls);let p=Ud(n,t,e,i,Ps,Is,Ls,qc);if(p){let u=new et;Ei.getBarycoord(qc,Ps,Is,Ls,u),r&&(p.uv=Ei.getInterpolatedAttribute(r,a,l,c,u,new ee)),s&&(p.uv1=Ei.getInterpolatedAttribute(s,a,l,c,u,new ee)),o&&(p.normal=Ei.getInterpolatedAttribute(o,a,l,c,u,new et),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new et,materialIndex:0};Ei.getNormal(Ps,Is,Ls,h.normal),p.face=h,p.barycoord=u}return p}var qr=class n extends Ii{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],p=[],u=[],h=0,m=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(p,3)),this.setAttribute("uv",new Vn(u,2));function g(x,f,d,S,y,M,C,A,T,v,_){let w=M/T,E=C/v,I=M/2,L=C/2,N=A/2,W=T+1,B=v+1,X=0,H=0,V=new et;for(let Y=0;Y<B;Y++){let tt=Y*E-L;for(let ot=0;ot<W;ot++){let ft=ot*w-I;V[x]=ft*S,V[f]=tt*y,V[d]=N,c.push(V.x,V.y,V.z),V[x]=0,V[f]=0,V[d]=A>0?1:-1,p.push(V.x,V.y,V.z),u.push(ot/T),u.push(1-Y/v),X+=1}}for(let Y=0;Y<v;Y++)for(let tt=0;tt<T;tt++){let ot=h+tt+W*Y,ft=h+tt+W*(Y+1),J=h+(tt+1)+W*(Y+1),j=h+(tt+1)+W*Y;l.push(ot,ft,j),l.push(ft,J,j),H+=6}a.addGroup(m,H,_),m+=H,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Oe(n){let t={};for(let e=0;e<n.length;e++){let i=pr(n[e]);for(let r in i)t[r]=i[r]}return t}function kd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Nd={clone:pr,merge:Oe},Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends dr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},eo=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new et,Yc=new ee,Zc=new ee,Ae=class extends eo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Yc,Zc),e.subVectors(Zc,Yc)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qi=-90,tr=1,ol=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ae(Qi,tr,t,e);r.layers=this.layers,this.add(r);let s=new Ae(Qi,tr,t,e);s.layers=this.layers,this.add(s);let o=new Ae(Qi,tr,t,e);o.layers=this.layers,this.add(o);let a=new Ae(Qi,tr,t,e);a.layers=this.layers,this.add(a);let l=new Ae(Qi,tr,t,e);l.layers=this.layers,this.add(l);let c=new Ae(Qi,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,p]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,p),t.setRenderTarget(u,h,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},no=class extends Ee{constructor(t,e,i,r,s,o,a,l,c,p){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,i,r,s,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new no(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ce}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qr(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:li});s.uniforms.tEquirect.value=e;let o=new Te(r,s),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ce),new ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},ca=new et,zd=new et,Bd=new Ht,kn=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=ca.subVectors(i,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ca),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bd.getNormalMatrix(t),r=this.coplanarPoint(ca).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new Xr,Ns=new et,io=class{constructor(t=new kn,e=new kn,i=new kn,r=new kn,s=new kn,o=new kn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],p=r[5],u=r[6],h=r[7],m=r[8],g=r[9],x=r[10],f=r[11],d=r[12],S=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-s,h-c,f-m,M-d).normalize(),i[1].setComponents(l+s,h+c,f+m,M+d).normalize(),i[2].setComponents(l+o,h+p,f+g,M+S).normalize(),i[3].setComponents(l-o,h-p,f-g,M-S).normalize(),i[4].setComponents(l-a,h-u,f-x,M-y).normalize(),e===zn)i[5].setComponents(l+a,h+u,f+x,M+y).normalize();else if(e===Ys)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ns.x=r.normal.x>0?t.max.x:t.min.x,Ns.y=r.normal.y>0?t.max.y:t.min.y,Ns.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kh(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Vd(n){let t=new WeakMap;function e(a,l){let c=a.array,p=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,p),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let p=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,p);else{u.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<u.length;m++){let g=u[h],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(c,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var xn=class n extends Ii{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,p=l+1,u=t/a,h=e/l,m=[],g=[],x=[],f=[];for(let d=0;d<p;d++){let S=d*h-o;for(let y=0;y<c;y++){let M=y*u-s;g.push(M,-S,0),x.push(0,0,1),f.push(y/a),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){let y=S+c*d,M=S+c*(d+1),C=S+1+c*(d+1),A=S+1+c*d;m.push(y,M,A),m.push(M,C,A)}this.setIndex(m),this.setAttribute("position",new Vn(g,3)),this.setAttribute("normal",new Vn(x,3)),this.setAttribute("uv",new Vn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,Kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Hd,alphahash_pars_fragment:Gd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:qd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:Jd,batching_pars_vertex:$d,batching_vertex:Kd,begin_vertex:jd,beginnormal_vertex:Qd,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:sp,clipping_planes_vertex:op,color_fragment:ap,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,cube_uv_reflection_fragment:fp,defaultnormal_vertex:dp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:vp,envmap_fragment:_p,envmap_common_pars_fragment:Mp,envmap_pars_fragment:bp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Tp,fog_pars_vertex:Ep,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Lp,lights_pars_begin:Dp,lights_toon_fragment:kp,lights_toon_pars_fragment:Np,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:zp,lights_physical_pars_fragment:Bp,lights_fragment_begin:Vp,lights_fragment_maps:Hp,lights_fragment_end:Gp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:rm,normal_fragment_begin:sm,normal_fragment_maps:om,normal_pars_fragment:am,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:dm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:vm,dithering_pars_fragment:_m,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:wm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Em,skinbase_vertex:Am,skinning_pars_vertex:Cm,skinning_vertex:Rm,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Um,transmission_fragment:km,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:zm,worldpos_vertex:Bm,background_vert:Vm,background_frag:Hm,backgroundCube_vert:Gm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Zm,distanceRGBA_vert:Jm,distanceRGBA_frag:$m,equirect_vert:Km,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:rg,meshmatcap_vert:sg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:yg,sprite_vert:vg,sprite_frag:_g},Mt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},bn={basic:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([Mt.common,Mt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([Mt.lights,Mt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};bn.physical={uniforms:Oe([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Fs={r:0,b:0,g:0},bi=new Gn,Mg=new Me;function bg(n,t,e,i,r,s,o){let a=new se(0),l=s===!0?0:1,c,p,u=null,h=0,m=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,M=g(S);M===null?d(a,l):M&&M.isColor&&(d(M,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(S,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===lo)?(p===void 0&&(p=new Te(new qr(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:pr(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),bi.copy(y.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),p.material.uniforms.envMap.value=M,p.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(bi)),p.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,(u!==M||h!==M.version||m!==n.toneMapping)&&(p.material.needsUpdate=!0,u=M,h=M.version,m=n.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Te(new xn(2,2),new Ue({name:"BackgroundMaterial",uniforms:pr(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,y){S.getRGB(Fs,Uh(n)),i.buffers.color.setClear(Fs.r,Fs.g,Fs.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:x,addToRenderList:f}}function Sg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(w,E,I,L,N){let W=!1,B=u(L,I,E);s!==B&&(s=B,c(s.object)),W=m(w,L,I,N),W&&g(w,L,I,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(w,E,I,L),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function p(w){return n.deleteVertexArray(w)}function u(w,E,I){let L=I.wireframe===!0,N=i[w.id];N===void 0&&(N={},i[w.id]=N);let W=N[E.id];W===void 0&&(W={},N[E.id]=W);let B=W[L];return B===void 0&&(B=h(l()),W[L]=B),B}function h(w){let E=[],I=[],L=[];for(let N=0;N<e;N++)E[N]=0,I[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:L,object:w,attributes:{},index:null}}function m(w,E,I,L){let N=s.attributes,W=E.attributes,B=0,X=I.getAttributes();for(let H in X)if(X[H].location>=0){let Y=N[H],tt=W[H];if(tt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),Y===void 0||Y.attribute!==tt||tt&&Y.data!==tt.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function g(w,E,I,L){let N={},W=E.attributes,B=0,X=I.getAttributes();for(let H in X)if(X[H].location>=0){let Y=W[H];Y===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor));let tt={};tt.attribute=Y,Y&&Y.data&&(tt.data=Y.data),N[H]=tt,B++}s.attributes=N,s.attributesNum=B,s.index=L}function x(){let w=s.newAttributes;for(let E=0,I=w.length;E<I;E++)w[E]=0}function f(w){d(w,0)}function d(w,E){let I=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;I[w]=1,L[w]===0&&(n.enableVertexAttribArray(w),L[w]=1),N[w]!==E&&(n.vertexAttribDivisor(w,E),N[w]=E)}function S(){let w=s.newAttributes,E=s.enabledAttributes;for(let I=0,L=E.length;I<L;I++)E[I]!==w[I]&&(n.disableVertexAttribArray(I),E[I]=0)}function y(w,E,I,L,N,W,B){B===!0?n.vertexAttribIPointer(w,E,I,N,W):n.vertexAttribPointer(w,E,I,L,N,W)}function M(w,E,I,L){x();let N=L.attributes,W=I.getAttributes(),B=E.defaultAttributeValues;for(let X in W){let H=W[X];if(H.location>=0){let V=N[X];if(V===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){let Y=V.normalized,tt=V.itemSize,ot=t.get(V);if(ot===void 0)continue;let ft=ot.buffer,J=ot.type,j=ot.bytesPerElement,O=J===n.INT||J===n.UNSIGNED_INT||V.gpuType===Rl;if(V.isInterleavedBufferAttribute){let G=V.data,z=G.stride,K=V.offset;if(G.isInstancedInterleavedBuffer){for(let ct=0;ct<H.locationSize;ct++)d(H.location+ct,G.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ct=0;ct<H.locationSize;ct++)f(H.location+ct);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let ct=0;ct<H.locationSize;ct++)y(H.location+ct,tt/H.locationSize,J,Y,z*j,(K+tt/H.locationSize*ct)*j,O)}else{if(V.isInstancedBufferAttribute){for(let G=0;G<H.locationSize;G++)d(H.location+G,V.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let G=0;G<H.locationSize;G++)f(H.location+G);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let G=0;G<H.locationSize;G++)y(H.location+G,tt/H.locationSize,J,Y,tt*j,tt/H.locationSize*G*j,O)}}else if(B!==void 0){let Y=B[X];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(H.location,Y);break;case 3:n.vertexAttrib3fv(H.location,Y);break;case 4:n.vertexAttrib4fv(H.location,Y);break;default:n.vertexAttrib1fv(H.location,Y)}}}}S()}function C(){v();for(let w in i){let E=i[w];for(let I in E){let L=E[I];for(let N in L)p(L[N].object),delete L[N];delete E[I]}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let I in E){let L=E[I];for(let N in L)p(L[N].object),delete L[N];delete E[I]}delete i[w.id]}function T(w){for(let E in i){let I=i[E];if(I[w.id]===void 0)continue;let L=I[w.id];for(let N in L)p(L[N].object),delete L[N];delete I[w.id]}}function v(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:v,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:f,disableUnusedAttributes:S}}function wg(n,t,e){let i;function r(c){i=c}function s(c,p){n.drawArrays(i,c,p),e.update(p,i,1)}function o(c,p,u){u!==0&&(n.drawArraysInstanced(i,c,p,u),e.update(p,i,u))}function a(c,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,u);let m=0;for(let g=0;g<u;g++)m+=p[g];e.update(m,i,1)}function l(c,p,u,h){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],p[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,p,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=p[x]*h[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let v=T===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==De&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!v)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:C,maxSamples:A}}function Eg(n){let t=this,e=null,i=0,r=!1,s=!1,o=new kn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||i!==0||r;return r=h,i=u.length,m},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=p(u,h,0)},this.setState=function(u,h,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,d=n.get(u);if(!r||g===null||g.length===0||s&&!f)s?p(null):c();else{let S=s?0:i,y=S*4,M=d.clippingState||null;l.value=M,M=p(g,h,y,m);for(let C=0;C!==y;++C)M[C]=e[C];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(u,h,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let d=m+x*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<d)&&(f=new Float32Array(d));for(let y=0,M=m;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function Ag(n){let t=new WeakMap;function e(o,a){return a===Ta?o.mapping=cr:a===Ea&&(o.mapping=hr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===Ea)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new al(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Yr=class extends eo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nr=4,Jc=[.125,.215,.35,.446,.526,.582],Ai=20,ha=new Yr,$c=new se,ua=null,fa=0,da=0,pa=!1,wi=(1+Math.sqrt(5))/2,er=1/wi,Kc=[new et(-wi,er,0),new et(wi,er,0),new et(-er,0,wi),new et(er,0,wi),new et(0,wi,-er),new et(0,wi,er),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,fa,da),this._renderer.xr.enabled=pa,t.scissorTest=!1,Os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ce,minFilter:Ce,generateMipmaps:!1,type:Zr,format:pn,colorSpace:xr,depthBuffer:!1},r=jc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(s)),this._blurMaterial=Rg(s,t,e)}return r}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,i,r){let a=new Ae(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,h=p.toneMapping;p.getClearColor($c),p.toneMapping=ci,p.autoClear=!1;let m=new js({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Te(new qr,m),x=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,x=!0):(m.color.copy($c),x=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;Os(r,S*y,d>2?y:0,y,y),p.setRenderTarget(r),x&&p.render(g,a),p.render(t,a)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=h,p.autoClear=u,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===cr||t.mapping===hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Os(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ha)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(r-s-1)%Kc.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,u=new Te(this._lodPlanes[r],c),h=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ai-1),x=s/g,f=isFinite(s)?1+Math.floor(p*x):Ai;f>Ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ai}`);let d=[],S=0;for(let T=0;T<Ai;++T){let v=T/x,_=Math.exp(-v*v/2);d.push(_),T===0?S+=_:T<f&&(S+=2*_)}for(let T=0;T<d.length;T++)d[T]=d[T]/S;h.envMap.value=t.texture,h.samples.value=f,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;let M=this._sizeLods[r],C=3*M*(r>y-nr?r-y+nr:0),A=4*(this._cubeSize-M);Os(e,C,A,3*M,2*M),l.setRenderTarget(e),l.render(u,ha)}};function Cg(n){let t=[],e=[],i=[],r=n,s=n-nr+1+Jc.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-nr?l=Jc[o-n+nr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),p=-c,u=1+c,h=[p,p,u,p,u,u,p,p,u,u,p,u],m=6,g=6,x=3,f=2,d=1,S=new Float32Array(x*g*m),y=new Float32Array(f*g*m),M=new Float32Array(d*g*m);for(let A=0;A<m;A++){let T=A%3*2/3-1,v=A>2?0:-1,_=[T,v,0,T+2/3,v,0,T+2/3,v+1,0,T,v,0,T+2/3,v+1,0,T,v+1,0];S.set(_,x*g*A),y.set(h,f*g*A);let w=[A,A,A,A,A,A];M.set(w,d*g*A)}let C=new Ii;C.setAttribute("position",new nn(S,x)),C.setAttribute("uv",new nn(y,f)),C.setAttribute("faceIndex",new nn(M,d)),t.push(C),r>nr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jc(n,t,e){let i=new Hn(n,t,e);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Os(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Rg(n,t,e){let i=new Float32Array(Ai),r=new et(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:kl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Qc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function th(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function Pg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ta||l===Ea,p=l===cr||l===hr;if(c||p){let u=t.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ro(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||p&&m&&r(m)?(e===null&&(e=new ro(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let p=0;p<c;p++)a[p]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ig(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Lg(n,t,e,i){let r={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let f=0,d=x.length;f<d;f++)t.remove(x[f])}h.removeEventListener("dispose",o),delete r[h.id];let m=s.get(h);m&&(t.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let g in h)t.update(h[g],n.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let f=0,d=x.length;f<d;f++)t.update(x[f],n.ARRAY_BUFFER)}}function c(u){let h=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let S=m.array;x=m.version;for(let y=0,M=S.length;y<M;y+=3){let C=S[y+0],A=S[y+1],T=S[y+2];h.push(C,A,A,T,T,C)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){let C=y+0,A=y+1,T=y+2;h.push(C,A,A,T,T,C)}}else return;let f=new(Lh(h)?to:Qs)(h,1);f.version=x;let d=s.get(u);d&&t.remove(d),s.set(u,f)}function p(u){let h=s.get(u);if(h){let m=u.index;m!==null&&h.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:p}}function Dg(n,t,e){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,m){n.drawElements(i,m,s,h*o),e.update(m,i,1)}function c(h,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,h*o,g),e.update(m,i,g))}function p(h,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,g);let f=0;for(let d=0;d<g;d++)f+=m[d];e.update(f,i,1)}function u(h,m,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<h.length;d++)c(h[d]/o,m[d],x[d]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,s,h,0,x,0,g);let d=0;for(let S=0;S<g;S++)d+=m[S]*x[S];e.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=u}function Ug(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function kg(n,t,e){let i=new WeakMap,r=new Qt;function s(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=p!==void 0?p.length:0,h=i.get(a);if(h===void 0||h.count!==u){let _=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*C*4*u),T=new $s(A,M,C,u);T.type=On,T.needsUpdate=!0;let v=y*4;for(let w=0;w<u;w++){let E=f[w],I=d[w],L=S[w],N=M*C*4*w;for(let W=0;W<E.count;W++){let B=W*v;m===!0&&(r.fromBufferAttribute(E,W),A[N+B+0]=r.x,A[N+B+1]=r.y,A[N+B+2]=r.z,A[N+B+3]=0),g===!0&&(r.fromBufferAttribute(I,W),A[N+B+4]=r.x,A[N+B+5]=r.y,A[N+B+6]=r.z,A[N+B+7]=0),x===!0&&(r.fromBufferAttribute(L,W),A[N+B+8]=r.x,A[N+B+9]=r.y,A[N+B+10]=r.z,A[N+B+11]=L.itemSize===4?r.w:1)}}h={count:u,texture:T,size:new ee(M,C)},i.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Ng(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,p=l.geometry,u=t.get(l,p);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var so=class extends Ee{constructor(t,e,i,r,s,o,a,l,c,p=sr){if(p!==sr&&p!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===sr&&(i=Ri),i===void 0&&p===fr&&(i=ur),super(null,r,s,o,a,l,p,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nh=new Ee,eh=new so(1,1),Fh=new $s,Oh=new rl,zh=new no,nh=[],ih=[],rh=new Float32Array(16),sh=new Float32Array(9),oh=new Float32Array(4);function yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=nh[r];if(s===void 0&&(s=new Float32Array(r),nh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uo(n,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function Vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;oh.set(i),n.uniformMatrix2fv(this.addr,!1,oh),Se(e,i)}}function Hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),Se(e,i)}}function Gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;rh.set(i),n.uniformMatrix4fv(this.addr,!1,rh),Se(e,i)}}function Wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function Zg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function jg(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(eh.compareFunction=Ih,s=eh):s=Nh,e.setTexture2D(t||s,r)}function Qg(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Oh,r)}function t0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||zh,r)}function e0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Fh,r)}function n0(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return zg;case 35666:return Bg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}function i0(n,t){n.uniform1fv(this.addr,t)}function r0(n,t){let e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function s0(n,t){let e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function o0(n,t){let e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function a0(n,t){let e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l0(n,t){let e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c0(n,t){let e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h0(n,t){n.uniform1iv(this.addr,t)}function u0(n,t){n.uniform2iv(this.addr,t)}function f0(n,t){n.uniform3iv(this.addr,t)}function d0(n,t){n.uniform4iv(this.addr,t)}function p0(n,t){n.uniform1uiv(this.addr,t)}function m0(n,t){n.uniform2uiv(this.addr,t)}function g0(n,t){n.uniform3uiv(this.addr,t)}function x0(n,t){n.uniform4uiv(this.addr,t)}function y0(n,t,e){let i=this.cache,r=t.length,s=uo(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Nh,s[o])}function v0(n,t,e){let i=this.cache,r=t.length,s=uo(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Oh,s[o])}function _0(n,t,e){let i=this.cache,r=t.length,s=uo(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||zh,s[o])}function M0(n,t,e){let i=this.cache,r=t.length,s=uo(e,r);be(i,s)||(n.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Fh,s[o])}function b0(n){switch(n){case 5126:return i0;case 35664:return r0;case 35665:return s0;case 35666:return o0;case 35674:return a0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return f0;case 35669:case 35673:return d0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return M0}}var ll=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n0(e.type)}},cl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}},hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},ma=/(\w+)(\])?(\[|\.)?/g;function ah(n,t){n.seq.push(t),n.map[t.id]=t}function S0(n,t,e){let i=n.name,r=i.length;for(ma.lastIndex=0;;){let s=ma.exec(i),o=ma.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ah(e,c===void 0?new ll(a,n,t):new cl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new hl(a),ah(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);S0(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function lh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w0=37297,T0=0;function E0(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ch=new Ht;function A0(n){jt._getMatrix(ch,jt.workingColorSpace,n);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+E0(n.getShaderSource(t),o)}else return r}function C0(n,t){let e=A0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R0(n,t){let e;switch(t){case Qf:e="Linear";break;case td:e="Reinhard";break;case ed:e="Cineon";break;case nd:e="ACESFilmic";break;case rd:e="AgX";break;case sd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zs=new et;function P0(){jt.getLuminanceCoefficients(zs);let n=zs.x.toFixed(4),t=zs.y.toFixed(4),e=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function L0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Hr(n){return n!==""}function uh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(n){return n.replace(U0,N0)}var k0=new Map;function N0(n,t){let e=Zt[t];if(e===void 0){let i=k0.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ul(e)}var F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(n){return n.replace(F0,O0)}function O0(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ph(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function B0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hr:t="ENVMAP_MODE_REFRACTION";break}return t}function H0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _h:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case jf:t="ENVMAP_BLENDING_ADD";break}return t}function G0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function W0(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z0(e),c=B0(e),p=V0(e),u=H0(e),h=G0(e),m=I0(e),g=L0(s),x=r.createProgram(),f,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),d.length>0&&(d+=`
`)):(f=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),d=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ci?R0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,C0("linearToOutputTexel",e.outputColorSpace),P0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=ul(o),o=uh(o,e),o=fh(o,e),a=ul(a),a=uh(a,e),a=fh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=S+f+o,M=S+d+a,C=lh(r,r.VERTEX_SHADER,y),A=lh(r,r.FRAGMENT_SHADER,M);r.attachShader(x,C),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(E){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(x).trim(),L=r.getShaderInfoLog(C).trim(),N=r.getShaderInfoLog(A).trim(),W=!0,B=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,C,A);else{let X=hh(r,C,"vertex"),H=hh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+X+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||N==="")&&(B=!1);B&&(E.diagnostics={runnable:W,programLog:I,vertexShader:{log:L,prefix:f},fragmentShader:{log:N,prefix:d}})}r.deleteShader(C),r.deleteShader(A),v=new ar(r,x),_=D0(r,x)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,w0)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var X0=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dl(t),e.set(t,i)),i}},dl=class{constructor(t){this.id=X0++,this.code=t,this.usedTimes=0}};function q0(n,t,e,i,r,s,o){let a=new Ks,l=new fl,c=new Set,p=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function f(_,w,E,I,L){let N=I.fog,W=L.geometry,B=_.isMeshStandardMaterial?I.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||B),H=X&&X.mapping===lo?X.image.height:null,V=g[_.type];_.precision!==null&&(m=r.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tt=Y!==void 0?Y.length:0,ot=0;W.morphAttributes.position!==void 0&&(ot=1),W.morphAttributes.normal!==void 0&&(ot=2),W.morphAttributes.color!==void 0&&(ot=3);let ft,J,j,O;if(V){let ae=bn[V];ft=ae.vertexShader,J=ae.fragmentShader}else ft=_.vertexShader,J=_.fragmentShader,l.update(_),j=l.getVertexShaderID(_),O=l.getFragmentShaderID(_);let G=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),K=L.isInstancedMesh===!0,ct=L.isBatchedMesh===!0,vt=!!_.map,yt=!!_.matcap,F=!!X,k=!!_.aoMap,kt=!!_.lightMap,xt=!!_.bumpMap,_t=!!_.normalMap,gt=!!_.displacementMap,Gt=!!_.emissiveMap,Ct=!!_.metalnessMap,D=!!_.roughnessMap,R=_.anisotropy>0,Q=_.clearcoat>0,at=_.dispersion>0,ht=_.iridescence>0,lt=_.sheen>0,It=_.transmission>0,pt=R&&!!_.anisotropyMap,St=Q&&!!_.clearcoatMap,Kt=Q&&!!_.clearcoatNormalMap,dt=Q&&!!_.clearcoatRoughnessMap,Rt=ht&&!!_.iridescenceMap,Ft=ht&&!!_.iridescenceThicknessMap,zt=lt&&!!_.sheenColorMap,Pt=lt&&!!_.sheenRoughnessMap,$t=!!_.specularMap,Yt=!!_.specularColorMap,he=!!_.specularIntensityMap,q=It&&!!_.transmissionMap,bt=It&&!!_.thicknessMap,st=!!_.gradientMap,ut=!!_.alphaMap,Et=_.alphaTest>0,wt=!!_.alphaHash,Xt=!!_.extensions,xe=ci;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(xe=n.toneMapping);let Pe={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:J,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:O,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:ct,batchingColor:ct&&L._colorsTexture!==null,instancing:K,instancingColor:K&&L.instanceColor!==null,instancingMorph:K&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xr,alphaToCoverage:!!_.alphaToCoverage,map:vt,matcap:yt,envMap:F,envMapMode:F&&X.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:kt,bumpMap:xt,normalMap:_t,displacementMap:h&&gt,emissiveMap:Gt,normalMapObjectSpace:_t&&_.normalMapType===hd,normalMapTangentSpace:_t&&_.normalMapType===cd,metalnessMap:Ct,roughnessMap:D,anisotropy:R,anisotropyMap:pt,clearcoat:Q,clearcoatMap:St,clearcoatNormalMap:Kt,clearcoatRoughnessMap:dt,dispersion:at,iridescence:ht,iridescenceMap:Rt,iridescenceThicknessMap:Ft,sheen:lt,sheenColorMap:zt,sheenRoughnessMap:Pt,specularMap:$t,specularColorMap:Yt,specularIntensityMap:he,transmission:It,transmissionMap:q,thicknessMap:bt,gradientMap:st,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:Et,alphaHash:wt,combine:_.combine,mapUv:vt&&x(_.map.channel),aoMapUv:k&&x(_.aoMap.channel),lightMapUv:kt&&x(_.lightMap.channel),bumpMapUv:xt&&x(_.bumpMap.channel),normalMapUv:_t&&x(_.normalMap.channel),displacementMapUv:gt&&x(_.displacementMap.channel),emissiveMapUv:Gt&&x(_.emissiveMap.channel),metalnessMapUv:Ct&&x(_.metalnessMap.channel),roughnessMapUv:D&&x(_.roughnessMap.channel),anisotropyMapUv:pt&&x(_.anisotropyMap.channel),clearcoatMapUv:St&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(_.sheenRoughnessMap.channel),specularMapUv:$t&&x(_.specularMap.channel),specularColorMapUv:Yt&&x(_.specularColorMap.channel),specularIntensityMapUv:he&&x(_.specularIntensityMap.channel),transmissionMapUv:q&&x(_.transmissionMap.channel),thicknessMapUv:bt&&x(_.thicknessMap.channel),alphaMapUv:ut&&x(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_t||R),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(vt||ut),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:z,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:vt&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===le,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function d(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)w.push(E),w.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(S(w,_),y(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function S(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function y(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let w=g[_.type],E;if(w){let I=bn[w];E=Nd.clone(I.uniforms)}else E=_.uniforms;return E}function C(_,w){let E;for(let I=0,L=p.length;I<L;I++){let N=p[I];if(N.cacheKey===w){E=N,++E.usedTimes;break}}return E===void 0&&(E=new W0(n,w,_,s),p.push(E)),E}function A(_){if(--_.usedTimes===0){let w=p.indexOf(_);p[w]=p[p.length-1],p.pop(),_.destroy()}}function T(_){l.remove(_)}function v(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:M,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:p,dispose:v}}function Y0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Z0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gh(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,h,m,g,x,f){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:h,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},n[t]=d):(d.id=u.id,d.object=u,d.geometry=h,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=f),t++,d}function a(u,h,m,g,x,f){let d=o(u,h,m,g,x,f);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function l(u,h,m,g,x,f){let d=o(u,h,m,g,x,f);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function c(u,h){e.length>1&&e.sort(u||Z0),i.length>1&&i.sort(h||mh),r.length>1&&r.sort(h||mh)}function p(){for(let u=t,h=n.length;u<h;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:p,sort:c}}function J0(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new gh,n.set(i,[o])):r>=s.length?(o=new gh,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new et,color:new se};break;case"SpotLight":e={position:new et,direction:new et,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function K0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var j0=0;function Q0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tx(n){let t=new $0,e=K0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new et);let r=new et,s=new Me,o=new Me;function a(c){let p=0,u=0,h=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let m=0,g=0,x=0,f=0,d=0,S=0,y=0,M=0,C=0,A=0,T=0;c.sort(Q0);for(let _=0,w=c.length;_<w;_++){let E=c[_],I=E.color,L=E.intensity,N=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)p+=I.r*L,u+=I.g*L,h+=I.b*L;else if(E.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(E.sh.coefficients[B],L);T++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,H=e.get(E);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=E.shadow.matrix,S++}i.directional[m]=B,m++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(I).multiplyScalar(L),B.distance=N,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[x]=B;let X=E.shadow;if(E.map&&(i.spotLightMap[C]=E.map,C++,X.updateMatrices(E),E.castShadow&&A++),i.spotLightMatrix[x]=X.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=W,M++}x++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(I).multiplyScalar(L),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[f]=B,f++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let X=E.shadow,H=e.get(E);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=E.shadow.matrix,y++}i.point[g]=B,g++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(L),B.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[d]=B,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=u,i.ambient[2]=h;let v=i.hash;(v.directionalLength!==m||v.pointLength!==g||v.spotLength!==x||v.rectAreaLength!==f||v.hemiLength!==d||v.numDirectionalShadows!==S||v.numPointShadows!==y||v.numSpotShadows!==M||v.numSpotMaps!==C||v.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=f,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,v.directionalLength=m,v.pointLength=g,v.spotLength=x,v.rectAreaLength=f,v.hemiLength=d,v.numDirectionalShadows=S,v.numPointShadows=y,v.numSpotShadows=M,v.numSpotMaps=C,v.numLightProbes=T,i.version=j0++)}function l(c,p){let u=0,h=0,m=0,g=0,x=0,f=p.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let y=c[d];if(y.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(f),u++}else if(y.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:i}}function xh(n){let t=new tx(n),e=[],i=[];function r(p){c.camera=p,e.length=0,i.length=0}function s(p){e.push(p)}function o(p){i.push(p)}function a(){t.setup(e)}function l(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ex(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new xh(n),t.set(r,[a])):s>=o.length?(a=new xh(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var pl=class extends dr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends dr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`;function rx(n,t,e){let i=new io,r=new ee,s=new ee,o=new Qt,a=new pl({depthPacking:ld}),l=new ml,c={},p=e.maxTextureSize,u={[hi]:Ge,[Ge]:hi,[Nn]:Nn},h=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ii;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let d=this.type;this.render=function(A,T,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(li),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==Un&&this.type===Un,N=d===Un&&this.type!==Un;for(let W=0,B=A.length;W<B;W++){let X=A[W],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let V=H.getFrameExtents();if(r.multiply(V),s.copy(H.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/V.x),r.x=s.x*V.x,H.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/V.y),r.y=s.y*V.y,H.mapSize.y=s.y)),H.map===null||L===!0||N===!0){let tt=this.type!==Un?{minFilter:Ze,magFilter:Ze}:{};H.map!==null&&H.map.dispose(),H.map=new Hn(r.x,r.y,tt),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let Y=H.getViewportCount();for(let tt=0;tt<Y;tt++){let ot=H.getViewport(tt);o.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),I.viewport(o),H.updateMatrices(X,tt),i=H.getFrustum(),M(T,v,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===Un&&S(H,v),H.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(_,w,E)};function S(A,T){let v=t.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,v,h,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,v,m,x,null)}function y(A,T,v,_){let w=null,E=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)w=E;else if(w=v.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=w.uuid,L=T.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let W=N[L];W===void 0&&(W=w.clone(),N[L]=W,T.addEventListener("dispose",C)),w=W}if(w.visible=T.visible,w.wireframe=T.wireframe,_===Un?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=n.properties.get(w);I.light=v}return w}function M(A,T,v,_,w){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Un)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let L=t.update(A),N=A.material;if(Array.isArray(N)){let W=L.groups;for(let B=0,X=W.length;B<X;B++){let H=W[B],V=N[H.materialIndex];if(V&&V.visible){let Y=y(A,V,_,w);A.onBeforeShadow(n,A,T,v,L,Y,H),n.renderBufferDirect(v,null,L,Y,A,H),A.onAfterShadow(n,A,T,v,L,Y,H)}}}else if(N.visible){let W=y(A,N,_,w);A.onBeforeShadow(n,A,T,v,L,W,null),n.renderBufferDirect(v,null,L,W,A,null),A.onAfterShadow(n,A,T,v,L,W,null)}}let I=A.children;for(let L=0,N=I.length;L<N;L++)M(I[L],T,v,_,w)}function C(A){A.target.removeEventListener("dispose",C);for(let v in c){let _=c[v],w=A.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var sx={[ya]:va,[_a]:Sa,[Ma]:wa,[lr]:ba,[va]:ya,[Sa]:_a,[wa]:Ma,[ba]:lr};function ox(n,t){function e(){let q=!1,bt=new Qt,st=null,ut=new Qt(0,0,0,0);return{setMask:function(Et){st!==Et&&!q&&(n.colorMask(Et,Et,Et,Et),st=Et)},setLocked:function(Et){q=Et},setClear:function(Et,wt,Xt,xe,Pe){Pe===!0&&(Et*=xe,wt*=xe,Xt*=xe),bt.set(Et,wt,Xt,xe),ut.equals(bt)===!1&&(n.clearColor(Et,wt,Xt,xe),ut.copy(bt))},reset:function(){q=!1,st=null,ut.set(-1,0,0,0)}}}function i(){let q=!1,bt=!1,st=null,ut=null,Et=null;return{setReversed:function(wt){if(bt!==wt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let xe=Et;Et=null,this.setClear(xe)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?G(n.DEPTH_TEST):z(n.DEPTH_TEST)},setMask:function(wt){st!==wt&&!q&&(n.depthMask(wt),st=wt)},setFunc:function(wt){if(bt&&(wt=sx[wt]),ut!==wt){switch(wt){case ya:n.depthFunc(n.NEVER);break;case va:n.depthFunc(n.ALWAYS);break;case _a:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Ma:n.depthFunc(n.EQUAL);break;case ba:n.depthFunc(n.GEQUAL);break;case Sa:n.depthFunc(n.GREATER);break;case wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=wt}},setLocked:function(wt){q=wt},setClear:function(wt){Et!==wt&&(bt&&(wt=1-wt),n.clearDepth(wt),Et=wt)},reset:function(){q=!1,st=null,ut=null,Et=null,bt=!1}}}function r(){let q=!1,bt=null,st=null,ut=null,Et=null,wt=null,Xt=null,xe=null,Pe=null;return{setTest:function(ae){q||(ae?G(n.STENCIL_TEST):z(n.STENCIL_TEST))},setMask:function(ae){bt!==ae&&!q&&(n.stencilMask(ae),bt=ae)},setFunc:function(ae,cn,An){(st!==ae||ut!==cn||Et!==An)&&(n.stencilFunc(ae,cn,An),st=ae,ut=cn,Et=An)},setOp:function(ae,cn,An){(wt!==ae||Xt!==cn||xe!==An)&&(n.stencilOp(ae,cn,An),wt=ae,Xt=cn,xe=An)},setLocked:function(ae){q=ae},setClear:function(ae){Pe!==ae&&(n.clearStencil(ae),Pe=ae)},reset:function(){q=!1,bt=null,st=null,ut=null,Et=null,wt=null,Xt=null,xe=null,Pe=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,p={},u={},h=new WeakMap,m=[],g=null,x=!1,f=null,d=null,S=null,y=null,M=null,C=null,A=null,T=new se(0,0,0),v=0,_=!1,w=null,E=null,I=null,L=null,N=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=X>=2);let V=null,Y={},tt=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),ft=new Qt().fromArray(tt),J=new Qt().fromArray(ot);function j(q,bt,st,ut){let Et=new Uint8Array(4),wt=n.createTexture();n.bindTexture(q,wt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<st;Xt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(bt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return wt}let O={};O[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(lr),xt(!1),_t(vc),G(n.CULL_FACE),k(li);function G(q){p[q]!==!0&&(n.enable(q),p[q]=!0)}function z(q){p[q]!==!1&&(n.disable(q),p[q]=!1)}function K(q,bt){return u[q]!==bt?(n.bindFramebuffer(q,bt),u[q]=bt,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=bt),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function ct(q,bt){let st=m,ut=!1;if(q){st=h.get(bt),st===void 0&&(st=[],h.set(bt,st));let Et=q.textures;if(st.length!==Et.length||st[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Xt=Et.length;wt<Xt;wt++)st[wt]=n.COLOR_ATTACHMENT0+wt;st.length=Et.length,ut=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ut=!0);ut&&n.drawBuffers(st)}function vt(q){return g!==q?(n.useProgram(q),g=q,!0):!1}let yt={[Ti]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[kf]:n.FUNC_REVERSE_SUBTRACT};yt[Nf]=n.MIN,yt[Ff]=n.MAX;let F={[Of]:n.ZERO,[zf]:n.ONE,[Bf]:n.SRC_COLOR,[ga]:n.SRC_ALPHA,[qf]:n.SRC_ALPHA_SATURATE,[Wf]:n.DST_COLOR,[Hf]:n.DST_ALPHA,[Vf]:n.ONE_MINUS_SRC_COLOR,[xa]:n.ONE_MINUS_SRC_ALPHA,[Xf]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[Yf]:n.CONSTANT_COLOR,[Zf]:n.ONE_MINUS_CONSTANT_COLOR,[Jf]:n.CONSTANT_ALPHA,[$f]:n.ONE_MINUS_CONSTANT_ALPHA};function k(q,bt,st,ut,Et,wt,Xt,xe,Pe,ae){if(q===li){x===!0&&(z(n.BLEND),x=!1);return}if(x===!1&&(G(n.BLEND),x=!0),q!==Df){if(q!==f||ae!==_){if((d!==Ti||M!==Ti)&&(n.blendEquation(n.FUNC_ADD),d=Ti,M=Ti),ae)switch(q){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}S=null,y=null,C=null,A=null,T.set(0,0,0),v=0,f=q,_=ae}return}Et=Et||bt,wt=wt||st,Xt=Xt||ut,(bt!==d||Et!==M)&&(n.blendEquationSeparate(yt[bt],yt[Et]),d=bt,M=Et),(st!==S||ut!==y||wt!==C||Xt!==A)&&(n.blendFuncSeparate(F[st],F[ut],F[wt],F[Xt]),S=st,y=ut,C=wt,A=Xt),(xe.equals(T)===!1||Pe!==v)&&(n.blendColor(xe.r,xe.g,xe.b,Pe),T.copy(xe),v=Pe),f=q,_=!1}function kt(q,bt){q.side===Nn?z(n.CULL_FACE):G(n.CULL_FACE);let st=q.side===Ge;bt&&(st=!st),xt(st),q.blending===rr&&q.transparent===!1?k(li):k(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);let ut=q.stencilWrite;a.setTest(ut),ut&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Gt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):z(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(q){w!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),w=q)}function _t(q){q!==Pf?(G(n.CULL_FACE),q!==E&&(q===vc?n.cullFace(n.BACK):q===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):z(n.CULL_FACE),E=q}function gt(q){q!==I&&(B&&n.lineWidth(q),I=q)}function Gt(q,bt,st){q?(G(n.POLYGON_OFFSET_FILL),(L!==bt||N!==st)&&(n.polygonOffset(bt,st),L=bt,N=st)):z(n.POLYGON_OFFSET_FILL)}function Ct(q){q?G(n.SCISSOR_TEST):z(n.SCISSOR_TEST)}function D(q){q===void 0&&(q=n.TEXTURE0+W-1),V!==q&&(n.activeTexture(q),V=q)}function R(q,bt,st){st===void 0&&(V===null?st=n.TEXTURE0+W-1:st=V);let ut=Y[st];ut===void 0&&(ut={type:void 0,texture:void 0},Y[st]=ut),(ut.type!==q||ut.texture!==bt)&&(V!==st&&(n.activeTexture(st),V=st),n.bindTexture(q,bt||O[q]),ut.type=q,ut.texture=bt)}function Q(){let q=Y[V];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(q){ft.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ft.copy(q))}function Pt(q){J.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),J.copy(q))}function $t(q,bt){let st=c.get(bt);st===void 0&&(st=new WeakMap,c.set(bt,st));let ut=st.get(q);ut===void 0&&(ut=n.getUniformBlockIndex(bt,q.name),st.set(q,ut))}function Yt(q,bt){let ut=c.get(bt).get(q);l.get(bt)!==ut&&(n.uniformBlockBinding(bt,ut,q.__bindingPointIndex),l.set(bt,ut))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},V=null,Y={},u={},h=new WeakMap,m=[],g=null,x=!1,f=null,d=null,S=null,y=null,M=null,C=null,A=null,T=new se(0,0,0),v=0,_=!1,w=null,E=null,I=null,L=null,N=null,ft.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:z,bindFramebuffer:K,drawBuffers:ct,useProgram:vt,setBlending:k,setMaterial:kt,setFlipSided:xt,setCullFace:_t,setLineWidth:gt,setPolygonOffset:Gt,setScissorTest:Ct,activeTexture:D,bindTexture:R,unbindTexture:Q,compressedTexImage2D:at,compressedTexImage3D:ht,texImage2D:Rt,texImage3D:Ft,updateUBOMapping:$t,uniformBlockBinding:Yt,texStorage2D:Kt,texStorage3D:dt,texSubImage2D:lt,texSubImage3D:It,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:zt,viewport:Pt,reset:he}}function yh(n,t,e,i){let r=ax(i);switch(e){case Eh:return n*t;case Ch:return n*t;case Rh:return n*t*2;case co:return n*t/r.components*r.byteLength;case Ll:return n*t/r.components*r.byteLength;case Ui:return n*t*2/r.components*r.byteLength;case Dl:return n*t*2/r.components*r.byteLength;case Ah:return n*t*3/r.components*r.byteLength;case pn:return n*t*4/r.components*r.byteLength;case Ul:return n*t*4/r.components*r.byteLength;case Vs:case Hs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gs:case Ws:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Ia:return Math.max(n,16)*Math.max(t,8)/4;case Ca:case Pa:return Math.max(n,8)*Math.max(t,8)/2;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xs:case Ja:case $a:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ph:case Ka:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ja:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(n){switch(n){case De:case Sh:return{byteLength:1,components:1};case Wr:case wh:case Zr:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case Ri:case Rl:case On:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function lx(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,p=new WeakMap,u,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):Zs("canvas")}function x(D,R,Q){let at=1,ht=Ct(D);if((ht.width>Q||ht.height>Q)&&(at=Q/Math.max(ht.width,ht.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(at*ht.width),It=Math.floor(at*ht.height);u===void 0&&(u=g(lt,It));let pt=R?g(lt,It):u;return pt.width=lt,pt.height=It,pt.getContext("2d").drawImage(D,0,0,lt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+lt+"x"+It+")."),pt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function f(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,R,Q,at,ht=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let lt=R;if(R===n.RED&&(Q===n.FLOAT&&(lt=n.R32F),Q===n.HALF_FLOAT&&(lt=n.R16F),Q===n.UNSIGNED_BYTE&&(lt=n.R8)),R===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.R8UI),Q===n.UNSIGNED_SHORT&&(lt=n.R16UI),Q===n.UNSIGNED_INT&&(lt=n.R32UI),Q===n.BYTE&&(lt=n.R8I),Q===n.SHORT&&(lt=n.R16I),Q===n.INT&&(lt=n.R32I)),R===n.RG&&(Q===n.FLOAT&&(lt=n.RG32F),Q===n.HALF_FLOAT&&(lt=n.RG16F),Q===n.UNSIGNED_BYTE&&(lt=n.RG8)),R===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RG16UI),Q===n.UNSIGNED_INT&&(lt=n.RG32UI),Q===n.BYTE&&(lt=n.RG8I),Q===n.SHORT&&(lt=n.RG16I),Q===n.INT&&(lt=n.RG32I)),R===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),Q===n.UNSIGNED_INT&&(lt=n.RGB32UI),Q===n.BYTE&&(lt=n.RGB8I),Q===n.SHORT&&(lt=n.RGB16I),Q===n.INT&&(lt=n.RGB32I)),R===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(lt=n.RGBA32UI),Q===n.BYTE&&(lt=n.RGBA8I),Q===n.SHORT&&(lt=n.RGBA16I),Q===n.INT&&(lt=n.RGBA32I)),R===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),R===n.RGBA){let It=ht?ho:jt.getTransfer(at);Q===n.FLOAT&&(lt=n.RGBA32F),Q===n.HALF_FLOAT&&(lt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(lt=It===le?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(D,R){let Q;return D?R===null||R===Ri||R===ur?Q=n.DEPTH24_STENCIL8:R===On?Q=n.DEPTH32F_STENCIL8:R===Wr&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ri||R===ur?Q=n.DEPTH_COMPONENT24:R===On?Q=n.DEPTH_COMPONENT32F:R===Wr&&(Q=n.DEPTH_COMPONENT16),Q}function C(D,R){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==Ce?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function A(D){let R=D.target;R.removeEventListener("dispose",A),v(R),R.isVideoTexture&&p.delete(R)}function T(D){let R=D.target;R.removeEventListener("dispose",T),w(R)}function v(D){let R=i.get(D);if(R.__webglInit===void 0)return;let Q=D.source,at=h.get(Q);if(at){let ht=at[R.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&_(D),Object.keys(at).length===0&&h.delete(Q)}i.remove(D)}function _(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let Q=D.source,at=h.get(Q);delete at[R.__cacheKey],o.memory.textures--}function w(D){let R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let ht=0;ht<R.__webglFramebuffer[at].length;ht++)n.deleteFramebuffer(R.__webglFramebuffer[at][ht]);else n.deleteFramebuffer(R.__webglFramebuffer[at]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)n.deleteFramebuffer(R.__webglFramebuffer[at]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let at=0;at<R.__webglColorRenderbuffer.length;at++)R.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Q=D.textures;for(let at=0,ht=Q.length;at<ht;at++){let lt=i.get(Q[at]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(Q[at])}i.remove(D)}let E=0;function I(){E=0}function L(){let D=E;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),E+=1,D}function N(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function W(D,R){let Q=i.get(D);if(D.isVideoTexture&&gt(D),D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){let at=D.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,D,R);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+R)}function B(D,R){let Q=i.get(D);if(D.version>0&&Q.__version!==D.version){J(Q,D,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+R)}function X(D,R){let Q=i.get(D);if(D.version>0&&Q.__version!==D.version){J(Q,D,R);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+R)}function H(D,R){let Q=i.get(D);if(D.version>0&&Q.__version!==D.version){j(Q,D,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+R)}let V={[mn]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Aa]:n.MIRRORED_REPEAT},Y={[Ze]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[vs]:n.NEAREST_MIPMAP_LINEAR,[Ce]:n.LINEAR,[Bo]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},tt={[ud]:n.NEVER,[xd]:n.ALWAYS,[fd]:n.LESS,[Ih]:n.LEQUAL,[dd]:n.EQUAL,[gd]:n.GEQUAL,[pd]:n.GREATER,[md]:n.NOTEQUAL};function ot(D,R){if(R.type===On&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ce||R.magFilter===Bo||R.magFilter===vs||R.magFilter===Fn||R.minFilter===Ce||R.minFilter===Bo||R.minFilter===vs||R.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,V[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,V[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,V[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Y[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Y[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ze||R.minFilter!==vs&&R.minFilter!==Fn||R.type===On&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ft(D,R){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",A));let at=R.source,ht=h.get(at);ht===void 0&&(ht={},h.set(at,ht));let lt=N(R);if(lt!==D.__cacheKey){ht[lt]===void 0&&(ht[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ht[lt].usedTimes++;let It=ht[D.__cacheKey];It!==void 0&&(ht[D.__cacheKey].usedTimes--,It.usedTimes===0&&_(R)),D.__cacheKey=lt,D.__webglTexture=ht[lt].texture}return Q}function J(D,R,Q){let at=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(at=n.TEXTURE_3D);let ht=ft(D,R),lt=R.source;e.bindTexture(at,D.__webglTexture,n.TEXTURE0+Q);let It=i.get(lt);if(lt.version!==It.__version||ht===!0){e.activeTexture(n.TEXTURE0+Q);let pt=jt.getPrimaries(jt.workingColorSpace),St=R.colorSpace===ai?null:jt.getPrimaries(R.colorSpace),Kt=R.colorSpace===ai||pt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let dt=x(R.image,!1,r.maxTextureSize);dt=Gt(R,dt);let Rt=s.convert(R.format,R.colorSpace),Ft=s.convert(R.type),zt=y(R.internalFormat,Rt,Ft,R.colorSpace,R.isVideoTexture);ot(at,R);let Pt,$t=R.mipmaps,Yt=R.isVideoTexture!==!0,he=It.__version===void 0||ht===!0,q=lt.dataReady,bt=C(R,dt);if(R.isDepthTexture)zt=M(R.format===fr,R.type),he&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,zt,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,zt,dt.width,dt.height,0,Rt,Ft,null));else if(R.isDataTexture)if($t.length>0){Yt&&he&&e.texStorage2D(n.TEXTURE_2D,bt,zt,$t[0].width,$t[0].height);for(let st=0,ut=$t.length;st<ut;st++)Pt=$t[st],Yt?q&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Pt.width,Pt.height,Rt,Ft,Pt.data):e.texImage2D(n.TEXTURE_2D,st,zt,Pt.width,Pt.height,0,Rt,Ft,Pt.data);R.generateMipmaps=!1}else Yt?(he&&e.texStorage2D(n.TEXTURE_2D,bt,zt,dt.width,dt.height),q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,Rt,Ft,dt.data)):e.texImage2D(n.TEXTURE_2D,0,zt,dt.width,dt.height,0,Rt,Ft,dt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Yt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,zt,$t[0].width,$t[0].height,dt.depth);for(let st=0,ut=$t.length;st<ut;st++)if(Pt=$t[st],R.format!==pn)if(Rt!==null)if(Yt){if(q)if(R.layerUpdates.size>0){let Et=yh(Pt.width,Pt.height,R.format,R.type);for(let wt of R.layerUpdates){let Xt=Pt.data.subarray(wt*Et/Pt.data.BYTES_PER_ELEMENT,(wt+1)*Et/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,wt,Pt.width,Pt.height,1,Rt,Xt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Pt.width,Pt.height,dt.depth,Rt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,zt,Pt.width,Pt.height,dt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Pt.width,Pt.height,dt.depth,Rt,Ft,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,zt,Pt.width,Pt.height,dt.depth,0,Rt,Ft,Pt.data)}else{Yt&&he&&e.texStorage2D(n.TEXTURE_2D,bt,zt,$t[0].width,$t[0].height);for(let st=0,ut=$t.length;st<ut;st++)Pt=$t[st],R.format!==pn?Rt!==null?Yt?q&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Pt.width,Pt.height,Rt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?q&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Pt.width,Pt.height,Rt,Ft,Pt.data):e.texImage2D(n.TEXTURE_2D,st,zt,Pt.width,Pt.height,0,Rt,Ft,Pt.data)}else if(R.isDataArrayTexture)if(Yt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,zt,dt.width,dt.height,dt.depth),q)if(R.layerUpdates.size>0){let st=yh(dt.width,dt.height,R.format,R.type);for(let ut of R.layerUpdates){let Et=dt.data.subarray(ut*st/dt.data.BYTES_PER_ELEMENT,(ut+1)*st/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,dt.width,dt.height,1,Rt,Ft,Et)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Ft,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,dt.width,dt.height,dt.depth,0,Rt,Ft,dt.data);else if(R.isData3DTexture)Yt?(he&&e.texStorage3D(n.TEXTURE_3D,bt,zt,dt.width,dt.height,dt.depth),q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Ft,dt.data)):e.texImage3D(n.TEXTURE_3D,0,zt,dt.width,dt.height,dt.depth,0,Rt,Ft,dt.data);else if(R.isFramebufferTexture){if(he)if(Yt)e.texStorage2D(n.TEXTURE_2D,bt,zt,dt.width,dt.height);else{let st=dt.width,ut=dt.height;for(let Et=0;Et<bt;Et++)e.texImage2D(n.TEXTURE_2D,Et,zt,st,ut,0,Rt,Ft,null),st>>=1,ut>>=1}}else if($t.length>0){if(Yt&&he){let st=Ct($t[0]);e.texStorage2D(n.TEXTURE_2D,bt,zt,st.width,st.height)}for(let st=0,ut=$t.length;st<ut;st++)Pt=$t[st],Yt?q&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Rt,Ft,Pt):e.texImage2D(n.TEXTURE_2D,st,zt,Rt,Ft,Pt);R.generateMipmaps=!1}else if(Yt){if(he){let st=Ct(dt);e.texStorage2D(n.TEXTURE_2D,bt,zt,st.width,st.height)}q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Ft,dt)}else e.texImage2D(n.TEXTURE_2D,0,zt,Rt,Ft,dt);f(R)&&d(at),It.__version=lt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function j(D,R,Q){if(R.image.length!==6)return;let at=ft(D,R),ht=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Q);let lt=i.get(ht);if(ht.version!==lt.__version||at===!0){e.activeTexture(n.TEXTURE0+Q);let It=jt.getPrimaries(jt.workingColorSpace),pt=R.colorSpace===ai?null:jt.getPrimaries(R.colorSpace),St=R.colorSpace===ai||It===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Kt=R.isCompressedTexture||R.image[0].isCompressedTexture,dt=R.image[0]&&R.image[0].isDataTexture,Rt=[];for(let ut=0;ut<6;ut++)!Kt&&!dt?Rt[ut]=x(R.image[ut],!0,r.maxCubemapSize):Rt[ut]=dt?R.image[ut].image:R.image[ut],Rt[ut]=Gt(R,Rt[ut]);let Ft=Rt[0],zt=s.convert(R.format,R.colorSpace),Pt=s.convert(R.type),$t=y(R.internalFormat,zt,Pt,R.colorSpace),Yt=R.isVideoTexture!==!0,he=lt.__version===void 0||at===!0,q=ht.dataReady,bt=C(R,Ft);ot(n.TEXTURE_CUBE_MAP,R);let st;if(Kt){Yt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,$t,Ft.width,Ft.height);for(let ut=0;ut<6;ut++){st=Rt[ut].mipmaps;for(let Et=0;Et<st.length;Et++){let wt=st[Et];R.format!==pn?zt!==null?Yt?q&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et,0,0,wt.width,wt.height,zt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et,$t,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et,0,0,wt.width,wt.height,zt,Pt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et,$t,wt.width,wt.height,0,zt,Pt,wt.data)}}}else{if(st=R.mipmaps,Yt&&he){st.length>0&&bt++;let ut=Ct(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,$t,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(dt){Yt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Rt[ut].width,Rt[ut].height,zt,Pt,Rt[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,$t,Rt[ut].width,Rt[ut].height,0,zt,Pt,Rt[ut].data);for(let Et=0;Et<st.length;Et++){let Xt=st[Et].image[ut].image;Yt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et+1,0,0,Xt.width,Xt.height,zt,Pt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et+1,$t,Xt.width,Xt.height,0,zt,Pt,Xt.data)}}else{Yt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,zt,Pt,Rt[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,$t,zt,Pt,Rt[ut]);for(let Et=0;Et<st.length;Et++){let wt=st[Et];Yt?q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et+1,0,0,zt,Pt,wt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Et+1,$t,zt,Pt,wt.image[ut])}}}f(R)&&d(n.TEXTURE_CUBE_MAP),lt.__version=ht.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function O(D,R,Q,at,ht,lt){let It=s.convert(Q.format,Q.colorSpace),pt=s.convert(Q.type),St=y(Q.internalFormat,It,pt,Q.colorSpace),Kt=i.get(R),dt=i.get(Q);if(dt.__renderTarget=R,!Kt.__hasExternalTextures){let Rt=Math.max(1,R.width>>lt),Ft=Math.max(1,R.height>>lt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,lt,St,Rt,Ft,R.depth,0,It,pt,null):e.texImage2D(ht,lt,St,Rt,Ft,0,It,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),_t(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,ht,dt.__webglTexture,0,xt(R)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,ht,dt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(D,R,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let at=R.depthTexture,ht=at&&at.isDepthTexture?at.type:null,lt=M(R.stencilBuffer,ht),It=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=xt(R);_t(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,lt,R.width,R.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,lt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,lt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,D)}else{let at=R.textures;for(let ht=0;ht<at.length;ht++){let lt=at[ht],It=s.convert(lt.format,lt.colorSpace),pt=s.convert(lt.type),St=y(lt.internalFormat,It,pt,lt.colorSpace),Kt=xt(R);Q&&_t(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,St,R.width,R.height):_t(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,St,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,St,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function z(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=i.get(R.depthTexture);at.__renderTarget=R,(!at.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);let ht=at.__webglTexture,lt=xt(R);if(R.depthTexture.format===sr)_t(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(R.depthTexture.format===fr)_t(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function K(D){let R=i.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),at){let ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,at.removeEventListener("dispose",ht)};at.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=at}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");z(R.__webglFramebuffer,D)}else if(Q){R.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[at]),R.__webglDepthbuffer[at]===void 0)R.__webglDepthbuffer[at]=n.createRenderbuffer(),G(R.__webglDepthbuffer[at],D,!1);else{let ht=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=R.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),G(R.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(D,R,Q){let at=i.get(D);R!==void 0&&O(at.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&K(D)}function vt(D){let R=D.texture,Q=i.get(D),at=i.get(R);D.addEventListener("dispose",T);let ht=D.textures,lt=D.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=R.version,o.memory.textures++),lt){Q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer[pt]=[];for(let St=0;St<R.mipmaps.length;St++)Q.__webglFramebuffer[pt][St]=n.createFramebuffer()}else Q.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)Q.__webglFramebuffer[pt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(It)for(let pt=0,St=ht.length;pt<St;pt++){let Kt=i.get(ht[pt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&_t(D)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pt=0;pt<ht.length;pt++){let St=ht[pt];Q.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[pt]);let Kt=s.convert(St.format,St.colorSpace),dt=s.convert(St.type),Rt=y(St.internalFormat,Kt,dt,St.colorSpace,D.isXRRenderTarget===!0),Ft=xt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Rt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),G(Q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),ot(n.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps&&R.mipmaps.length>0)for(let St=0;St<R.mipmaps.length;St++)O(Q.__webglFramebuffer[pt][St],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else O(Q.__webglFramebuffer[pt],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);f(R)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let pt=0,St=ht.length;pt<St;pt++){let Kt=ht[pt],dt=i.get(Kt);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),ot(n.TEXTURE_2D,Kt),O(Q.__webglFramebuffer,D,Kt,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),f(Kt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,at.__webglTexture),ot(pt,R),R.mipmaps&&R.mipmaps.length>0)for(let St=0;St<R.mipmaps.length;St++)O(Q.__webglFramebuffer[St],D,R,n.COLOR_ATTACHMENT0,pt,St);else O(Q.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,pt,0);f(R)&&d(pt),e.unbindTexture()}D.depthBuffer&&K(D)}function yt(D){let R=D.textures;for(let Q=0,at=R.length;Q<at;Q++){let ht=R[Q];if(f(ht)){let lt=S(D),It=i.get(ht).__webglTexture;e.bindTexture(lt,It),d(lt),e.unbindTexture()}}}let F=[],k=[];function kt(D){if(D.samples>0){if(_t(D)===!1){let R=D.textures,Q=D.width,at=D.height,ht=n.COLOR_BUFFER_BIT,lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(D),pt=R.length>1;if(pt)for(let St=0;St<R.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let St=0;St<R.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[St]);let Kt=i.get(R[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,Q,at,0,0,Q,at,ht,n.NEAREST),l===!0&&(F.length=0,k.length=0,F.push(n.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.resolveDepthBuffer===!1&&(F.push(lt),k.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let St=0;St<R.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,It.__webglColorRenderbuffer[St]);let Kt=i.get(R[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function xt(D){return Math.min(r.maxSamples,D.samples)}function _t(D){let R=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(D){let R=o.render.frame;p.get(D)!==R&&(p.set(D,R),D.update())}function Gt(D,R){let Q=D.colorSpace,at=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==xr&&Q!==ai&&(jt.getTransfer(Q)===le?(at!==pn||ht!==De)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),R}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=ct,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=O,this.useMultisampledRTT=_t}function cx(n,t){function e(i,r=ai){let s,o=jt.getTransfer(r);if(i===De)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.BYTE;if(i===wh)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===Eh)return n.ALPHA;if(i===Ah)return n.RGB;if(i===pn)return n.RGBA;if(i===Ch)return n.LUMINANCE;if(i===Rh)return n.LUMINANCE_ALPHA;if(i===sr)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===co)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===Vs||i===Hs||i===Gs||i===Ws)if(o===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ws)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===Ra||i===Pa||i===Ia)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ca)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ia)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===La||i===Da||i===Ua)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===La||i===Da)return o===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ua)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ka||i===Na||i===Fa||i===Oa||i===za||i===Ba||i===Va||i===Ha||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===Za)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ka)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===za)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ba)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Va)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ha)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ya)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Za)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xs||i===Ja||i===$a)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Xs)return o===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ja)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Ka||i===ja||i===Qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ka)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gl=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ir=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hx={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),d=this._getHandJoint(c,x);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let p=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=p.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&h>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Ee,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:ux,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yl=class extends ui{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,p=null,u=null,h=null,m=null,g=null,x=new xl,f=e.getContextAttributes(),d=null,S=null,y=[],M=[],C=new ee,A=null,T=new Ae;T.viewport=new Qt;let v=new Ae;v.viewport=new Qt;let _=[T,v],w=new gl,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=y[J];return j===void 0&&(j=new Gr,y[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=y[J];return j===void 0&&(j=new Gr,y[J]=j),j.getGripSpace()},this.getHand=function(J){let j=y[J];return j===void 0&&(j=new Gr,y[J]=j),j.getHandSpace()};function L(J){let j=M.indexOf(J.inputSource);if(j===-1)return;let O=y[j];O!==void 0&&(O.update(J.inputSource,J.frame,c||o),O.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let J=0;J<y.length;J++){let j=M[J];j!==null&&(M[J]=null,y[J].disconnect(j))}E=null,I=null,x.reset(),t.setRenderTarget(d),m=null,h=null,u=null,r=null,S=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),f.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),r.renderState.layers===void 0){let j={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,j),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Hn(m.framebufferWidth,m.framebufferHeight,{format:pn,type:De,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let j=null,O=null,G=null;f.depth&&(G=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=f.stencil?fr:sr,O=f.stencil?ur:Ri);let z={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:s};u=new XRWebGLBinding(r,e),h=u.createProjectionLayer(z),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Hn(h.textureWidth,h.textureHeight,{format:pn,type:De,depthTexture:new so(h.textureWidth,h.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ft.setContext(r),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(J){for(let j=0;j<J.removed.length;j++){let O=J.removed[j],G=M.indexOf(O);G>=0&&(M[G]=null,y[G].disconnect(O))}for(let j=0;j<J.added.length;j++){let O=J.added[j],G=M.indexOf(O);if(G===-1){for(let K=0;K<y.length;K++)if(K>=M.length){M.push(O),G=K;break}else if(M[K]===null){M[K]=O,G=K;break}if(G===-1)break}let z=y[G];z&&z.connect(O)}}let B=new et,X=new et;function H(J,j,O){B.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(O.matrixWorld);let G=B.distanceTo(X),z=j.projectionMatrix.elements,K=O.projectionMatrix.elements,ct=z[14]/(z[10]-1),vt=z[14]/(z[10]+1),yt=(z[9]+1)/z[5],F=(z[9]-1)/z[5],k=(z[8]-1)/z[0],kt=(K[8]+1)/K[0],xt=ct*k,_t=ct*kt,gt=G/(-k+kt),Gt=gt*-k;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Gt),J.translateZ(gt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),z[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ct=ct+gt,D=vt+gt,R=xt-Gt,Q=_t+(G-Gt),at=yt*vt/D*Ct,ht=F*vt/D*Ct;J.projectionMatrix.makePerspective(R,Q,at,ht,Ct,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function V(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let j=J.near,O=J.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(O=x.depthFar)),w.near=v.near=T.near=j,w.far=v.far=T.far=O,(E!==w.near||I!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,I=w.far),T.layers.mask=J.layers.mask|2,v.layers.mask=J.layers.mask|4,w.layers.mask=T.layers.mask|v.layers.mask;let G=J.parent,z=w.cameras;V(w,G);for(let K=0;K<z.length;K++)V(z[K],G);z.length===2?H(w,T,v):w.projectionMatrix.copy(T.projectionMatrix),Y(J,w,G)};function Y(J,j,O){O===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(O.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=el*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let tt=null;function ot(J,j){if(p=j.getViewerPose(c||o),g=j,p!==null){let O=p.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let G=!1;O.length!==w.cameras.length&&(w.cameras.length=0,G=!0);for(let K=0;K<O.length;K++){let ct=O[K],vt=null;if(m!==null)vt=m.getViewport(ct);else{let F=u.getViewSubImage(h,ct);vt=F.viewport,K===0&&(t.setRenderTargetTextures(S,F.colorTexture,h.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(S))}let yt=_[K];yt===void 0&&(yt=new Ae,yt.layers.enable(K),yt.viewport=new Qt,_[K]=yt),yt.matrix.fromArray(ct.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(ct.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(vt.x,vt.y,vt.width,vt.height),K===0&&(w.matrix.copy(yt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),G===!0&&w.cameras.push(yt)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")){let K=u.getDepthInformation(O[0]);K&&K.isValid&&K.texture&&x.init(t,K,r.renderState)}}for(let O=0;O<y.length;O++){let G=M[O],z=y[O];G!==null&&z!==void 0&&z.update(G,j,c||o)}tt&&tt(J,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let ft=new kh;ft.setAnimationLoop(ot),this.setAnimationLoop=function(J){tt=J},this.dispose=function(){}}},Si=new Gn,dx=new Me;function px(n,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Uh(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function r(f,d,S,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(f,d):d.isMeshToonMaterial?(s(f,d),u(f,d)):d.isMeshPhongMaterial?(s(f,d),p(f,d)):d.isMeshStandardMaterial?(s(f,d),h(f,d),d.isMeshPhysicalMaterial&&m(f,d,M)):d.isMeshMatcapMaterial?(s(f,d),g(f,d)):d.isMeshDepthMaterial?s(f,d):d.isMeshDistanceMaterial?(s(f,d),x(f,d)):d.isMeshNormalMaterial?s(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&a(f,d)):d.isPointsMaterial?l(f,d,S,y):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Ge&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Ge&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let S=t.get(d),y=S.envMap,M=S.envMapRotation;y&&(f.envMap.value=y,Si.copy(M),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),f.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Si)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function a(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,S,y){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*S,f.scale.value=y*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function p(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,S){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function x(f,d){let S=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mx(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let M=y.program;i.uniformBlockBinding(S,M)}function c(S,y){let M=r[S.id];M===void 0&&(g(S),M=p(S),r[S.id]=M,S.addEventListener("dispose",f));let C=y.program;i.updateUBOMapping(S,C);let A=t.render.frame;s[S.id]!==A&&(h(S),s[S.id]=A)}function p(S){let y=u();S.__bindingPointIndex=y;let M=n.createBuffer(),C=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let y=r[S.id],M=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,T=M.length;A<T;A++){let v=Array.isArray(M[A])?M[A]:[M[A]];for(let _=0,w=v.length;_<w;_++){let E=v[_];if(m(E,A,_,C)===!0){let I=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],N=0;for(let W=0;W<L.length;W++){let B=L[W],X=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+N,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,y,M,C){let A=S.value,T=y+"_"+M;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{let v=C[T];if(typeof A=="number"||typeof A=="boolean"){if(v!==A)return C[T]=A,!0}else if(v.equals(A)===!1)return v.copy(A),!0}return!1}function g(S){let y=S.uniforms,M=0,C=16;for(let T=0,v=y.length;T<v;T++){let _=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,E=_.length;w<E;w++){let I=_[w],L=Array.isArray(I.value)?I.value:[I.value];for(let N=0,W=L.length;N<W;N++){let B=L[N],X=x(B),H=M%C,V=H%X.boundary,Y=H+V;M+=V,Y!==0&&C-Y<X.storage&&(M+=C-Y),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=X.storage}}}let A=M%C;return A>0&&(M+=C-A),S.__size=M,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function f(S){let y=S.target;y.removeEventListener("dispose",f);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var oo=class{constructor(t={}){let{canvas:e=vd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,d=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=ci,this.toneMappingExposure=1;let M=this,C=!1,A=0,T=0,v=null,_=-1,w=null,E=new Qt,I=new Qt,L=null,N=new se(0),W=0,B=e.width,X=e.height,H=1,V=null,Y=null,tt=new Qt(0,0,B,X),ot=new Qt(0,0,B,X),ft=!1,J=new io,j=!1,O=!1,G=new Me,z=new Me,K=new et,ct=new Qt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function F(){return v===null?H:1}let k=i;function kt(P,Z){return e.getContext(P,Z)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let Z="webgl2";if(k=kt(Z,P),k===null)throw kt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let xt,_t,gt,Gt,Ct,D,R,Q,at,ht,lt,It,pt,St,Kt,dt,Rt,Ft,zt,Pt,$t,Yt,he,q;function bt(){xt=new Ig(k),xt.init(),Yt=new cx(k,xt),_t=new Tg(k,xt,t,Yt),gt=new ox(k,xt),_t.reverseDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),Gt=new Ug(k),Ct=new Y0,D=new lx(k,xt,gt,Ct,_t,Yt,Gt),R=new Ag(M),Q=new Pg(M),at=new Vd(k),he=new Sg(k,at),ht=new Lg(k,at,Gt,he),lt=new Ng(k,ht,at,Gt),zt=new kg(k,_t,D),dt=new Eg(Ct),It=new q0(M,R,Q,xt,_t,he,dt),pt=new px(M,Ct),St=new J0,Kt=new ex(xt),Ft=new bg(M,R,Q,gt,lt,m,l),Rt=new rx(M,lt,_t),q=new mx(k,Gt,_t,gt),Pt=new wg(k,xt,Gt),$t=new Dg(k,xt,Gt),Gt.programs=It.programs,M.capabilities=_t,M.extensions=xt,M.properties=Ct,M.renderLists=St,M.shadowMap=Rt,M.state=gt,M.info=Gt}bt();let st=new yl(M,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=xt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=xt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(B,X,!1))},this.getSize=function(P){return P.set(B,X)},this.setSize=function(P,Z,nt=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,X=Z,e.width=Math.floor(P*H),e.height=Math.floor(Z*H),nt===!0&&(e.style.width=P+"px",e.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(B*H,X*H).floor()},this.setDrawingBufferSize=function(P,Z,nt){B=P,X=Z,H=nt,e.width=Math.floor(P*nt),e.height=Math.floor(Z*nt),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(tt)},this.setViewport=function(P,Z,nt,it){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,Z,nt,it),gt.viewport(E.copy(tt).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(ot)},this.setScissor=function(P,Z,nt,it){P.isVector4?ot.set(P.x,P.y,P.z,P.w):ot.set(P,Z,nt,it),gt.scissor(I.copy(ot).multiplyScalar(H).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(P){gt.setScissorTest(ft=P)},this.setOpaqueSort=function(P){V=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(P=!0,Z=!0,nt=!0){let it=0;if(P){let $=!1;if(v!==null){let mt=v.texture.format;$=mt===Ul||mt===Dl||mt===Ll}if($){let mt=v.texture.type,Tt=mt===De||mt===Ri||mt===Wr||mt===ur||mt===Pl||mt===Il,Lt=Ft.getClearColor(),Dt=Ft.getClearAlpha(),Vt=Lt.r,qt=Lt.g,Ut=Lt.b;Tt?(g[0]=Vt,g[1]=qt,g[2]=Ut,g[3]=Dt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Vt,x[1]=qt,x[2]=Ut,x[3]=Dt,k.clearBufferiv(k.COLOR,0,x))}else it|=k.COLOR_BUFFER_BIT}Z&&(it|=k.DEPTH_BUFFER_BIT),nt&&(it|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),St.dispose(),Kt.dispose(),Ct.dispose(),R.dispose(),Q.dispose(),lt.dispose(),he.dispose(),q.dispose(),It.dispose(),st.dispose(),st.removeEventListener("sessionstart",uc),st.removeEventListener("sessionend",fc),xi.stop()};function ut(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let P=Gt.autoReset,Z=Rt.enabled,nt=Rt.autoUpdate,it=Rt.needsUpdate,$=Rt.type;bt(),Gt.autoReset=P,Rt.enabled=Z,Rt.autoUpdate=nt,Rt.needsUpdate=it,Rt.type=$}function wt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Xt(P){let Z=P.target;Z.removeEventListener("dispose",Xt),xe(Z)}function xe(P){Pe(P),Ct.remove(P)}function Pe(P){let Z=Ct.get(P).programs;Z!==void 0&&(Z.forEach(function(nt){It.releaseProgram(nt)}),P.isShaderMaterial&&It.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,nt,it,$,mt){Z===null&&(Z=vt);let Tt=$.isMesh&&$.matrixWorld.determinant()<0,Lt=Af(P,Z,nt,it,$);gt.setMaterial(it,Tt);let Dt=nt.index,Vt=1;if(it.wireframe===!0){if(Dt=ht.getWireframeAttribute(nt),Dt===void 0)return;Vt=2}let qt=nt.drawRange,Ut=nt.attributes.position,te=qt.start*Vt,ue=(qt.start+qt.count)*Vt;mt!==null&&(te=Math.max(te,mt.start*Vt),ue=Math.min(ue,(mt.start+mt.count)*Vt)),Dt!==null?(te=Math.max(te,0),ue=Math.min(ue,Dt.count)):Ut!=null&&(te=Math.max(te,0),ue=Math.min(ue,Ut.count));let de=ue-te;if(de<0||de===1/0)return;he.setup($,it,Lt,nt,Dt);let Be,ie=Pt;if(Dt!==null&&(Be=at.get(Dt),ie=$t,ie.setIndex(Be)),$.isMesh)it.wireframe===!0?(gt.setLineWidth(it.wireframeLinewidth*F()),ie.setMode(k.LINES)):ie.setMode(k.TRIANGLES);else if($.isLine){let Nt=it.linewidth;Nt===void 0&&(Nt=1),gt.setLineWidth(Nt*F()),$.isLineSegments?ie.setMode(k.LINES):$.isLineLoop?ie.setMode(k.LINE_LOOP):ie.setMode(k.LINE_STRIP)}else $.isPoints?ie.setMode(k.POINTS):$.isSprite&&ie.setMode(k.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Nt=$._multiDrawStarts,Cn=$._multiDrawCounts,re=$._multiDrawCount,hn=Dt?at.get(Dt).bytesPerElement:1,Vi=Ct.get(it).currentProgram.getUniforms();for(let Xe=0;Xe<re;Xe++)Vi.setValue(k,"_gl_DrawID",Xe),ie.render(Nt[Xe]/hn,Cn[Xe])}else if($.isInstancedMesh)ie.renderInstances(te,de,$.count);else if(nt.isInstancedBufferGeometry){let Nt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Cn=Math.min(nt.instanceCount,Nt);ie.renderInstances(te,de,Cn)}else ie.render(te,de)};function ae(P,Z,nt){P.transparent===!0&&P.side===Nn&&P.forceSinglePass===!1?(P.side=Ge,P.needsUpdate=!0,ys(P,Z,nt),P.side=hi,P.needsUpdate=!0,ys(P,Z,nt),P.side=Nn):ys(P,Z,nt)}this.compile=function(P,Z,nt=null){nt===null&&(nt=P),d=Kt.get(nt),d.init(Z),y.push(d),nt.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),P!==nt&&P.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let it=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let mt=$.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let Lt=mt[Tt];ae(Lt,nt,$),it.add(Lt)}else ae(mt,nt,$),it.add(mt)}),y.pop(),d=null,it},this.compileAsync=function(P,Z,nt=null){let it=this.compile(P,Z,nt);return new Promise($=>{function mt(){if(it.forEach(function(Tt){Ct.get(Tt).currentProgram.isReady()&&it.delete(Tt)}),it.size===0){$(P);return}setTimeout(mt,10)}xt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let cn=null;function An(P){cn&&cn(P)}function uc(){xi.stop()}function fc(){xi.start()}let xi=new kh;xi.setAnimationLoop(An),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(P){cn=P,st.setAnimationLoop(P),P===null?xi.stop():xi.start()},st.addEventListener("sessionstart",uc),st.addEventListener("sessionend",fc),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(Z),Z=st.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,Z,v),d=Kt.get(P,y.length),d.init(Z),y.push(d),z.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(z),O=this.localClippingEnabled,j=dt.init(this.clippingPlanes,O),f=St.get(P,S.length),f.init(),S.push(f),st.enabled===!0&&st.isPresenting===!0){let mt=M.xr.getDepthSensingMesh();mt!==null&&zo(mt,Z,-1/0,M.sortObjects)}zo(P,Z,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(V,Y),yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,yt&&Ft.addToRenderList(f,P),this.info.render.frame++,j===!0&&dt.beginShadows();let nt=d.state.shadowsArray;Rt.render(nt,P,Z),j===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=f.opaque,$=f.transmissive;if(d.setupLights(),Z.isArrayCamera){let mt=Z.cameras;if($.length>0)for(let Tt=0,Lt=mt.length;Tt<Lt;Tt++){let Dt=mt[Tt];pc(it,$,P,Dt)}yt&&Ft.render(P);for(let Tt=0,Lt=mt.length;Tt<Lt;Tt++){let Dt=mt[Tt];dc(f,P,Dt,Dt.viewport)}}else $.length>0&&pc(it,$,P,Z),yt&&Ft.render(P),dc(f,P,Z);v!==null&&(D.updateMultisampleRenderTarget(v),D.updateRenderTargetMipmap(v)),P.isScene===!0&&P.onAfterRender(M,P,Z),he.resetDefaultState(),_=-1,w=null,y.pop(),y.length>0?(d=y[y.length-1],j===!0&&dt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function zo(P,Z,nt,it){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){it&&ct.setFromMatrixPosition(P.matrixWorld).applyMatrix4(z);let Tt=lt.update(P),Lt=P.material;Lt.visible&&f.push(P,Tt,Lt,nt,ct.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){let Tt=lt.update(P),Lt=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ct.copy(P.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ct.copy(Tt.boundingSphere.center)),ct.applyMatrix4(P.matrixWorld).applyMatrix4(z)),Array.isArray(Lt)){let Dt=Tt.groups;for(let Vt=0,qt=Dt.length;Vt<qt;Vt++){let Ut=Dt[Vt],te=Lt[Ut.materialIndex];te&&te.visible&&f.push(P,Tt,te,nt,ct.z,Ut)}}else Lt.visible&&f.push(P,Tt,Lt,nt,ct.z,null)}}let mt=P.children;for(let Tt=0,Lt=mt.length;Tt<Lt;Tt++)zo(mt[Tt],Z,nt,it)}function dc(P,Z,nt,it){let $=P.opaque,mt=P.transmissive,Tt=P.transparent;d.setupLightsView(nt),j===!0&&dt.setGlobalState(M.clippingPlanes,nt),it&&gt.viewport(E.copy(it)),$.length>0&&xs($,Z,nt),mt.length>0&&xs(mt,Z,nt),Tt.length>0&&xs(Tt,Z,nt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function pc(P,Z,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new Hn(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Zr:De,minFilter:Fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let mt=d.state.transmissionRenderTarget[it.id],Tt=it.viewport||E;mt.setSize(Tt.z,Tt.w);let Lt=M.getRenderTarget();M.setRenderTarget(mt),M.getClearColor(N),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),yt&&Ft.render(nt);let Dt=M.toneMapping;M.toneMapping=ci;let Vt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),j===!0&&dt.setGlobalState(M.clippingPlanes,it),xs(P,nt,it),D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ut=0,te=Z.length;Ut<te;Ut++){let ue=Z[Ut],de=ue.object,Be=ue.geometry,ie=ue.material,Nt=ue.group;if(ie.side===Nn&&de.layers.test(it.layers)){let Cn=ie.side;ie.side=Ge,ie.needsUpdate=!0,mc(de,nt,it,Be,ie,Nt),ie.side=Cn,ie.needsUpdate=!0,qt=!0}}qt===!0&&(D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt))}M.setRenderTarget(Lt),M.setClearColor(N,W),Vt!==void 0&&(it.viewport=Vt),M.toneMapping=Dt}function xs(P,Z,nt){let it=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,mt=P.length;$<mt;$++){let Tt=P[$],Lt=Tt.object,Dt=Tt.geometry,Vt=it===null?Tt.material:it,qt=Tt.group;Lt.layers.test(nt.layers)&&mc(Lt,Z,nt,Dt,Vt,qt)}}function mc(P,Z,nt,it,$,mt){P.onBeforeRender(M,Z,nt,it,$,mt),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(M,Z,nt,it,P,mt),$.transparent===!0&&$.side===Nn&&$.forceSinglePass===!1?($.side=Ge,$.needsUpdate=!0,M.renderBufferDirect(nt,Z,it,$,P,mt),$.side=hi,$.needsUpdate=!0,M.renderBufferDirect(nt,Z,it,$,P,mt),$.side=Nn):M.renderBufferDirect(nt,Z,it,$,P,mt),P.onAfterRender(M,Z,nt,it,$,mt)}function ys(P,Z,nt){Z.isScene!==!0&&(Z=vt);let it=Ct.get(P),$=d.state.lights,mt=d.state.shadowsArray,Tt=$.state.version,Lt=It.getParameters(P,$.state,mt,Z,nt),Dt=It.getProgramCacheKey(Lt),Vt=it.programs;it.environment=P.isMeshStandardMaterial?Z.environment:null,it.fog=Z.fog,it.envMap=(P.isMeshStandardMaterial?Q:R).get(P.envMap||it.environment),it.envMapRotation=it.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",Xt),Vt=new Map,it.programs=Vt);let qt=Vt.get(Dt);if(qt!==void 0){if(it.currentProgram===qt&&it.lightsStateVersion===Tt)return xc(P,Lt),qt}else Lt.uniforms=It.getUniforms(P),P.onBeforeCompile(Lt,M),qt=It.acquireProgram(Lt,Dt),Vt.set(Dt,qt),it.uniforms=Lt.uniforms;let Ut=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=dt.uniform),xc(P,Lt),it.needsLights=Rf(P),it.lightsStateVersion=Tt,it.needsLights&&(Ut.ambientLightColor.value=$.state.ambient,Ut.lightProbe.value=$.state.probe,Ut.directionalLights.value=$.state.directional,Ut.directionalLightShadows.value=$.state.directionalShadow,Ut.spotLights.value=$.state.spot,Ut.spotLightShadows.value=$.state.spotShadow,Ut.rectAreaLights.value=$.state.rectArea,Ut.ltc_1.value=$.state.rectAreaLTC1,Ut.ltc_2.value=$.state.rectAreaLTC2,Ut.pointLights.value=$.state.point,Ut.pointLightShadows.value=$.state.pointShadow,Ut.hemisphereLights.value=$.state.hemi,Ut.directionalShadowMap.value=$.state.directionalShadowMap,Ut.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ut.spotShadowMap.value=$.state.spotShadowMap,Ut.spotLightMatrix.value=$.state.spotLightMatrix,Ut.spotLightMap.value=$.state.spotLightMap,Ut.pointShadowMap.value=$.state.pointShadowMap,Ut.pointShadowMatrix.value=$.state.pointShadowMatrix),it.currentProgram=qt,it.uniformsList=null,qt}function gc(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=ar.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function xc(P,Z){let nt=Ct.get(P);nt.outputColorSpace=Z.outputColorSpace,nt.batching=Z.batching,nt.batchingColor=Z.batchingColor,nt.instancing=Z.instancing,nt.instancingColor=Z.instancingColor,nt.instancingMorph=Z.instancingMorph,nt.skinning=Z.skinning,nt.morphTargets=Z.morphTargets,nt.morphNormals=Z.morphNormals,nt.morphColors=Z.morphColors,nt.morphTargetsCount=Z.morphTargetsCount,nt.numClippingPlanes=Z.numClippingPlanes,nt.numIntersection=Z.numClipIntersection,nt.vertexAlphas=Z.vertexAlphas,nt.vertexTangents=Z.vertexTangents,nt.toneMapping=Z.toneMapping}function Af(P,Z,nt,it,$){Z.isScene!==!0&&(Z=vt),D.resetTextureUnits();let mt=Z.fog,Tt=it.isMeshStandardMaterial?Z.environment:null,Lt=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:xr,Dt=(it.isMeshStandardMaterial?Q:R).get(it.envMap||Tt),Vt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,qt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ut=!!nt.morphAttributes.position,te=!!nt.morphAttributes.normal,ue=!!nt.morphAttributes.color,de=ci;it.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(de=M.toneMapping);let Be=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ie=Be!==void 0?Be.length:0,Nt=Ct.get(it),Cn=d.state.lights;if(j===!0&&(O===!0||P!==w)){let Qe=P===w&&it.id===_;dt.setState(it,P,Qe)}let re=!1;it.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Cn.state.version||Nt.outputColorSpace!==Lt||$.isBatchedMesh&&Nt.batching===!1||!$.isBatchedMesh&&Nt.batching===!0||$.isBatchedMesh&&Nt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Nt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Nt.instancing===!1||!$.isInstancedMesh&&Nt.instancing===!0||$.isSkinnedMesh&&Nt.skinning===!1||!$.isSkinnedMesh&&Nt.skinning===!0||$.isInstancedMesh&&Nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Nt.instancingMorph===!1&&$.morphTexture!==null||Nt.envMap!==Dt||it.fog===!0&&Nt.fog!==mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==dt.numPlanes||Nt.numIntersection!==dt.numIntersection)||Nt.vertexAlphas!==Vt||Nt.vertexTangents!==qt||Nt.morphTargets!==Ut||Nt.morphNormals!==te||Nt.morphColors!==ue||Nt.toneMapping!==de||Nt.morphTargetsCount!==ie)&&(re=!0):(re=!0,Nt.__version=it.version);let hn=Nt.currentProgram;re===!0&&(hn=ys(it,Z,$));let Vi=!1,Xe=!1,Ur=!1,pe=hn.getUniforms(),Mn=Nt.uniforms;if(gt.useProgram(hn.program)&&(Vi=!0,Xe=!0,Ur=!0),it.id!==_&&(_=it.id,Xe=!0),Vi||w!==P){gt.buffers.depth.getReversed()?(G.copy(P.projectionMatrix),Md(G),bd(G),pe.setValue(k,"projectionMatrix",G)):pe.setValue(k,"projectionMatrix",P.projectionMatrix),pe.setValue(k,"viewMatrix",P.matrixWorldInverse);let Qn=pe.map.cameraPosition;Qn!==void 0&&Qn.setValue(k,K.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&pe.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&pe.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,Xe=!0,Ur=!0)}if($.isSkinnedMesh){pe.setOptional(k,$,"bindMatrix"),pe.setOptional(k,$,"bindMatrixInverse");let Qe=$.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),pe.setValue(k,"boneTexture",Qe.boneTexture,D))}$.isBatchedMesh&&(pe.setOptional(k,$,"batchingTexture"),pe.setValue(k,"batchingTexture",$._matricesTexture,D),pe.setOptional(k,$,"batchingIdTexture"),pe.setValue(k,"batchingIdTexture",$._indirectTexture,D),pe.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(k,"batchingColorTexture",$._colorsTexture,D));let kr=nt.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&zt.update($,nt,hn),(Xe||Nt.receiveShadow!==$.receiveShadow)&&(Nt.receiveShadow=$.receiveShadow,pe.setValue(k,"receiveShadow",$.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Mn.envMap.value=Dt,Mn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Z.environment!==null&&(Mn.envMapIntensity.value=Z.environmentIntensity),Xe&&(pe.setValue(k,"toneMappingExposure",M.toneMappingExposure),Nt.needsLights&&Cf(Mn,Ur),mt&&it.fog===!0&&pt.refreshFogUniforms(Mn,mt),pt.refreshMaterialUniforms(Mn,it,H,X,d.state.transmissionRenderTarget[P.id]),ar.upload(k,gc(Nt),Mn,D)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ar.upload(k,gc(Nt),Mn,D),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&pe.setValue(k,"center",$.center),pe.setValue(k,"modelViewMatrix",$.modelViewMatrix),pe.setValue(k,"normalMatrix",$.normalMatrix),pe.setValue(k,"modelMatrix",$.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Qe=it.uniformsGroups;for(let Qn=0,ti=Qe.length;Qn<ti;Qn++){let yc=Qe[Qn];q.update(yc,hn),q.bind(yc,hn)}}return hn}function Cf(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function Rf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(P,Z,nt){Ct.get(P.texture).__webglTexture=Z,Ct.get(P.depthTexture).__webglTexture=nt;let it=Ct.get(P);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Z){let nt=Ct.get(P);nt.__webglFramebuffer=Z,nt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(P,Z=0,nt=0){v=P,A=Z,T=nt;let it=!0,$=null,mt=!1,Tt=!1;if(P){let Dt=Ct.get(P);if(Dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(k.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Dt.__hasExternalTextures)D.rebindTextures(P,Ct.get(P.texture).__webglTexture,Ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ut=P.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&Ct.has(Ut)&&(P.width!==Ut.image.width||P.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let Vt=P.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Tt=!0);let qt=Ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[Z])?$=qt[Z][nt]:$=qt[Z],mt=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?$=Ct.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[nt]:$=qt,E.copy(P.viewport),I.copy(P.scissor),L=P.scissorTest}else E.copy(tt).multiplyScalar(H).floor(),I.copy(ot).multiplyScalar(H).floor(),L=ft;if(gt.bindFramebuffer(k.FRAMEBUFFER,$)&&it&&gt.drawBuffers(P,$),gt.viewport(E),gt.scissor(I),gt.setScissorTest(L),mt){let Dt=Ct.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,nt)}else if(Tt){let Dt=Ct.get(P.texture),Vt=Z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.__webglTexture,nt||0,Vt)}_=-1},this.readRenderTargetPixels=function(P,Z,nt,it,$,mt,Tt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){gt.bindFramebuffer(k.FRAMEBUFFER,Lt);try{let Dt=P.texture,Vt=Dt.format,qt=Dt.type;if(!_t.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-it&&nt>=0&&nt<=P.height-$&&k.readPixels(Z,nt,it,$,Yt.convert(Vt),Yt.convert(qt),mt)}finally{let Dt=v!==null?Ct.get(v).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(P,Z,nt,it,$,mt,Tt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let Dt=P.texture,Vt=Dt.format,qt=Dt.type;if(!_t.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=P.width-it&&nt>=0&&nt<=P.height-$){gt.bindFramebuffer(k.FRAMEBUFFER,Lt);let Ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.bufferData(k.PIXEL_PACK_BUFFER,mt.byteLength,k.STREAM_READ),k.readPixels(Z,nt,it,$,Yt.convert(Vt),Yt.convert(qt),0);let te=v!==null?Ct.get(v).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,te);let ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _d(k,ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,mt),k.deleteBuffer(Ut),k.deleteSync(ue),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Z=null,nt=0){P.isTexture!==!0&&(Vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1]);let it=Math.pow(2,-nt),$=Math.floor(P.image.width*it),mt=Math.floor(P.image.height*it),Tt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;D.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,nt,0,0,Tt,Lt,$,mt),gt.unbindTexture()},this.copyTextureToTexture=function(P,Z,nt=null,it=null,$=0){P.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,P=arguments[1],Z=arguments[2],$=arguments[3]||0,nt=null);let mt,Tt,Lt,Dt,Vt,qt,Ut,te,ue,de=P.isCompressedTexture?P.mipmaps[$]:P.image;nt!==null?(mt=nt.max.x-nt.min.x,Tt=nt.max.y-nt.min.y,Lt=nt.isBox3?nt.max.z-nt.min.z:1,Dt=nt.min.x,Vt=nt.min.y,qt=nt.isBox3?nt.min.z:0):(mt=de.width,Tt=de.height,Lt=de.depth||1,Dt=0,Vt=0,qt=0),it!==null?(Ut=it.x,te=it.y,ue=it.z):(Ut=0,te=0,ue=0);let Be=Yt.convert(Z.format),ie=Yt.convert(Z.type),Nt;Z.isData3DTexture?(D.setTexture3D(Z,0),Nt=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(D.setTexture2DArray(Z,0),Nt=k.TEXTURE_2D_ARRAY):(D.setTexture2D(Z,0),Nt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let Cn=k.getParameter(k.UNPACK_ROW_LENGTH),re=k.getParameter(k.UNPACK_IMAGE_HEIGHT),hn=k.getParameter(k.UNPACK_SKIP_PIXELS),Vi=k.getParameter(k.UNPACK_SKIP_ROWS),Xe=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,de.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Vt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qt);let Ur=P.isDataArrayTexture||P.isData3DTexture,pe=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Mn=Ct.get(P),kr=Ct.get(Z),Qe=Ct.get(Mn.__renderTarget),Qn=Ct.get(kr.__renderTarget);gt.bindFramebuffer(k.READ_FRAMEBUFFER,Qe.__webglFramebuffer),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Lt;ti++)Ur&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(P).__webglTexture,$,qt+ti),P.isDepthTexture?(pe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(Z).__webglTexture,$,ue+ti),k.blitFramebuffer(Dt,Vt,mt,Tt,Ut,te,mt,Tt,k.DEPTH_BUFFER_BIT,k.NEAREST)):pe?k.copyTexSubImage3D(Nt,$,Ut,te,ue+ti,Dt,Vt,mt,Tt):k.copyTexSubImage2D(Nt,$,Ut,te,ue+ti,Dt,Vt,mt,Tt);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pe?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Nt,$,Ut,te,ue,mt,Tt,Lt,Be,ie,de.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,$,Ut,te,ue,mt,Tt,Lt,Be,de.data):k.texSubImage3D(Nt,$,Ut,te,ue,mt,Tt,Lt,Be,ie,de):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,$,Ut,te,mt,Tt,Be,ie,de.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,$,Ut,te,de.width,de.height,Be,de.data):k.texSubImage2D(k.TEXTURE_2D,$,Ut,te,mt,Tt,Be,ie,de);k.pixelStorei(k.UNPACK_ROW_LENGTH,Cn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),k.pixelStorei(k.UNPACK_SKIP_PIXELS,hn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Vi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe),$===0&&Z.generateMipmaps&&k.generateMipmap(Nt),gt.unbindTexture()},this.copyTextureToTexture3D=function(P,Z,nt=null,it=null,$=0){return P.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,P=arguments[2],Z=arguments[3],$=arguments[4]||0),Vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Z,nt,it,$)},this.initRenderTarget=function(P){Ct.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),gt.unbindTexture()},this.resetState=function(){A=0,T=0,v=null,gt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var di=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wn=class extends Ee{constructor(t=null,e=1,i=1,r,s,o,a,l,c=Ze,p=Ze,u,h){super(null,o,a,l,c,p,r,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends Ee{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};function Bs(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends gr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:s=t,a=2*e-i;break;case Tc:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=t,l=2*i-e;break;case Tc:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*p,this._offsetNext=o*p}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(i-e)/(r-e),x=g*g,f=x*g,d=-h*f+2*h*x-h*g,S=(1+h)*f+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-m)*f+(1.5+m)*x+.5*g,M=m*f-m*x;for(let C=0;C!==a;++C)s[C]=d*o[p+C]+S*o[c+C]+y*o[l+C]+M*o[u+C];return s}},_l=class extends gr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=(i-e)/(r-e),u=1-p;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*p;return s}},Ml=class extends gr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&gx(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Vo,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,h=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[h+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,h=o*i;for(let m=0;m!==i;++m)e[h+m]=e[u+m]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=tl;var Li=class extends yn{constructor(t,e,i){super(t,e,i)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=qs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends yn{};bl.prototype.ValueTypeName="color";var Sl=class extends yn{};Sl.prototype.ValueTypeName="number";var wl=class extends gr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let p=c+a;c!==p;c+=4)fi.slerpFlat(s,0,o,c-a,o,c,l);return s}},ao=class extends yn{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends yn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=qs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends yn{};Tl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(p){a++,s===!1&&r.onStart!==void 0&&r.onStart(p,o,a),s=!0},this.itemEnd=function(p){o++,r.onProgress!==void 0&&r.onProgress(p,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,u){return c.push(p,u),this},this.removeHandler=function(p){let u=c.indexOf(p);return u!==-1&&c.splice(u,2),this},this.getHandler=function(p){for(let u=0,h=c.length;u<h;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(p))return g}return null}}},xx=new El,Al=class{constructor(t){this.manager=t!==void 0?t:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nl="\\[\\]\\.:\\/",yx=new RegExp("["+Nl+"]","g"),Fl="[^"+Nl+"]",vx="[^"+Nl.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Fl),Mx=/(WCOD+)?/.source.replace("WCOD",vx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),wx=new RegExp("^"+_x+Mx+bx+Sx+"$"),Tx=["material","materials","bones","map"],Cl=class{constructor(t,e,i){let r=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Tx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Cl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ex=["#f0cb68","#48c5a5","#ed8063","#ae98eb","#a3cd63","#ed92bd","#73b7ee","#f5a354"];function Bh(n,t){let e={rings:[]},i=[[],[],[]],r=[],s=t.map(([p,u,h])=>({code:p,name:u,color:p==="ATA"?"#f5f8ff":Ex[h],rings:[]})),o=0;for(;o<n.byteLength;){let p=n.getUint16(o,!0),u=p&32767,h=n.getUint8(o+2),m=new Float32Array(h*2),g=n.getInt32(o+3,!0),x=n.getInt32(o+7,!0);o+=11;let f=g,d=x,S=g,y=x;for(let C=0;C<h;C++)C&&(g+=n.getInt16(o,!0),x+=n.getInt16(o+2,!0),o+=4),m[2*C]=g/1e4,m[2*C+1]=x/1e4,f=Math.min(f,g),d=Math.min(d,x),S=Math.max(S,g),y=Math.max(y,x);let M={x:(f+S)/2e4,y:(d+y)/2e4,rx:(S-f)/2e4,ry:(y-d)/2e4,points:m};if(u<3)i[u].push(M);else{if(p&32768){let A=u===32767?e:s[u-3],T={owner:A,minX:180,maxX:-180,minY:90,maxY:-90,parts:[]};A.rings.push(T),r.push(T)}let C=r.at(-1);C.minX=Math.min(C.minX,f/1e4),C.maxX=Math.max(C.maxX,S/1e4),C.minY=Math.min(C.minY,d/1e4),C.maxY=Math.max(C.maxY,y/1e4),C.parts.push(M)}}let a=Array.from({length:180},()=>[]);for(let p of r)for(let u=Math.max(0,Math.floor(p.minY+90));u<=Math.min(179,Math.floor(p.maxY+90));u++)a[u].push(p);function l(p,u){p=((p+180)%360+360)%360-180;let h=new Set;for(let m of a[Math.floor(u+90)]||[]){if(u<m.minY||u>m.maxY||p<m.minX||p>m.maxX)continue;let g=!1;for(let x of m.parts){if(Math.abs(u-x.y)>x.ry+1e-5||p>x.x+x.rx+1e-5)continue;let f=x.points;for(let d=2;d<f.length;d+=2){let S=f[d-2],y=f[d-1],M=f[d+1];y>u!=M>u&&p<S+(u-y)*(f[d]-S)/(M-y)&&(g=!g)}}g&&(h.has(m.owner)?h.delete(m.owner):h.add(m.owner))}return h.has(e)?null:h.values().next().value||null}let c=new Map(s.map(p=>[p.code,p]));return{lines:i,countries:s,countryAt:l,countriesByCode:c,lakes:e}}function fo(n,t,e,i=!1){let{lon:r,lat:s,rx:o,ry:a,global:l}=e,c=n.canvas.width,p=n.canvas.height,u=c/(2*o),h=p/(2*a),m=p*.5+s*h,g=!1;n.beginPath();for(let x of t.rings)if(!(x.minY>s+a||x.maxY<s-a))for(let f of l?[0]:[0,-360,360]){if(x.minX+f>r+o||x.maxX+f<r-o)continue;g=!0;let d=c*.5+(f-r)*u,S=x.parts[0].points;n.moveTo(S[0]*u+d,m-S[1]*h);for(let y of x.parts){let M=y.points;if(Math.abs(y.y-s)>y.ry+a||Math.abs(y.x+f-r)>y.rx+o)n.lineTo(M[M.length-2]*u+d,m-M[M.length-1]*h);else for(let C=2;C<M.length;C+=2)n.lineTo(M[C]*u+d,m-M[C+1]*h)}n.closePath()}if(g)if(i){n.lineJoin="round";for(let[x,f]of[[l?22:14,45],[l?13:9,88],[l?6:4,154]])n.strokeStyle="rgb(0,"+f+",0)",n.lineWidth=x,n.stroke();n.fillStyle="#ff0000",n.fill("evenodd"),n.strokeStyle="#0000ff",n.lineWidth=l?1.95:1.65,n.stroke()}else n.fillStyle=t.color,n.fill("evenodd")}var Ax=Math.PI/180,po=`
uniform sampler2D climateTex;
uniform bool zonesOn,climateOn;
uniform vec3 climateKey[31];
vec3 geoTint(vec3 col,vec2 ll){
 if(!zonesOn&&!climateOn)return col;
 float lat=abs(ll.y);
 float light=.7+.53*dot(col,vec3(.26,.6,.14));
 if(zonesOn){
    vec3 band=lat<23.44?vec3(1.,.60,.23):lat<66.56?vec3(.30,.83,.58):vec3(.57,.84,1.);
    col=mix(col,band*light,climateOn?.15:.43);
 }
 if(climateOn){
    int k=clamp(int(texture2D(climateTex,vec2(ll.x/360.+.5,.5-ll.y/180.)).r*255.+.5),0,30);
    if(k>0)col=mix(col,climateKey[k]*light,.78);
 }
 if(zonesOn){
    float dp=max(fwidth(ll.y),.00001);
    float edge=min(abs(lat-23.44),abs(lat-66.56));
    col=mix(col,vec3(1.,.96,.7),.9*(1.-smoothstep(.52,1.25,edge/dp)));
    col=mix(col,vec3(1.,.92,.73),.68*(1.-smoothstep(.25,1.,lat/dp)));
 }
 return col;
}
uniform sampler2D egyptMap;
uniform vec4 egyptBounds;
vec3 canalPhoto(vec3 col,vec2 ll,float weight){
 vec2 p=(ll-egyptBounds.xy)*egyptBounds.zw*vec2(1.,-1.);
 vec2 edge=min(p,1.-p);
 float alpha=smoothstep(0.,.095,min(edge.x,edge.y));
 vec2 sx=dFdx(p),sy=dFdy(p);
 vec3 result=col;
 if(alpha>0.&&weight>0.)result=mix(col,textureGrad(egyptMap,p,sx,sy).rgb,alpha*weight);
 return result;
}
uniform sampler2D borderMap,politicalMap,worldLines,worldColors,focusMap;
uniform vec4 borderBox;
uniform bool bordersOn,focusOn,dashesOn;
uniform float tintStrength;
struct Atlas {
 vec4 line;
 vec4 paint;
 vec3 focus;
};
Atlas atlasInk(vec2 lonlat){
 vec2 delta=lonlat-borderBox.xy;
 delta.x-=360.*floor(delta.x/360.+.5);
 vec2 rel=delta*borderBox.zw,localUV=vec2(.5+rel.x,.5-rel.y);
 vec2 worldUV=vec2(.5+lonlat.x/360.,.5-lonlat.y/180.);
 float weight=1.-smoothstep(.442,.498,max(abs(rel.x),abs(rel.y)));
 bool global=borderBox.z<.00278;
 if(global)weight=1.;
 vec2 dx=dFdx(lonlat),dy=dFdy(lonlat);
 dx.x-=360.*round(dx.x/360.);dy.x-=360.*round(dy.x/360.);
 vec2 stepUV=borderBox.zw*vec2(1.,-1.);
 vec2 sx=dx*stepUV,sy=dy*stepUV;
 vec4 line=textureGrad(borderMap,localUV,sx,sy);
 vec4 paint=textureGrad(politicalMap,localUV,sx,sy);
 if(weight<1.){
   vec2 ds=vec2(1./360.,-1./180.);
   line=mix(textureGrad(worldLines,worldUV,dx*ds,dy*ds),line,weight);
   paint=mix(textureGrad(worldColors,worldUV,dx*ds,dy*ds),paint,weight);
 }
 vec3 focus=vec3(0.);
 if(focusOn){
   focus=textureGrad(focusMap,localUV,sx,sy).rgb*weight;
   if(abs(lonlat.x)>179.975)focus.b=0.;
 }
 return Atlas(line,paint,focus);
}
vec3 atlasLinework(vec3 col,Atlas ink){
 float land=ink.paint.a;
 vec3 color=ink.paint.rgb/max(.02,land);
 float shade=clamp(.68+.60*dot(col,vec3(.27,.57,.16)),.66,1.15);
 vec3 printColor=color*shade;
 float amount=tintStrength;
 if(focusOn&&tintStrength>0.){
   amount=mix(amount*.75,max(amount,.85),ink.focus.r);
   col*=1.-.11*land*(1.-ink.focus.r);
 }
 col=mix(col,printColor,land*amount);
 if(focusOn)col=mix(col,vec3(.36,.98,.9),ink.focus.g*.62*(1.-land));
 if(bordersOn){
   float r=ink.line.r,g=ink.line.g,b=ink.line.b;
   float coast=smoothstep(.035,.33,b);
   col=mix(col,vec3(.025,.105,.17),coast*.94);
   col=mix(col,vec3(.69,.95,1.),smoothstep(.38,.89,b)*.96);
   float border=max(r,g);
   col=mix(col,vec3(.036,.082,.12),smoothstep(.03,.30,border)*.97);
   col=mix(col,vec3(1.,.965,.78),smoothstep(.37,.86,r));
   col=mix(col,vec3(1.,.36,.19),smoothstep(.25,.75,g));
 }
 if(dashesOn){
   float mark=1.-ink.line.a;
   col=mix(col,vec3(.022,.074,.123),smoothstep(.03,.32,mark)*.95);
   col=mix(col,vec3(1.,.815,.38),smoothstep(.34,.78,mark));
 }
 if(focusOn)col=mix(col,vec3(.77,1.,.93),smoothstep(.20,.92,ink.focus.b)*.93);
 return col;
}
`;async function Vh(n){let t=document.getElementById("boundaryData"),e=atob(t.textContent),i=new Uint8Array(e.length);t.remove();for(let y=0;y<e.length;y++)i[y]=e.charCodeAt(y);let r=new DataView(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=JSON.parse(document.getElementById("polityData").textContent),{lines:o,countries:a,countryAt:l,countriesByCode:c,lakes:p}=Bh(r,s.list),u=[...s.dashes.south,s.dashes.east];Object.assign(n,{countryAt:l,countriesByCode:c,exclaves:s.labels,dashes:u});let h={borderMap:{value:null},politicalMap:{value:null},worldColors:{value:null},worldLines:{value:null},focusMap:{value:null},borderBox:{value:new Qt},bordersOn:{value:!1},dashesOn:{value:!1},focusOn:{value:!1},tintStrength:{value:0}};Object.assign(n.u,h),Object.assign(n.closeup.u,h);function m(y,M,C=!1,A=!1){let T=document.createElement("canvas");T.width=y,T.height=M;let v=new mr(T);return v.flipY=!1,v.generateMipmaps=!0,v.minFilter=Fn,A&&(v.wrapS=mn),C&&(v.premultiplyAlpha=!0),{tex:v,ctx:T.getContext("2d",{alpha:!0}),w:y,h:M}}function g(y,M,C=!1){return{w:y,h:M,global:C,line:m(y,M,!1,C),areas:m(y,M,!0,C)}}function x(y,M,C,A,T){Object.assign(y,{lon:M,lat:C,rx:A,ry:T});let{w:v,h:_,global:w}=y,E=y.line.ctx,I=y.areas.ctx;I.clearRect(0,0,v,_);for(let B of a)fo(I,B,y);I.globalCompositeOperation="destination-out",fo(I,p,y),I.globalCompositeOperation="source-over";let L=v/(2*A),N=_/(2*T);E.globalCompositeOperation="source-over",E.fillStyle="black",E.fillRect(0,0,v,_),E.lineJoin="round",E.lineCap="round";function W(B){E.beginPath();for(let X of o[B]){if(Math.abs(X.y-C)>X.ry+T)continue;let H=w?0:360*Math.round((M-X.x)/360);if(Math.abs(X.x+H-M)>X.rx+A)continue;let V=X.points,Y=v*.5+(H-M)*L,tt=_*.5+C*N;E.moveTo(V[0]*L+Y,tt-V[1]*N);for(let ot=2;ot<V.length;ot+=2)E.lineTo(V[ot]*L+Y,tt-V[ot+1]*N)}}E.globalCompositeOperation="lighter";for(let B of[2,0,1])W(B),E.setLineDash(B===1?[8,5]:[]),E.lineWidth=B===2?w?2.85:3.2:w?4.4:4.6,E.strokeStyle=["#4d0000","#004d00","#00004d"][B],E.stroke(),E.lineWidth=B===2?w?1.08:1.24:w?2.05:2.1,E.strokeStyle=["#ff0000","#00ff00","#0000ff"][B],E.stroke();E.setLineDash([]),E.globalCompositeOperation="destination-out",E.beginPath();for(let B of u){let X=v*.5+(360*Math.round((M-B[0][0])/360)-M)*L,H=_*.5+C*N;B.forEach(([V,Y],tt)=>tt?E.lineTo(X+V*L,H-Y*N):E.moveTo(X+V*L,H-Y*N))}E.lineWidth=w?5.8:6.3,E.strokeStyle="rgba(0,0,0,.33)",E.stroke(),E.lineWidth=w?3:3.35,E.strokeStyle="#000",E.stroke(),E.globalCompositeOperation="source-over",y.line.tex.needsUpdate=y.areas.tex.needsUpdate=!0,y.version=(y.version||0)+1}let f=null,d=null,S=null;n.updateBoundaries=()=>{let{s:y}=n;h.bordersOn.value=y.borders,h.dashesOn.value=y.seaDashes;let M=n.local?Math.min(.46,n.closeup.range/340):Math.min(1,44/y.zoom+.16);if(h.tintStrength.value=y.political?y.tint/100*M*(y.sailing?.77:1):0,h.focusOn.value=!!y.picked&&(y.borders||y.political)&&!y.sailing&&!y.learning,!y.borders&&!y.seaDashes&&!y.political&&!n.local&&y.zoom<=1.5){h.borderBox.value.set(0,0,1/360,1/180),h.borderMap.value=h.worldLines.value,h.politicalMap.value=h.worldColors.value;return}f||(f=g(4096,2048,!0),x(f,0,0,180,90),h.worldLines.value=f.line.tex,h.worldColors.value=f.areas.tex);let C=f,A=n.ppd,T=y.flat?1:Math.max(.2,Math.cos(y.lat*Ax));if(A>=16&&T*A>7){let v=2**(Math.round(Math.log2(A/18)*2)*.5),_=Math.min(180,Math.max(62,n.w/31)/v/T),w=Math.max(54,n.h/31)/v;(!d||Math.abs(d.lat-y.lat)>w*.2||Math.abs(d.lon-y.lon)>_*.18||d.level!==v||Math.abs(d.rx/_-1)>.16||d.ry!==w)&&(!y.travel||d?.level===v||!d)&&(d||(d=g(2304,2048)),x(d,y.lon,y.lat,_,w),d.level=v),d&&Math.abs(d.lat-y.lat)<d.ry*.32&&Math.abs(d.lon-y.lon)<d.rx*.3&&Math.abs(Math.log2(d.level/v))<=.66&&(C=d)}if(h.borderBox.value.set(C.lon,C.lat,.5/C.rx,.5/C.ry),h.borderMap.value=C.line.tex,h.politicalMap.value=C.areas.tex,h.focusOn.value){if(S||(S=m(2048,1280)),S.owner!==y.picked||S.buf!==C||S.version!==C.version){let v=S.ctx;v.fillStyle="black",v.fillRect(0,0,S.w,S.h),fo(v,y.picked,C,!0),S.tex.needsUpdate=!0,Object.assign(S,{owner:y.picked,buf:C,version:C.version})}h.focusMap.value=S.tex}}}function Sn(n,t){this.x=n,this.y=t}Sn.prototype={clone(){return new Sn(this.x,this.y)},add(n){return this.clone()._add(n)},sub(n){return this.clone()._sub(n)},multByPoint(n){return this.clone()._multByPoint(n)},divByPoint(n){return this.clone()._divByPoint(n)},mult(n){return this.clone()._mult(n)},div(n){return this.clone()._div(n)},rotate(n){return this.clone()._rotate(n)},rotateAround(n,t){return this.clone()._rotateAround(n,t)},matMult(n){return this.clone()._matMult(n)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(n){return this.x===n.x&&this.y===n.y},dist(n){return Math.sqrt(this.distSqr(n))},distSqr(n){let t=n.x-this.x,e=n.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(n){return Math.atan2(this.y-n.y,this.x-n.x)},angleWith(n){return this.angleWithSep(n.x,n.y)},angleWithSep(n,t){return Math.atan2(this.x*t-this.y*n,this.x*n+this.y*t)},_matMult(n){let t=n[0]*this.x+n[1]*this.y,e=n[2]*this.x+n[3]*this.y;return this.x=t,this.y=e,this},_add(n){return this.x+=n.x,this.y+=n.y,this},_sub(n){return this.x-=n.x,this.y-=n.y,this},_mult(n){return this.x*=n,this.y*=n,this},_div(n){return this.x/=n,this.y/=n,this},_multByPoint(n){return this.x*=n.x,this.y*=n.y,this},_divByPoint(n){return this.x/=n.x,this.y/=n.y,this},_unit(){return this._div(this.mag()),this},_perp(){let n=this.y;return this.y=this.x,this.x=-n,this},_rotate(n){let t=Math.cos(n),e=Math.sin(n),i=t*this.x-e*this.y,r=e*this.x+t*this.y;return this.x=i,this.y=r,this},_rotateAround(n,t){let e=Math.cos(n),i=Math.sin(n),r=t.x+e*(this.x-t.x)-i*(this.y-t.y),s=t.y+i*(this.x-t.x)+e*(this.y-t.y);return this.x=r,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Sn};Sn.convert=function(n){if(n instanceof Sn)return n;if(Array.isArray(n))return new Sn(+n[0],+n[1]);if(n.x!==void 0&&n.y!==void 0)return new Sn(+n.x,+n.y);throw new Error("Expected [x, y] or {x, y} point format")};var mo=class{constructor(t,e,i,r,s){this.properties={},this.extent=i,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=r,this._values=s,t.readFields(Cx,this,e)}loadGeometry(){let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,i=[],r,s=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();s=c&7,o=c>>3}if(o--,s===1||s===2)a+=t.readSVarint(),l+=t.readSVarint(),s===1&&(r&&i.push(r),r=[]),r&&r.push(new Sn(a,l));else if(s===7)r&&r.push(r[0].clone());else throw new Error(`unknown command ${s}`)}return r&&i.push(r),i}bbox(){let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,i=1,r=0,s=0,o=0,a=1/0,l=-1/0,c=1/0,p=-1/0;for(;t.pos<e;){if(r<=0){let u=t.readVarint();i=u&7,r=u>>3}if(r--,i===1||i===2)s+=t.readSVarint(),o+=t.readSVarint(),s<a&&(a=s),s>l&&(l=s),o<c&&(c=o),o>p&&(p=o);else if(i!==7)throw new Error(`unknown command ${i}`)}return[a,c,l,p]}toGeoJSON(t,e,i){let r=this.extent*Math.pow(2,i),s=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(h){return[(h.x+s)*360/r-180,360/Math.PI*Math.atan(Math.exp((1-(h.y+o)*2/r)*Math.PI))-90]}function c(h){return h.map(l)}let p;if(this.type===1){let h=[];for(let g of a)h.push(g[0]);let m=c(h);p=h.length===1?{type:"Point",coordinates:m[0]}:{type:"MultiPoint",coordinates:m}}else if(this.type===2){let h=a.map(c);p=h.length===1?{type:"LineString",coordinates:h[0]}:{type:"MultiLineString",coordinates:h}}else if(this.type===3){let h=Px(a),m=[];for(let g of h)m.push(g.map(c));p=m.length===1?{type:"Polygon",coordinates:m[0]}:{type:"MultiPolygon",coordinates:m}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:p,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};mo.types=["Unknown","Point","LineString","Polygon"];function Cx(n,t,e){n===1?t.id=e.readVarint():n===2?Rx(e,t):n===3?t.type=e.readVarint():n===4&&(t._geometry=e.pos)}function Rx(n,t){let e=n.readVarint()+n.pos;for(;n.pos<e;){let i=t._keys[n.readVarint()],r=t._values[n.readVarint()];t.properties[i]=r}}function Px(n){let t=n.length;if(t<=1)return[n];let e=[],i,r;for(let s=0;s<t;s++){let o=Ix(n[s]);o!==0&&(r===void 0&&(r=o<0),r===o<0?(i&&e.push(i),i=[n[s]]):i&&i.push(n[s]))}return i&&e.push(i),e}function Ix(n){let t=0;for(let e=0,i=n.length,r=i-1,s,o;e<i;r=e++)s=n[e],o=n[r],t+=(o.x-s.x)*(s.y+o.y);return t}var Ol=class{constructor(t,e){this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],t.readFields(Lx,this,e),this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new mo(this._pbf,e,this.extent,this._keys,this._values)}};function Lx(n,t,e){n===15?t.version=e.readVarint():n===1?t.name=e.readString():n===5?t.extent=e.readVarint():n===2?t._features.push(e.pos):n===3?t._keys.push(e.readString()):n===4&&t._values.push(Dx(e))}function Dx(n){let t=null,e=n.readVarint()+n.pos;for(;n.pos<e;){let i=n.readVarint()>>3;t=i===1?n.readString():i===2?n.readFloat():i===3?n.readDouble():i===4?n.readVarint64():i===5?n.readVarint():i===6?n.readSVarint():i===7?n.readBoolean():null}if(t==null)throw new Error("unknown feature value");return t}var go=class{constructor(t,e){this.layers=t.readFields(Ux,{},e)}};function Ux(n,t,e){if(n===3){let i=new Ol(e,e.readVarint()+e.pos);i.length&&(t[i.name]=i)}}var Hh=23283064365386963e-26,kx=12,Gh=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),zl=0,xo=1,$r=2,yo=5,Kr=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,i=this.length){for(;this.pos<i;){let r=this.readVarint(),s=r>>3,o=this.pos;this.type=r&7,t(s,e,this),this.pos===o&&this.skip(r)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,i,r;return r=e[this.pos++],i=r&127,r<128||(r=e[this.pos++],i|=(r&127)<<7,r<128)||(r=e[this.pos++],i|=(r&127)<<14,r<128)||(r=e[this.pos++],i|=(r&127)<<21,r<128)?i:(r=e[this.pos],i|=(r&15)<<28,Nx(i,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=kx&&Gh?Gh.decode(this.buf.subarray(e,t)):Jx(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let i=this.readPackedEnd();for(;this.pos<i;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===$r?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===zl)for(;this.buf[this.pos++]>127;);else if(e===$r)this.pos=this.readVarint()+this.pos;else if(e===yo)this.pos+=4;else if(e===xo)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let i=new Uint8Array(e);i.set(this.buf),this.buf=i,this.dataView=new DataView(i.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*Hh),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*Hh),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){Fx(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=$x(this.buf,t,this.pos);let i=this.pos-e;i>=128&&Wh(e,i,this),this.pos=e-1,this.writeVarint(i),this.pos+=i}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let i=0;i<e;i++)this.buf[this.pos++]=t[i]}writeRawMessage(t,e){this.pos++;let i=this.pos;t(e,this);let r=this.pos-i;r>=128&&Wh(i,r,this),this.pos=i-1,this.writeVarint(r),this.pos+=r}writeMessage(t,e,i){this.writeTag(t,$r),this.writeRawMessage(e,i)}writePackedVarint(t,e){e.length&&this.writeMessage(t,Bx,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,Vx,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,Wx,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,Hx,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,Gx,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,Xx,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,qx,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,Yx,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,Zx,e)}writeBytesField(t,e){this.writeTag(t,$r),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,yo),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,yo),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,xo),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,xo),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,zl),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,zl),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,$r),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,yo),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,xo),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function Nx(n,t,e){let i=e.buf,r,s;if(s=i[e.pos++],r=(s&112)>>4,s<128||(s=i[e.pos++],r|=(s&127)<<3,s<128)||(s=i[e.pos++],r|=(s&127)<<10,s<128)||(s=i[e.pos++],r|=(s&127)<<17,s<128)||(s=i[e.pos++],r|=(s&127)<<24,s<128)||(s=i[e.pos++],r|=(s&1)<<31,s<128))return _r(n,r,t);throw new Error("Expected varint not more than 10 bytes")}function _r(n,t,e){return e?t*4294967296+(n>>>0):(t>>>0)*4294967296+(n>>>0)}function Fx(n,t){let e,i;if(n>=0?(e=n%4294967296|0,i=n/4294967296|0):(e=~(-n%4294967296),i=~(-n/4294967296),e^4294967295?e=e+1|0:(e=0,i=i+1|0)),n>=18446744073709552e3||n<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),Ox(e,i,t),zx(i,t)}function Ox(n,t,e){e.buf[e.pos++]=n&127|128,n>>>=7,e.buf[e.pos++]=n&127|128,n>>>=7,e.buf[e.pos++]=n&127|128,n>>>=7,e.buf[e.pos++]=n&127|128,n>>>=7,e.buf[e.pos]=n&127}function zx(n,t){let e=(n&7)<<4;t.buf[t.pos++]|=e|((n>>>=3)?128:0),n&&(t.buf[t.pos++]=n&127|((n>>>=7)?128:0),n&&(t.buf[t.pos++]=n&127|((n>>>=7)?128:0),n&&(t.buf[t.pos++]=n&127|((n>>>=7)?128:0),n&&(t.buf[t.pos++]=n&127|((n>>>=7)?128:0),n&&(t.buf[t.pos++]=n&127)))))}function Wh(n,t,e){let i=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(i);for(let r=e.pos-1;r>=n;r--)e.buf[r+i]=e.buf[r]}function Bx(n,t){for(let e=0;e<n.length;e++)t.writeVarint(n[e])}function Vx(n,t){for(let e=0;e<n.length;e++)t.writeSVarint(n[e])}function Hx(n,t){for(let e=0;e<n.length;e++)t.writeFloat(n[e])}function Gx(n,t){for(let e=0;e<n.length;e++)t.writeDouble(n[e])}function Wx(n,t){for(let e=0;e<n.length;e++)t.writeBoolean(n[e])}function Xx(n,t){for(let e=0;e<n.length;e++)t.writeFixed32(n[e])}function qx(n,t){for(let e=0;e<n.length;e++)t.writeSFixed32(n[e])}function Yx(n,t){for(let e=0;e<n.length;e++)t.writeFixed64(n[e])}function Zx(n,t){for(let e=0;e<n.length;e++)t.writeSFixed64(n[e])}function Jx(n,t,e){let i="",r=t;for(;r<e;){let s=n[r],o=null,a=s>239?4:s>223?3:s>191?2:1;if(r+a>e)break;let l,c,p;a===1?s<128&&(o=s):a===2?(l=n[r+1],(l&192)===128&&(o=(s&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=n[r+1],c=n[r+2],(l&192)===128&&(c&192)===128&&(o=(s&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=n[r+1],c=n[r+2],p=n[r+3],(l&192)===128&&(c&192)===128&&(p&192)===128&&(o=(s&15)<<18|(l&63)<<12|(c&63)<<6|p&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,i+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),i+=String.fromCharCode(o),r+=a}return i}function $x(n,t,e){for(let i=0,r,s;i<t.length;i++){if(r=t.charCodeAt(i),r>55295&&r<57344)if(s)if(r<56320){n[e++]=239,n[e++]=191,n[e++]=189,s=r;continue}else r=s-55296<<10|r-56320|65536,s=null;else{r>56319||i+1===t.length?(n[e++]=239,n[e++]=191,n[e++]=189):s=r;continue}else s&&(n[e++]=239,n[e++]=191,n[e++]=189,s=null);r<128?n[e++]=r:(r<2048?n[e++]=r>>6|192:(r<65536?n[e++]=r>>12|224:(n[e++]=r>>18|240,n[e++]=r>>12&63|128),n[e++]=r>>6&63|128),n[e++]=r&63|128)}return e}var Bl=Math.PI/180,Kx=n=>.5-Math.asinh(Math.tan(Bl*n))/(2*Math.PI),jx=n=>Math.atan(Math.sinh((.5-n)*2*Math.PI))/Bl,Xh=n=>n-Math.round(n),bo=`
uniform sampler2D regionPhoto,regionWater;
uniform bool showRiverInk;
uniform vec4 photoFrame,waterFrame;
vec4 regionalTile(sampler2D tex,vec4 frame,vec2 geo){
  if(frame.z<=0.)return vec4(0.);
  vec2 delta=vec2(fract((geo.x-frame.x)/360.+.5)-.5,.5-asinh(tan(radians(clamp(geo.y,-85.,85.))))/6.28318530718-frame.y);
  vec2 st=delta*frame.zw+.5;
  vec2 edge=min(st,1.-st);
  float blend=smoothstep(0.,.065,min(edge.x,edge.y));
  vec4 c=texture(tex,st);
  c.a*=blend;
  return c;
}
vec3 regionalSurface(vec3 color,vec2 geo,float shade,float oceanMix){
 vec4 photo=regionalTile(regionPhoto,photoFrame,geo);
 vec3 image=pow(photo.rgb,vec3(.82)) * vec3(1.05,1.04,1.005);
 float land=smoothstep(.021,.105,max(photo.r,max(photo.g,photo.b)));
 color=mix(color,image*clamp(shade,.58,1.26),photo.a*land*mix(.92,.10,oceanMix));
 if(!showRiverInk)return color;
 vec4 line=regionalTile(regionWater,waterFrame,geo);
 return mix(color,line.rgb,line.a);
}
`,pi=new Map,vo;async function Qx(){return vo||(vo=fetch("https://tiles.openfreemap.org/planet",{credentials:"omit",signal:AbortSignal.timeout(9e3)}).then(n=>n.json()).then(n=>{let t=n.tiles[0];if(!t.startsWith("https://tiles.openfreemap.org/planet/"))throw Error("\u5730\u56FE\u670D\u52A1\u5730\u5740\u5DF2\u53D8\u66F4");return t}).catch(n=>{throw vo=null,n})),vo}async function ty(n,t,e,i,r){let s=[n,t,e,i].join("/");if(pi.has(s)){let c=pi.get(s);return pi.delete(s),pi.set(s,c),c}let o=n?(await Qx()).replace("{z}",t).replace("{x}",e).replace("{y}",i):"https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/"+t+"/"+i+"/"+e+".jpg",a=await fetch(o,{credentials:"omit",signal:AbortSignal.any([r,AbortSignal.timeout(12e3)])});if(!a.ok)throw Error(String(a.status));let l=await a.blob();if(l.size<10)throw Error("empty");return pi.set(s,l),pi.size>128&&pi.delete(pi.keys().next().value),l}function ey(n,t,e,i,r,s,o,a,l){let c=new go(new Kr(new Uint8Array(t))).layers,p=2**e;n.save(),n.translate(s*a,o*a),n.beginPath(),n.rect(0,0,a,a),n.clip(),n.lineCap=n.lineJoin="round";for(let u of["water","waterway","water_name","mountain_peak","place"]){let h=c[u];if(!h)continue;let m=a/h.extent;for(let g=0;g<h.length;g++){let x=h.feature(g),f=x.properties,d=f.class,S=f["name:zh-Hans"]||f["name:zh"]||f.name||f["name:en"];if(d==="ocean"||d==="sea"||u==="place"&&!["town","city","village","suburb","hamlet"].includes(d)||u!=="water"&&u!=="waterway"&&!S)continue;let y=x.loadGeometry();if(u==="water"||u==="waterway"){let v=u==="water"&&x.type===3;if(!v&&x.type!==2)continue;n.beginPath();for(let _ of y){for(let w=0;w<_.length;w++){let E=_[w].x*m,I=_[w].y*m;w===0?n.moveTo(E,I):n.lineTo(E,I)}v&&n.closePath()}if(v)n.fillStyle=d==="river"?"#147caad9":"#137fb3bc",n.fill("evenodd");else{let _=d==="river"?2.65:d==="canal"?1.9:1.1;n.lineWidth=_+1.4,n.strokeStyle="#04385388",n.stroke(),n.lineWidth=_,n.strokeStyle=d==="river"?"#5adefff2":"#66cdedbb",n.stroke()}}if(!S||u==="water"||S.length>38)continue;let M=y.reduce((v,_)=>v.length>_.length?v:_,[]),C=M[Math.floor(M.length/2)];if(!C||C.x<0||C.x>=h.extent||C.y<0||C.y>=h.extent)continue;let A=u==="mountain_peak"?"peak":u==="place"?"town":u==="waterway"||d==="river"?"river":"lake",T=A==="river"&&d==="river"?0:A==="lake"?1:A==="peak"?2:A==="town"?4:3;l.push({name:S,type:A,importance:T,lon:(i+C.x/h.extent)/p*360-180,lat:jx((r+C.y/h.extent)/p),elevation:+f.ele||0})}}n.restore()}var _o=class{constructor(t,e){this.e=t,this.vector=e,this.tex={value:null},this.frame={value:new Qt(0,0,0,0)},this.names=[],this.id=""}cancel(){this.request?.abort(),this.request=null,clearTimeout(this.timer),this.id="",this.loading=!1}update(t,e){let{s:i}=this.e,r=this.frame.value;if(!t){this.cancel(),r.z=0,this.active=!1;return}let s=i.lon/360+.5,o=Kx(i.lat),a=Math.floor(Math.log2(360*e/256)),l=Math.max(6,Math.min(14,a-(this.vector?1:0))),c=2**l,p=this.vector?4:this.e.w>1780?8:6,u=this.vector?4:6,h=Math.round(s*c),m=Math.max(u/2,Math.min(c-u/2,Math.round(o*c))),g=this.rect;if(this.active=!!g&&Math.abs(g.z-l)<=1&&Math.abs(Xh(s-g.x))*g.n<p*.43&&Math.abs(o-g.y)*g.n<u*.43,this.active?r.set(g.x*360-180,g.y,g.n/g.cols,g.n/g.rows):r.z=0,i.travel||this.e.inFlight){this.cancel();return}let x=[l,h,m].join("/");if(this.id!==x){if(this.active&&this.complete&&p===g.cols&&l===g.z&&Math.abs(Xh(s-g.x))*c<.7&&Math.abs(o-g.y)*c<.7){this.cancel();return}this.cancel(),this.id=x,this.loading=!0,this.failed=!1,this.timer=setTimeout(()=>this.start(l,c,h,m,p,u),360)}}async start(t,e,i,r,s,o){let a=this.request=new AbortController,l=a.signal,c=this.vector?512:256,p=document.createElement("canvas");p.width=s*c,p.height=o*c;let u=p.getContext("2d"),h=[],m=[];for(let y=0;y<o;y++)for(let M=0;M<s;M++)m.push({x:M,y,r:Math.hypot(M-s/2+.5,y-o/2+.5)});m.sort((y,M)=>y.r-M.r);let g=0,x=0,f=!1,d=()=>{if(!l.aborted){if(!f){let y=new mr(p);y.flipY=!1,y.anisotropy=2,this.tex.value?.dispose(),this.tex.value=y,this.names=h,this.rect={x:i/e,y:r/e,n:e,z:t,cols:s,rows:o},this.complete=!1,f=!0}this.tex.value.needsUpdate=!0,this.e.needsFrame=!0}},S=async()=>{for(;m.length&&!l.aborted;){let{x:y,y:M}=m.shift(),C=(i+y-s/2+e)%e,A=r+M-o/2;try{let T=await ty(this.vector,t,C,A,l);if(l.aborted)return;if(this.vector)ey(u,await T.arrayBuffer(),t,C,A,y,M,c,h);else{let v=await createImageBitmap(T);u.drawImage(v,y*c,M*c,c,c),v.close()}g++,(g===4||g===12||g===24)&&d()}catch{x++,!g&&x>=5&&(m.length=0)}}};await Promise.all(Array.from({length:this.vector?4:6},S)),!l.aborted&&(g&&d(),this.loading=!1,this.failed=!g,this.complete=g===s*o,this.e.needsFrame=!0)}},Mo=class{constructor(t){this.e=t,this.photo=new _o(t,!1),this.water=new _o(t,!0);let e={showRiverInk:{value:!0},regionPhoto:this.photo.tex,regionWater:this.water.tex,photoFrame:this.photo.frame,waterFrame:this.water.frame};Object.assign(t.u,e),Object.assign(t.closeup.u,e),window.addEventListener("online",()=>{this.photo.cancel(),this.water.cancel(),this.e.needsFrame=!0})}update(){let t=this.e,e=t.s,i=t.ppd*(e.flat?1:Math.max(.13,Math.cos(e.lat*Bl))),r=navigator.onLine&&e.detailOnline&&!e.sailing&&!e.learning&&!e.dry&&Math.abs(e.lat)<84.8&&(t.local||t.ppd>58);this.photo.update(r&&e.aerial,i),t.u.showRiverInk.value=e.hydrology,this.water.update(r&&(e.hydrology||e.names),i);let s=document.getElementById("regionCredit"),o=!!this.photo.active,a=!!this.water.active;s.hidden===(o||a)&&(s.hidden=!o&&!a),s.children[0].hidden===o&&(s.children[0].hidden=!o),s.children[1].hidden===a&&(s.children[1].hidden=!a);let l=document.getElementById("regionStatus"),c=navigator.onLine?this.water.loading||this.photo.loading?"\u6B63\u5728\u8F7D\u5165\u533A\u57DF\u7EC6\u8282":a||o?"\u5DF2\u8F7D\u5165"+[o?"\u536B\u661F\u5F71\u50CF":"",a?e.hydrology?"\u533A\u57DF\u6C34\u7CFB":"\u533A\u57DF\u5730\u540D":""].filter(Boolean).join(" \xB7 "):r?"\u6682\u672A\u8F7D\u5165 \xB7 \u663E\u793A\u5185\u7F6E\u5E95\u56FE":"\u653E\u5927\u540E\u663E\u793A\u536B\u661F\u5F71\u50CF\u3001\u7EC6\u5C0F\u6CB3\u6E56\u548C\u9644\u8FD1\u5730\u540D\u3002":"\u79BB\u7EBF \xB7 \u4F7F\u7528\u5185\u7F6E\u6C34\u7CFB\u548C\u5730\u5F62";l.textContent!==c&&(l.textContent=c)}};var Mr=n=>document.getElementById(n),ny=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],qh=n=>ny[(Math.round(n/45)+16)%8],Yh=n=>Math.round(n).toLocaleString("zh-CN")+" m";function Vl(n){return n.closeup.range*Math.min(.7,.82*n.w/2/n.focal)}function Zh(n,t,e){let i=Mr("sectionChart"),r=Mr("profileCanvas"),s=Mr("profile"),o=r.getContext("2d"),a=()=>{t.section=!t.section,t.track=.5,e()};return Mr("closeChart").onclick=s.onclick=a,r.onpointermove=l=>{let c=r.getBoundingClientRect();t.track=Math.max(0,Math.min(1,(l.clientX-c.left-51)/(c.width-62))),e()},r.onpointerleave=()=>{t.track=.5,e()},()=>{let l=n.local&&t.section;if(s.setAttribute("aria-pressed",!!l),i.hidden=!l,document.body.classList.toggle("sectionOn",!!l),!l)return;let c=r.clientWidth,p=r.clientHeight,u=n.dpr;if(!c||!p)return;(r.width!==Math.round(c*u)||r.height!==Math.round(p*u))&&(r.width=Math.round(c*u),r.height=Math.round(p*u)),o.setTransform(u,0,0,u,0,0),o.clearRect(0,0,c,p);let h=n.closeup,m=t.bearing*Math.PI/180,g=Vl(n),x=Math.min(600,Math.max(150,Math.ceil(c/2)*2)),f=[],d=1/0,S=-1/0;for(let I=0;I<=x;I++){let L=(I/x*2-1)*g,N=h.height(t.lon+L*Math.cos(m)/h.kx,t.lat-L*Math.sin(m)/h.ky);t.dry||(N=Math.max(N,0)),d=Math.min(N,d),S=Math.max(N,S),f.push(N)}let y=Math.round(t.track*x);Mr("lineHeight").textContent="\u7EA6 "+Yh(f[y]),Mr("lineDelta").textContent="\u9AD8\u5DEE "+Yh(S-d);let M=51,C=c-11,A=12,T=p-23,v=Math.max(2,S-d),_=I=>M+(C-M)*I/x,w=I=>T-(T-A)*((I-d)/v);o.lineWidth=1,o.font='11px "Segoe UI","Microsoft YaHei",sans-serif',o.textBaseline="middle",o.textAlign="right";for(let I=0;I<3;I++){let L=I/2,N=A+L*(T-A);o.fillStyle="#c3d5e0",o.fillText(Math.round(d+v*(1-L))+" m",M-8,N),o.strokeStyle="#b6d5e339",o.beginPath(),o.moveTo(M,N),o.lineTo(C,N),o.stroke()}let E=o.createLinearGradient(0,A,0,T);E.addColorStop(0,"#ffcc7675"),E.addColorStop(1,"#ffcc7608"),o.beginPath(),o.moveTo(M,T),f.forEach((I,L)=>o.lineTo(_(L),w(I))),o.lineTo(C,T),o.closePath(),o.fillStyle=E,o.fill(),o.beginPath(),f.forEach((I,L)=>o.lineTo(_(L),w(I))),o.lineWidth=1.6,o.strokeStyle="#ffda91",o.stroke(),o.fillStyle="#cadbe6",o.textAlign="left",o.fillText(qh(t.bearing-90),M,p-8),o.textAlign="center",o.fillText("\u6C34\u5E73\u8DDD\u79BB "+(g*2).toFixed(2)+" km",_(x/2),p-8),o.textAlign="right",o.fillText(qh(t.bearing+90),C,p-8),o.lineWidth=1,o.strokeStyle="#a5ffdfbb",o.beginPath(),o.moveTo(_(y),5),o.lineTo(_(y),T),o.stroke(),o.beginPath(),o.arc(_(y),w(f[y]),4,0,Math.PI*2),o.fillStyle="#9cffe0",o.fill(),o.strokeStyle="#142a38",o.stroke()}}var Hl=Math.PI/180,Gl=n=>n-360*Math.round(n/360),So=n=>.5-Math.asinh(Math.tan(Hl*n))/(2*Math.PI),$h=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function Wl(n,t){let e=new Uint8Array(t.length*2);for(let r=0;r<t.length;r++){let s=Math.round(t[r])+16e3;e[r*2]=s>>>8,e[r*2+1]=s&255}let i=new Wn(e,n.w,n.h,Ui,De);return Object.assign(i,{minFilter:Ce,magFilter:Ce,needsUpdate:!0}),n.z=t,n.tex=i,n}async function iy(n){let t=atob(document.getElementById("d-"+n.id).textContent),e=new Uint8Array(t.length);for(let s=0;s<e.length;s++)e[s]=t.charCodeAt(s);let i=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Int16Array(await new Response(i).arrayBuffer());if(r.length!==n.w*n.h)throw Error("\u5C71\u533A\u9AD8\u7A0B\u7F51\u683C\u5C3A\u5BF8\u4E0D\u7B26");for(let s=0;s<r.length;s+=n.w)for(let o=s+1;o<s+n.w;o++)r[o]+=r[o-1];return Wl(n,r)}function wo(n,t,e){let i=.5+Gl(t-n.lon)/n.span,r=.5+(n.merc?(So(e)-n.cy)*360/n.span:(n.lat-e)/n.span);return[i,r]}function Xn(n,t,e){if(!n)return 0;let[i,r]=wo(n,t,e);return $h(Math.min(i,r,1-i,1-r)/.095)}function ry(n,t,e,i){if(!n?.z)return i;let[r,s]=wo(n,t,e),o=$h(Math.min(r,s,1-r,1-s)/.095);if(o===0)return i;let a=Math.max(0,Math.min(n.w-1.001,r*n.w-.5)),l=Math.max(0,Math.min(n.h-1.001,s*n.h-.5)),c=Math.floor(a),p=Math.floor(l),u=c+p*n.w,h=a-c,m=l-p,g=n.z,x=u+n.w,f=(g[u]*(1-h)+g[u+1]*h)*(1-m)+(g[x]*(1-h)+g[x+1]*h)*m;return n.island&&f<=0?i:i*(1-o)+o*f}var br=new Map;async function sy(n,t,e,i){let r=2**n,s=[n,(t%r+r)%r,e].join("/");if(br.has(s))return br.get(s);let o;for(let a of["https://s3.amazonaws.com/elevation-tiles-prod","https://elevation-tiles-prod.s3.amazonaws.com"]){if(i.aborted)throw i.reason;try{let l=await fetch(a+"/terrarium/"+s+".png",{signal:AbortSignal.any([i,AbortSignal.timeout(8500)]),credentials:"omit",referrerPolicy:"no-referrer"});if(!l.ok)throw Error("HTTP "+l.status);let c=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),p=new OffscreenCanvas(256,256),u=p.getContext("2d",{willReadFrequently:!0});u.drawImage(c,0,0),c.close();let h=u.getImageData(0,0,256,256).data,m=new Int16Array(65536);for(let g=0;g<65536;g++)m[g]=h[4*g]*256+h[4*g+1]-32768+(h[4*g+2]>>7);return br.set(s,m),br.size>128&&br.delete(br.keys().next().value),m}catch(l){o=l}}throw o}async function Jh(n,t,e,i,r){let s=2**n,o=Array.from({length:16},(p,u)=>u).sort((p,u)=>Math.hypot(p%4-1.5,Math.floor(p/4)-1.5)-Math.hypot(u%4-1.5,Math.floor(u/4)-1.5)),a=new Int16Array(1024*1024),l=0,c=async()=>{for(;o.length;){let p=o.shift(),u=p%4,h=Math.floor(p/4),m=await sy(n,t+u-2,e+h-2,i.signal);for(let g=0;g<256;g++)a.set(m.subarray(g*256,g*256+256),(h*256+g)*1024+u*256);r(++l)}};return await Promise.all(Array.from({length:6},c)),Wl({w:1024,h:1024,lon:t/s*360-180,cy:e/s,span:1440/s,merc:!0,level:n},a)}var To=class{constructor(t){this.e=t,this.sites=JSON.parse(document.getElementById("patches").textContent);for(let e of this.sites)e.span=e.step*e.w,e.region&&(e.region.span=e.region.w*e.region.step);this.fallback=Wl({w:1,h:1,lon:0,lat:0,span:1},[0]),this.loading="",this.online=!1}invalidate(){this.e.needsFrame=!0}lazy(t){if(!t||t.promise)return;let e=document.getElementById("sat-"+t.id);if(e&&!t.image){let i=new Image;i.src="data:image/jpeg;base64,"+e.textContent,i.decode().then(()=>{let r=new Ee(i);r.flipY=!1,r.anisotropy=4,r.needsUpdate=!0,t.image=r,this.invalidate()}).catch(()=>{})}t.promise=iy(t).then(()=>this.invalidate()).catch(i=>{console.error(i),t.error=!0,this.invalidate()})}at(t,e){return this.sites.find(i=>Xn(i,t,e)>.1)}update(t,e){let i=this.site;this.site=this.sites.find(u=>u.island?Xn(u,t.lon,t.lat)>0:Math.abs(Gl(t.lon-u.lon))<1.6&&Math.abs(t.lat-u.lat)<1.6),i!==this.site&&(this.lazy(this.site),this.lazy(this.site?.region)),this.hi=this.site?.tex?this.site:null,this.mid=this.site?.region?.tex?this.site.region:null,this.hi&&(this.hi.usage=performance.now());let r=this.sites.filter(u=>u.tex);if(r.length>2){let u=r.filter(h=>h!==this.site).sort((h,m)=>(h.usage??1/0)-(m.usage??1/0))[0];for(let h of[u,u.region])h?.tex&&(h.tex.dispose(),h.tex=null,h.z=null,h.promise=null)}let s=Xn(this.site,t.lon,t.lat)>.88;if(!this.online||!navigator.onLine||s||Math.abs(t.lat)>84.9||t.travel||e>530)this.bgAbort?.abort(),this.bgIntent="",this.cancel();else{let u=Math.max(6,Math.min(12,Math.round(Math.log2(40075*Math.cos(t.lat*Hl)/Math.max(6.6,e*.65))))),h=2**u,m=Math.round((t.lon+180)/360*h),g=Math.max(2,Math.min(h-2,Math.round(So(t.lat)*h)));this.remote?.level===u&&Xn(this.remote,t.lon,t.lat)>.995&&Math.abs(wo(this.remote,t.lon,t.lat)[0]-.5)<.29&&Math.abs(wo(this.remote,t.lon,t.lat)[1]-.5)<.29?this.cancel():this.schedule(u,m,g)}!s&&this.online&&navigator.onLine&&!t.travel&&this.remote?.level>=9&&!this.mid&&Xn(this.remote,t.lon,t.lat)>.9&&this.surroundings(t.lon,t.lat,this.remote.level-3);let o=this.hi,a=this.mid,l=this.online?this.remote:null,c=Xn(o,t.lon,t.lat)>.5;this.layers=[a||(this.online?this.background:null),l,o],this.actual=c?o:Xn(l,t.lon,t.lat)>.5?l:Xn(a,t.lon,t.lat)>.5?a:null,this.resolution=this.actual?.merc?40075017*Math.cos(t.lat*Hl)/(256*2**this.actual.level):this.actual?this.actual.step*111195:4890;let p=this.resolution>1100?(this.resolution/1e3).toFixed(1)+" km":Math.round(this.resolution)+" m";this.source=c||this.actual===a&&a?"Copernicus  \xB7  "+p:this.actual===l&&l?"AWS \u5730\u5F62  \xB7  "+p:"\u5168\u7403\u5E95\u56FE  \xB7  4.9 km",s&&!this.hi?this.source="\u6B63\u5728\u89E3\u538B\u672C\u5730\u5730\u5F62":this.loading&&!c?this.source+="  /  "+this.loading:this.error&&this.online&&!s?this.source+="  /  \u8FDE\u63A5\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":!this.actual&&(!this.online||!navigator.onLine)&&(this.source+="  /  \u79BB\u7EBF")}cancel(){clearTimeout(this.timer),this.abort?.abort(),this.abort=null,this.intent="",this.loading=""}surroundings(t,e,i){if(this.background?.level===i&&Xn(this.background,t,e)>.99)return;let r=2**i,s=Math.round((t+180)*r/360),o=Math.max(2,Math.min(r-2,Math.round(So(e)*r))),a=[s,o,i].join(":");if(a===this.bgIntent)return;this.bgIntent=a,this.bgAbort?.abort();let l=this.bgAbort=new AbortController;Jh(i,s,o,l,()=>{}).then(c=>{if(l.signal.aborted){c.tex.dispose();return}this.background?.tex.dispose(),this.background=c,this.invalidate()}).catch(()=>l.abort())}schedule(t,e,i){let r=[t,e,i].join(" ");this.intent!==r&&(this.cancel(),this.intent=r,this.error=!1,this.loading="\u7B49\u5F85\u7CBE\u7EC6\u5730\u5F62",this.timer=setTimeout(async()=>{let s=this.abort=new AbortController;try{let o=await Jh(t,e,i,s,a=>{s.signal.aborted||(this.loading="\u8F7D\u5165 "+a+"/16",this.invalidate())});if(s.signal.aborted){o.tex.dispose();return}this.remote?.tex.dispose(),this.remote=o,this.loading="",this.invalidate()}catch{s.signal.aborted||(s.abort(),this.error=!0,this.loading="",this.invalidate())}},390))}height(t,e,i){let r=i;for(let s of this.layers||[])r=ry(s,t,e,r);return r}uniforms(t,e){t.sentinel.value=this.hi?.image||this.e.u.land.value,t.satelliteOn.value=!!this.hi?.image&&e.aerial;for(let i=0;i<3;i++){let r=this.layers[i];t["layer"+i].value=r?.tex||this.fallback.tex;let s=t["area"+i].value;r?s.set(Gl(e.lon-r.lon)/r.span+.5,(r.merc?(So(e.lat)-r.cy)*360:r.lat-e.lat)/r.span+.5,1/r.span,r.merc?1:r.island?-1:0):s.set(-5,-5,0,0)}}};var Kh=`
uniform sampler2D basemap,heights,geoid,layer0,layer1,layer2;
uniform vec4 area0,area1,area2;
uniform vec2 center,deg,heading;
uniform float targetDistance,exag,interval,datum;
uniform vec3 daylight;
varying vec3 point;
varying vec2 offsetLL;
varying float localZ;
const float RAD=.0174532925199433;
vec2 chart(vec2 delta){return vec2(.5+(center.x+delta.x)/360.,.5-(center.y+delta.y)/180.);}
vec2 getuv(vec2 delta,vec4 a){
  if(a.w>.5){
    float phi=center.y*RAD;
    float dy=delta.y*RAD;
    // Taylor expansion near the centre avoids cancellation in Mercator y.
    float t=tan(phi);
    if(abs(dy)<.018)delta.y=delta.y/cos(phi)*(1.+.5*dy*t+dy*dy*(1.+2.*t*t)/6.);
    else delta.y=(asinh(tan(clamp(phi+dy,-1.55,1.55)))-asinh(t))/RAD;
  }
  return a.xy+vec2(delta.x,-delta.y)*a.z;
}
float patchWeight(vec2 p){
  vec2 edge=min(p,1.-p);
  return smoothstep(0.,.095,min(edge.x,edge.y));
}
float raw(sampler2D layer,vec2 uv){
  return (dot(textureLod(layer,uv,0.).rg,vec2(65280.,255.))-16000.)*.001;
}
float sampleZ(vec2 delta){
  vec2 hi=getuv(delta,area2);
  float k=patchWeight(hi);
  // GLO-30 reports zero on water. Fall through to the bathymetry there.
  float sampleHi=k>0.?raw(layer2,hi):0.;
  if(area2.w<-.5&&sampleHi<.0005)k=0.;
  if(k>=.99999)return sampleHi;
  vec2 med=getuv(delta,area1);
  float j=patchWeight(med);
  if(k==0.&&j>=.99999)return raw(layer1,med);
  vec2 lo=getuv(delta,area0);
  float i=patchWeight(lo);
  float q=textureLod(heights,chart(delta),0.).r*255.-128.;
  float h=q*abs(q)*.00068;
  if(i>0.)h=mix(h,raw(layer0,lo),i);
  if(j>0.)h=mix(h,raw(layer1,med),j);
  if(k>0.)h=mix(h,sampleHi,k);
  return h;
}
`,jh=Kh+`
uniform bool bare;
uniform float wave,clock;
void main(){
  vec2 g=position.xy;
  float horizon=max(145.,min(2600.,targetDistance*5.+170.));
  float f=targetDistance;
  float x=g.x*(.80*f+1.1*f*pow(abs(g.x),6.)+horizon*pow(abs(g.x),18.));
  float y=g.y<0.?g.y*f*1.19:g.y*(1.6*f+horizon*pow(g.y,8.));
  vec2 xy=heading*y+vec2(heading.y,-heading.x)*x;
  offsetLL=xy*deg;
  localZ=sampleZ(offsetLL);
  float height=localZ*exag;
  if(!bare&&height<0.){
    height=wave*.001*(sin(xy.x*3.4+xy.y*2.+clock*2.5)+.47*sin(xy.y*6.-xy.x*4.+clock*3.6));
  }
  float n=(dot(textureLod(geoid,chart(offsetLL),0.).rg,vec2(65280.,255.))-16384.)*.00001;
  point=vec3(xy,height+n-datum-dot(xy,xy)/12742.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
}`,Qh=Kh+po+bo+`
uniform sampler2D sentinel;
uniform bool satelliteOn;
uniform float snowline,arid,forest,clock,wave;
uniform vec2 anchor,line;
uniform bool bare,contour,grid;
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
// Soft visibility along the light ray. Distances grow geometrically.
float visibility(vec2 delta,float h,float stepLen){
 vec2 d=normalize(daylight.xy);
 float grade=daylight.z/length(daylight.xy);
 float best=-1.;
 float r=stepLen*1.6;
 for(int i=0;i<13;i++){
   float h2=sampleZ(delta+deg*(r*d));
   best=max(best,((h2-h-.004)*exag)/r-grade);
   r*=1.54;
 }
 return 1.-smoothstep(-.08,.20,best);
}
vec3 colorLand(float altitude,vec3 n,float grain,vec2 xy,vec3 color,float info){
 float slope=1.-n.z;
 float altitudeLine=snowline+.17*n.y-.3*(grain-.5);
 float sn=smoothstep(altitudeLine-.5,altitudeLine+.6,altitude+1.4*(n.z-.82)+.16*n.y);
 sn*=smoothstep(.53,.88,n.z+.21*(grain-.5));
 float tree=1.-smoothstep(altitudeLine-1.48,altitudeLine-.56,altitude);
 vec3 rock=mix(vec3(.33,.325,.322),vec3(.57,.526,.455),grain);
 rock=mix(rock,vec3(.45,.46,.48),smoothstep(2.,5.8,altitude)*.39);
 vec3 grass=mix(vec3(.11,.254,.185),vec3(.50,.535,.30),grain);
 grass=mix(grass,vec3(.15,.32,.20),forest*.55);
 vec3 mat=mix(rock,grass,tree*(1.-smoothstep(.13,.41,slope)));
 float stripe=.5+.5*sin(altitude*59.+2.*sin(altitude*9.)+grain*3.);
 vec3 sandstone=mix(vec3(.44,.225,.15),vec3(.83,.59,.37),.21*stripe+.65*grain);
 sandstone=mix(sandstone,vec3(.40,.405,.21),smoothstep(.88,.98,n.z)*smoothstep(1.2,2.05,altitude));
 if(arid>.9)mat=sandstone;
 else if(forest<.05)mat=mix(mat,.4*rock+.79*color,.53*(1.-smoothstep(.12,.38,slope)));
 mat=mix(mat,vec3(.858,.874,.9),sn);
 return mix(color,mat,info);
}
void main(){
 vec3 sight=point-cameraPosition;
 float d=length(sight);
 float footprint=max(length(dFdx(point)),length(dFdy(point)));
 float r=clamp(max(.77*interval,.6*footprint),.012,6.);
 vec2 dx=vec2(deg.x*r,0.),dy=vec2(0.,deg.y*r);
 float z=sampleZ(offsetLL);
 float e=sampleZ(offsetLL+dx),w=sampleZ(offsetLL-dx),n=sampleZ(offsetLL+dy),s=sampleZ(offsetLL-dy);
 vec3 physical=normalize(vec3(w-e,s-n,2.*r));
 vec3 norm=normalize(vec3((w-e)*exag,(s-n)*exag,2.*r));
 float localAO=clamp(.5+.8*(z-.25*(e+w+n+s))/r,0.,1.);
 float broadAO=clamp(.5+(z-.25*(sampleZ(offsetLL+dx*9.)+sampleZ(offsetLL-dx*9.)+sampleZ(offsetLL+dy*9.)+sampleZ(offsetLL-dy*9.)))/(r*5.),0.,1.);
 vec2 p=point.xy+anchor;
 vec2 faceUV=p+vec2(.29,.81)*z;
 float grain=.46*noise(faceUV*2.2)+.29*noise(faceUV*11.)+.16*noise(faceUV*41.)+.09*noise(faceUV*145.);
 float striations=sin(z*105.+grain*6.+p.x*.7)*.5+.5;
 float fine=(noise(faceUV*194.)-.5)*(1.-smoothstep(.004,.03,footprint));
 vec3 satellite=textureLod(basemap,chart(offsetLL),0.).rgb;
 satellite=pow(satellite,vec3(.76)) * vec3(1.12,1.14,1.09)+.03;
 float detail=1.-smoothstep(80.,430.,targetDistance);
 vec3 mat=colorLand(z,physical,grain,p,satellite,.94*detail);
 vec2 photoUV=getuv(offsetLL,area2);
 if(satelliteOn){
   float alpha=patchWeight(photoUV)*detail;
   vec3 albedo=texture(sentinel,photoUV).rgb;
   vec3 tex=pow(albedo,vec3(.84))*.87+.055;
   tex=mix(tex,vec3(dot(tex,vec3(.25,.60,.15))),.12);
   float snow=smoothstep(.75,.99,albedo.g);
   mat=mix(mat,tex,alpha*(.81-.42*snow));
 }
 vec3 shade=vec3(.46,.59,.79);
 float key=dot(norm,daylight);
 float direct=visibility(offsetLL,z,r);
 float ambient=.35+.28*localAO+.48*broadAO;
 float geometry=mix(.97,1.06,physical.z);
 vec3 col=mat*(shade*ambient*.78+.82*vec3(1.05,.954,.826)*max(.0,key)*(.14+.86*direct));
 col*=geometry*(.86+.205*grain+.066*striations+.17*fine);
 col=col/(1.+max(vec3(.0),col-.72)*.64);
 col+=vec3(.034,.062,.098)*(.9-.7*direct);
 vec2 geo=center+offsetLL;
 Atlas ink=atlasInk(geo);
 bool islet=geo.x>123.3&&geo.x<124.7&&geo.y>25.6&&geo.y<26.08;
 if(!bare&&(z<0.||islet&&ink.paint.a<.5)){
   vec3 ocean=mix(vec3(.065,.42,.53),vec3(.02,.16,.32),smoothstep(.0,1.7,-z));
   float ripple=sin(6.*p.x+11.*p.y+clock*2.+3.*grain)+.6*sin(18.*p.y-3.*p.x+clock*3.4);
   col=ocean*(1.+wave*.07*ripple)+.29*pow(max(.0,1.+sight.z/d),5.);
 }else if(bare&&z<0.)col*=vec3(.27,.74,1.);
 if(!bare&&!islet)col=regionalSurface(col,geo,.62+.41*direct+.19*(localAO-.5)+.36*(key-.45),smoothstep(.03,.35,-z));
 if(contour){
   float cadence=targetDistance>100.? .5:targetDistance>33.?.2:.1;
   float k=z/cadence;
   float width=max(.001,fwidth(k));
   float line=1.-smoothstep(.05,1.05,abs(fract(k+.5)-.5)/width);
   col=mix(col,vec3(.99,.83,.5),.62*line*(1.-smoothstep(.42,.85,width)));
 }
 if(grid){
   vec2 g=(offsetLL+center)*(targetDistance<60.?20.:2.);
   vec2 dist=abs(fract(g+.5)-.5)/max(vec2(.000001),fwidth(g));
   col=mix(col,vec3(.9,.97,1.),.33*(1.-smoothstep(0.,1.,min(dist.x,dist.y))));
 }
 if(!bare)col=canalPhoto(col,center+offsetLL,.94);
 // Small islands can fall between height samples. Preserve the surveyed
 // coastline as a cartographic fill, without inventing elevation.
 if(!bare&&islet&&z<0.)
   col=mix(col,vec3(.35,.47,.31),ink.paint.a);
 col=geoTint(col,geo);
 if(bordersOn||dashesOn||tintStrength>0.)col=atlasLinework(col,ink);
 float hazeDist=32.+targetDistance*1.2;
 float haze=1.-exp(-pow(max(.0,d-targetDistance*.31)/hazeDist,1.38));
 vec3 horizon=vec3(.765,.853,.92);
 horizon=mix(horizon,vec3(.84,.878,.92),max(.0,dot(normalize(sight),daylight)));
 col=mix(col,horizon,haze);
 if(line.x>0.){
   float across=dot(point.xy,vec2(heading.y,-heading.x));
   float forward=dot(point.xy,heading);
   float thick=max(.0015*targetDistance,fwidth(forward));
   float lineMask=(1.-smoothstep(.3,1.3,abs(forward)/thick))*step(abs(across),line.x);
   col=mix(col,vec3(1.,.72,.19),lineMask);
   float dotMask=1.-smoothstep(.6,1.,length(vec2(across-line.x*line.y,forward))/max(.005*targetDistance,thick*2.));
   col=mix(col,vec3(.38,1.,.79),dotMask);
 }
 gl_FragColor=vec4(col,1.);
}`,tu=`
varying vec2 screen;
void main(){screen=position.xy;gl_Position=vec4(position.xy,.9999,1.);}`,eu=`
varying vec2 screen;
uniform float pitch,ratio;
uniform vec3 daylight;
uniform vec2 heading, screenOffset;
uniform bool clouds;
void main(){
  float elevation=sin(pitch)*(screen.y-screenOffset.y)*.286745-cos(pitch);
  float t=1.-exp(-max(elevation+.022,.0)*6.8);
  vec3 col=mix(vec3(.765,.853,.92),vec3(.09,.313,.543),t);
  vec3 look=vec3(heading*sin(pitch)+vec2(heading.y,-heading.x)*(screen.x-screenOffset.x)*ratio*.286745,elevation);
  float glow=pow(max(.0,dot(normalize(look),daylight)),14.);
  col+=glow*vec3(.32,.24,.12);
  gl_FragColor=vec4(col,1.);
}`;var Eo=(...n)=>new et(...n),jr=(n=0,t=0)=>new ee(n,t),oy=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,{value:e}])),Sr=Math.PI/180,nu=n=>n-360*Math.round(n/360),iu={everest:["\u73E0\u7A46\u6717\u739B\u5CF0",15,85,270],montblanc:["\u52C3\u6717\u5CF0",14,81,125],siguniang:["\u5E7A\u59B9\u5CF0",14,83,80],huangshan:["\u83B2\u82B1\u5CF0",4.7,80,75],canyon:["\u79D1\u7F57\u62C9\u591A\u5927\u5CE1\u8C37",10,60,18],diaoyu:["\u9493\u9C7C\u5C9B",9,50,-20],chiwei:["\u8D64\u5C3E\u5C7F",3.3,28,0]},Ao=class{constructor(t){this.e=t,this.s=t.s,this.data=new To(t),this.cam=new Ae(32,1,.015,3500),this.scene=new di,this.sky=new di;let e=this.u=oy({line:jr(),sentinel:null,satelliteOn:!1,basemap:t.u.land.value,heights:t.u.heights.value,geoid:t.u.geoid.value,area0:new Qt,area1:new Qt,area2:new Qt,layer0:null,layer1:null,layer2:null,heading:jr(),center:jr(),deg:jr(),anchor:jr(),targetDistance:30,exag:1,interval:.03,clock:0,wave:1,grid:!1,contour:!1,daylight:Eo(),bare:!1,datum:0,pitch:0,ratio:1,clouds:!0,snowline:5.4,arid:0,forest:0}),i=new Ue({vertexShader:jh,fragmentShader:Qh,uniforms:e}),r=t.low?322:innerWidth<660?560:854;this.land=new Te(new xn(2,2,r,r),i),this.land.frustumCulled=!1,this.scene.add(this.land);let s=new Te(new xn(2,2),new Ue({vertexShader:tu,fragmentShader:eu,uniforms:e,depthWrite:!1,depthTest:!1}));s.frustumCulled=!1,this.sky.add(s)}update(){let{s:t,e,cam:i,data:r,u:s}=this,o=this.range=e.d0*6378.137/t.zoom;r.update(t,o),r.uniforms(s,t);let a=t.bearing*Sr,l=t.lat*Sr,c=Math.sqrt(1-.00669437999*Math.sin(l)**2);this.kx=111.31949079*Math.cos(l)/c,this.ky=110.57427582/(c*c*c),this.g=e.geoid(t.lon,t.lat);let p=t.magnify,u=this.ground(0,0),h=s.heading.value.set(Math.sin(a),Math.cos(a)),m=r.site?.id,g=t.tilt*Sr,x=g;if(t.tilt>26){for(let C=2;C<=32;C++){let A=C/32,T=Math.sin(g)*A*o,_=(this.ground(-h.x*T,-h.y*T)-u+A*Math.min(.15,o*.016))/(A*o);x=Math.min(x,Math.acos(Math.max(-1,Math.min(.995,_))))}g=Math.max(12*Sr,x)}let f=-h.x*o*Math.sin(g),d=-h.y*o*Math.sin(g),S=Math.max(u+o*Math.cos(g),this.ground(f,d)+.055);this.pitch=Math.atan2(Math.hypot(f,d),S-u),i.position.set(f,d,S),i.up.set(h.x*Math.cos(this.pitch),h.y*Math.cos(this.pitch),Math.sin(this.pitch)),i.lookAt(0,0,u),i.aspect=e.w/e.h,i.near=Math.min(.4,.0025*o),i.far=Math.max(400,7*o),i.updateProjectionMatrix(),i.updateMatrixWorld(),e.ppd=e.focal*this.ky/o,s.line.value.set(t.section?Vl(e):0,t.track*2-1),s.targetDistance.value=o,s.pitch.value=this.pitch,s.ratio.value=i.aspect,s.exag.value=p,s.deg.value.set(1/this.kx,1/this.ky),s.center.value.set(t.lon,t.lat);let y=Math.floor(t.lat+.5)*Sr;s.anchor.value.set(t.lon*111.31949*Math.cos(y)%3e3,t.lat*110.95%3e3),s.interval.value=Math.max(.016,Math.min(3.8,r.resolution*.001)),s.datum.value=this.g*.001,s.clock.value=t.time,s.wave.value=t.water*.01*(1+7*t.force),s.grid.value=t.grid,s.bare.value=t.dry,s.clouds.value=t.cloud,s.contour.value=t.contour;let M=t.sunAngle*Sr;s.daylight.value.set(Math.sin(M),Math.cos(M),.535).normalize(),s.snowline.value=m==="everest"?5.74:m==="montblanc"?3.1:m==="siguniang"?4.98:m==="canyon"?4.2:Math.max(.25,5.65-.105*Math.max(0,Math.abs(t.lat)-12)),s.forest.value=m==="huangshan"?1:m?.32:0,s.arid.value=m==="canyon"?1:0}height(t,e){return this.data.height(t,e,this.e.baseHeight(t,e))}ground(t,e){let i=this.s.lon+t/this.kx,r=this.s.lat+e/this.ky,s=this.height(i,r);return((this.s.dry?s:Math.max(0,s))*this.s.magnify+this.e.geoid(i,r)-this.g)*.001-(t*t+e*e)/12742}project(t){let{cam:e,s:i,e:r}=this,s=nu(t.lon-i.lon)*this.kx,o=(t.lat-i.lat)*this.ky;if(s*s+o*o>Math.max(this.range*5,70)**2)return null;let a=Eo(s,o,this.ground(s,o)),l=e.position;if(a.clone().sub(l).dot(e.getWorldDirection(Eo()))<=0)return null;let c=a.clone().project(e);if(!t.chart&&(Math.abs(c.x)>1.05||Math.abs(c.y)>1.05)||c.z>1)return null;if(t!==i.chosen&&(!t.chart||i.tilt>22))for(let p=1;p<36;p++){let u=p/36;if(this.ground(s+(l.x-s)*u,o+(l.y-o)*u)>a.z+(l.z-a.z)*u+.045)return null}return[r.w*(1+c.x)*.5,r.h*(1-c.y)*.5,1]}locate(t,e){let{cam:i,s:r,e:s,range:o}=this,a=i.position,l=Eo(t/s.w*2-1,1-e/s.h*2,.5).unproject(i).sub(a).normalize(),c=h=>a.z+l.z*h-this.ground(a.x+l.x*h,a.y+l.y*h),p=h=>[nu(r.lon+(a.x+l.x*h)/this.kx),r.lat+(a.y+l.y*h)/this.ky],u=0;for(let h=0;h<=144;h++){let m=h<105?o*(h+1)/70:o*1.5*1.047**(h-104);if(m>i.far)break;if(c(m)<=0){for(let g=0;g<13;g++){let x=.5*(u+m);c(x)>0?u=x:m=x}return p(.5*(u+m))}u=m}return null}draw(){let t=this.e.r;t.clear(),t.render(this.sky,this.cam),t.render(this.scene,this.cam)}};var ru=`
uniform sampler2D heights, geoid;
uniform float e2, geoidGain;
uniform bool flatMode, dry;
uniform mat3 axes;
uniform float time, relief, waveGain, impulse, scale, span;
uniform vec4 hit;
uniform vec3 motion;
const float PI=3.14159265359;
const float TAU=6.28318530718;
vec3 normalAt(vec2 uv){
  vec2 a=vec2((uv.x-.5)*TAU,(.5-uv.y)*PI);
  return vec3(sin(a.x)*cos(a.y),sin(a.y),cos(a.x)*cos(a.y));
}
vec2 coords(vec3 p){
  return vec2(.5+atan(p.x,p.z)/TAU,.5-asin(clamp(p.y,-1.,1.))/PI);
}
float decode(float q){
  float x=q*255.-128.;
  return x*abs(x)*.68;
}
// Directional swell and an expanding, exponentially damped wave packet.
vec2 swell(vec3 p){
  float d=length(p-hit.xyz);
  float a=max(0.,time-hit.w);
  float s=clamp(1.35/sqrt(scale),.24,1.);
  float x=d/s;
  float phase=(x-.33*a);
  float envelope=exp(-5.*abs(phase)-1.12*a);
  float ring=sin(phase*96.+a*3.)*envelope;
  float f=dot(p,motion);
  float v=sin(f*47.-time*4.6)+.63*sin(dot(p,vec3(43.,-69.,32.))+time*5.4)
     +.42*sin(dot(p,vec3(31.,52.,91.))-time*6.8);
  float h=(.00000017+.0027*impulse)*v+.011*ring;
  return vec2(h*waveGain*s,(.32*v*impulse+ring)*waveGain);
}
`,su=ru+`
varying vec3 dir;
varying vec2 st;
varying vec3 pos;
void main(){
  st=vec2(uv.x,1.-uv.y);
  if(flatMode){
    dir=normalAt(st);
    pos=position;
  }else{
    // A view-centred geodesic grid puts the finest triangles around the target.
    vec2 q=position.xy;
    float r=length(q);
    float a=min(2.3,r*(span+1.75*r*r*r*r));
    vec3 n=axes*vec3(q*(sin(a)/max(r,.000001)),cos(a));
    dir=n;
    vec2 ll=coords(n);
    vec2 raw=textureLod(heights,ll,0.).rg;
    float z=decode(raw.r);
    float undulation=(dot(textureLod(geoid,ll,0.).rg,vec2(65280.,255.))-16384.)*.01;
    float disp=z*relief/6378137.;
    if(z<0.&&!dry&&raw.g<.5)disp=swell(n).x*smoothstep(0.,60.,-z);
    float nu=inversesqrt(1.-e2*n.y*n.y);
    vec3 ellipsoid=nu*n*vec3(1.,1.-e2,1.);
    pos=ellipsoid+n*(disp+undulation*geoidGain/6378137.);
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
}
`,ou=ru+po+bo+`
varying vec3 dir;
varying vec3 pos;
varying vec2 st;
uniform sampler2D land,cloudMap;
uniform bool gridOn;
uniform float clouds;
uniform vec3 sun;
uniform vec3 camUp;
float graticule(vec2 ll){
  float stepDeg=scale<3.?15.:scale<10.?5.:1.;
  vec2 g=ll*vec2(360.,180.)/stepDeg;
  vec2 q=abs(fract(g+.5)-.5)/max(fwidth(g),vec2(.000001));
  return 1.-smoothstep(.0,1.05,min(q.x,q.y));
}
vec3 seaColor(float d){
  vec3 shallow=vec3(.13,.57,.67);
  vec3 shelf=vec3(.04,.302,.50);
  vec3 deep=vec3(.022,.188,.388);
  vec3 trench=vec3(.008,.065,.185);
  vec3 c=mix(shallow,shelf,pow(smoothstep(0.,240.,d),.29));
  c=mix(c,deep,pow(smoothstep(100.,3700.,d),.45));
  return mix(c,trench,smoothstep(2900.,8400.,d));
}
void main(){
  vec3 n=flatMode?normalAt(st):normalize(dir);
  vec2 ll=flatMode?st:coords(n);
  vec2 du=dFdx(ll), dv=dFdy(ll);
  du.x-=floor(du.x+.5);dv.x-=floor(dv.x+.5);
  float q=textureGrad(heights,ll,du,dv).r;
  vec2 exact=textureLod(heights,ll,0.).rg;
  float highQ=exact.r;
  float z=decode(mix(q,highQ,.36));
  float water=(1.-smoothstep(126.1,128.18,mix(q,highQ,.45)*255.))*(1.-exact.g);
  float latScale=max(.10,length(n.xz));
  vec3 east=normalize(vec3(n.z,0.,-n.x+.00000001));
  vec3 north=cross(n,east);
  vec3 l=flatMode?normalize(.97*n-.63*east+.58*north):sun;
  vec3 eye=flatMode?n:normalize(cameraPosition-pos);
  float nv=max(0.,dot(n,eye));
  float light=dot(n,l);
  // Approximate the slope of the elevation field at the current footprint.
  float w=clamp(max(length(du),length(dv)*.6)*8192.*.7,1.,7.);
  float lod=log2(w);
  vec2 stepUV=vec2(w/8192.,w/4096.);
  float leftZ=decode(textureLod(heights,ll-vec2(stepUV.x,0.),lod).r);
  float rightZ=decode(textureLod(heights,ll+vec2(stepUV.x,0.),lod).r);
  float upZ=decode(textureLod(heights,ll-vec2(0.,stepUV.y),lod).r);
  float downZ=decode(textureLod(heights,ll+vec2(0.,stepUV.y),lod).r);
  float ex=(max(rightZ,0.)-max(leftZ,0.))/(9774.*w*latScale);
  float ny=(max(upZ,0.)-max(downZ,0.))/(9774.*w);
  float slopeFactor=flatMode?13.:min(18.,7.8+relief*.35);
  vec3 rocky=normalize(n-slopeFactor*(east*ex+north*ny));
  vec3 base=textureGrad(land,ll,du,dv).rgb;
  base=pow(max(base,vec3(0.)),vec3(.77,.79,.79))*vec3(1.12,1.14,1.09)+vec3(.015,.029,.027);
  float ice=smoothstep(4550.,6400.,z+max(0.,abs(n.y)-.5)*3700.);
  base=mix(min(base,vec3(.94,.965,1.)),vec3(.96,.985,1.),ice*.81);
  float rockLight=dot(rocky,l);
  float diffuse=clamp(.50+.53*max(0.,rockLight)+.26*(rockLight-light),.32,1.27);
  vec3 landColor=base*diffuse;
  landColor+=vec3(.04,.076,.099)*(1.-max(rockLight,0.));
  float d=max(0.,-z);
  vec3 ocean=seaColor(d);
  vec2 seabed=vec2(min(rightZ,0.)-min(leftZ,0.),min(upZ,0.)-min(downZ,0.))/(9774.*w);
  float shade=dot(normalize(n-10.*(east*seabed.x+north*seabed.y)),l)-light;
  ocean*=1.+clamp(shade,-.58,.58)*(dry?.87:.27);
  if(dry){
     ocean=mix(ocean,vec3(.52,.77,.77)*pow(1.-min(d/9300.,1.),1.4),.4);
  }
  vec2 sw=swell(n);
  vec3 displaced=n*(1.+sw.x);
  vec3 waveNormal=normalize(cross(dFdx(displaced),dFdy(displaced)));
  if(water>.001&&!dry){
    vec3 face=waveNormal;
    if(dot(face,n)<0.)face=-face;
    vec3 wn=flatMode?n:normalize(mix(n,face,.78));
    float u=dot(n,vec3(322.,190.,-123.))+time*1.9;
    float v=dot(n,vec3(-105.,410.,-76.))-time*2.7;
    float freq=clamp(scale/2.,.8,3.);
    float m=sin(u*freq+1.8*sin(v*.45))+sin(v*freq+sin(u*.41));
    float b=sin(u*.23+v*1.3+sin(v*.5));
    wn=normalize(wn+(east*m+north*b)*(.026+.066*impulse)*waveGain);
    float spec=pow(max(0.,dot(wn,normalize(eye+l))),94.);
    float gleam=pow(max(0.,dot(wn,normalize(eye+l))),12.);
    float crest=clamp(sw.y,-1.,1.);
    ocean*=.85+.19*max(0.,dot(wn,l))+.018*waveGain*m+.18*crest;
    ocean+=vec3(.51,.84,1.)*(.42*max(0.,crest)+.065*gleam+.34*spec);
    ocean+=vec3(.08,.21,.31)*pow(1.-nv,3.);
    ocean+=vec3(.025,.10,.10)*(1.-smoothstep(0.,28.,d));
  }
  Atlas ink=atlasInk((ll-.5)*vec2(360.,-180.));
  float coastBlend=max(smoothstep(1.5,4.0,scale),min(1.,tintStrength*2.));
  if(z<0.&&ink.paint.a>.1)landColor=max(landColor,vec3(.23,.33,.21)*diffuse);
  water=mix(water,1.-ink.paint.a,coastBlend);
  vec3 col=mix(landColor,ocean,water);
  if(clouds>.01&&!flatMode){
    vec2 off=vec2(-time*.0005,0.);
    float dust=textureGrad(cloudMap,ll+off,du,dv).r;
    float shadow=textureGrad(cloudMap,ll+off-vec2(.0015,.002),du,dv).r;
    float alpha=clouds*(.38+.45*water)*(1.-.68*tintStrength);
    col*=1.-alpha*.26*shadow;
    col=mix(col,vec3(.89,.942,1.),alpha*pow(dust,1.26));
  }
  if(!dry)col=regionalSurface(col,(ll-.5)*vec2(360.,-180.),.36+.76*diffuse,water*smoothstep(0.,350.,d));
  if(gridOn)col=mix(col,vec3(.83,.97,1.),graticule(ll)*.35);
  if(!dry)col=canalPhoto(col,(ll-.5)*vec2(360.,-180.),smoothstep(6.,35.,scale));
  col=geoTint(col,(ll-.5)*vec2(360.,-180.));
  col=atlasLinework(col,ink);
  if(!flatMode){
    float day=smoothstep(-.48,.50,light);
    col=col*(.32+.70*day)+vec3(.006,.024,.068)*(1.-day);
    float rim=pow(clamp(1.-nv,0.,1.),3.7);
    col=mix(col,vec3(.24,.60,1.),(.17+.64*day)*rim);
    col+=vec3(.31,.49,.53)*pow(1.-nv,15.)*(.32+.68*day);
    col+=vec3(.018,.055,.108)*pow(1.-nv,1.55)*day;
  }
  gl_FragColor=vec4(col,1.);
}
`,au=`
varying vec2 p;
void main(){p=position.xy;gl_Position=vec4(p,.9999,1.);}
`,lu=`
varying vec2 p;
uniform vec3 sun,camZ,camY,camX,eye;
uniform vec2 fov,screenOffset;
uniform float polar;
uniform bool guide;
void main(){
 vec2 pixel=p-screenOffset;
 vec3 ray=normalize(camX*pixel.x*fov.x+camY*pixel.y*fov.y-camZ);
 vec3 invB=vec3(1.,1./polar,1.);
 vec3 u=normalize(invB*ray);
 float t=dot(-eye*invB,u);
 vec3 nearest=eye*invB+t*u;
 float alt=max(0.,length(nearest)-1.);
 float day=smoothstep(-.72,.7,dot(nearest,sun));
 float a=(.64*exp(-alt*120.)+.20*exp(-alt*26.)+.11*exp(-alt*7.))*(.21+.79*day);
 vec3 c=mix(vec3(.055,.34,.84),vec3(.5,.87,1.),exp(-alt*130.));
 gl_FragColor=vec4(c,min(a,.98)*step(0.,t));
 if(guide){
   float R=length(eye-dot(eye,ray)*ray);
   float thickness=abs(R-1.)/max(fwidth(R),1.e-6);
   float phase=atan(p.y*fov.y,p.x*fov.x)*40.;
   float arc=(1.-smoothstep(.12,1.15,thickness))*smoothstep(-.4,-.31,sin(phase));
   gl_FragColor=mix(gl_FragColor,vec4(.98,.83,.52,.98),arc);
 }
}
`;var b=n=>document.getElementById(n),Je=(...n)=>new et(...n),Ot=Math.PI/180,At=(n,t,e)=>Math.max(t,Math.min(e,n)),Jt=n=>((n+540)%360+360)%360-180,cu=6378137,ay=298.257223563,ze=8192,ki=4096,ly=2*Math.PI,{sin:Ni,cos:mi,sqrt:Qr,atan2:cy,asin:hy}=Math;function fe(n,t){let e=n*Ot,i=t*Ot;return Je(Ni(e)*mi(i),Ni(i),mi(e)*mi(i))}var uy=n=>[cy(n.x,n.z)/Ot,hy(At(n.y,-1,1))/Ot],fy=n=>(n-128)*Math.abs(n-128)*.68,hu=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,{value:e}]));async function Xl(n){let t=b(n),e=new Image;e.src="data:image/jpeg;base64,"+t.textContent,t.remove(),await e.decode();let i=new Ee(e);return i.wrapS=mn,i.flipY=!1,i.needsUpdate=!0,i}async function ql(n,t){let e=b(n),i=atob(e.textContent);e.remove();let r=new Uint8Array(i.length);for(let a=0;a<i.length;a++)r[a]=i.charCodeAt(a);let s=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip")),o=new Uint8Array(await new Response(s).arrayBuffer());if(o.length!==t)throw Error("\u5730\u5F62\u7F51\u683C\u672A\u5B8C\u6574\u8F7D\u5165");return o}var Co=class{async init(t){this.s=t,this.shipping=JSON.parse(b("voyageData").textContent);let e=this.shipping.egypt,i=b("earth").getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!i)throw Error("3D \u89C6\u56FE\u9700\u8981 WebGL 2\uFF0C\u8BF7\u5F00\u542F\u6D4F\u89C8\u5668\u56FE\u5F62\u52A0\u901F\uFF0C\u518D\u7528 Edge \u6216 Chrome \u6253\u5F00\u3002");this.r=new oo({canvas:b("earth"),context:i,alpha:!0,antialias:!0}),this.r.setClearColor(0,0);let[r,s,o,a,l,c]=await Promise.all([ql("dem",ze*ki),Xl("land"),Xl("clouds"),ql("egm",2048*1024*2),ql("basin",ze*ki/8),e?Xl("suezImg"):null]);this.z=r,this.basin=l,this.g=new Int16Array(a.buffer);let p=new Uint8Array(a.length);for(let M=0;M<this.g.length;M++){let C=this.g[M]+16384;p[M*2]=C>>8,p[M*2+1]=C&255}let u=new Wn(p,2048,1024,Ui,De);Object.assign(u,{minFilter:Ce,magFilter:Ce,wrapS:mn,needsUpdate:!0});let h=new Uint8Array(r.length*2),m=ze,g=ki;for(let M=0;M<r.length;M++)h[M*2]=r[M],h[M*2+1]=(l[M>>3]>>(M&7)&1)*255;for(;m>this.r.capabilities.maxTextureSize;){let M=new Uint8Array(m*g/2);for(let C=0;C<M.length/2;C++){let A=4*(Math.floor(C/(m/2))*m+C%(m/2));M[2*C]=h[A],M[2*C+1]=h[A+1]}h=M,m/=2,g/=2}let x=new Wn(h,m,g,Ui,De);Object.assign(x,{generateMipmaps:!0,minFilter:bh,magFilter:Ce,wrapS:mn,needsUpdate:!0}),this.Z=Je(),this.X=Je(),this.Y=Je(),this.C=Je(),this.N=Je(),this.sun=Je(),this.cam=new Ae(32,1,.003,30),this.mapCam=new Yr(-1,1,.5,-.5,.1,10),this.mapCam.position.z=2;let f=this.u=hu({egyptMap:c||s,egyptBounds:e?new Qt(e.west,e.north,1/(e.east-e.west),1/(e.north-e.south)):new Qt(0,0,0,0),axes:new Ht,heights:x,geoid:u,e2:0,geoidGain:1,land:s,cloudMap:o,flatMode:!1,time:0,relief:24,impulse:0,waveGain:1,scale:1,hit:new Qt(0,0,1,-100),motion:Je(.8,.6,0),span:1.4,dry:!1,gridOn:!1,clouds:.7,sun:this.sun});this.scene=new di;let d=new Ue({vertexShader:su,fragmentShader:ou,uniforms:f}),S=/SwiftShader|llvmpipe/i.test(i.getParameter(i.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||i.RENDERER));this.low=S;let y=S?230:innerWidth<650?392:568;this.globe=new Te(new xn(2,2,y,y),d),this.globe.frustumCulled=!1,this.map=new Te(new xn(2,1),d),this.scene.add(this.globe,this.map),this.fov=new ee,this.halo=new Te(new xn(2,2),new Ue({vertexShader:au,fragmentShader:lu,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:hu({sun:this.sun,camZ:this.Z,camX:this.X,camY:this.Y,eye:this.cam.position,fov:this.fov,screenOffset:new ee,polar:1,guide:!1})})),this.halo.frustumCulled=!1,this.halo.renderOrder=-2,this.atmosphere=new di,this.atmosphere.add(this.halo),this.r.autoClear=!1,this.closeup=new Ao(this),Object.assign(this.closeup.u,{screenOffset:this.halo.material.uniforms.screenOffset,egyptMap:f.egyptMap,egyptBounds:f.egyptBounds}),this.regional=new Mo(this),await Vh(this),this.resize()}height(t,e){return this.local?this.closeup.height(t,e):this.baseHeight(t,e)}baseHeight(t,e){let i=At((90-e)*ki/180-.5,0,ki-1.001),r=(t/360+.5)*ze-.5,s=Math.floor(r),o=Math.floor(i)*ze,a=r-s,l=i-Math.floor(i),c=o+(s+ze)%ze,p=o+(s+1+ze)%ze,u=this.z;return fy((u[c]*(1-a)+u[p]*a)*(1-l)+(u[c+ze]*(1-a)+u[p+ze]*a)*l)}geoid(t,e){let s=At((90-e)*1024/180-.5,0,1022.99999),o=(t/360+.5)*2048-.5,a=Math.floor(o),l=Math.floor(s)*2048,c=o-a,p=s-Math.floor(s),u=l+(a+2048)%2048,h=l+(a+1+2048)%2048,m=this.g;return((m[u]*(1-c)+m[h]*c)*(1-p)+(m[u+2048]*(1-c)+m[h+2048]*c)*p)*.01}ocean(t,e,i=this.height(t,e)){let r=At(Math.floor((90-e)*ki/180),0,ki-1)*ze+(Math.floor((t/360+.5)*ze)+ze)%ze;return i<0&&!(this.basin[r>>3]&1<<(r&7))}offset(t,e,i=this.height(t,e)){let r=!this.s.dry&&this.ocean(t,e,i)?0:i;return(this.geoid(t,e)*this.s.geoidGain+r*this.s.relief)/cu}surface(t,e=0){let i=1/Qr(1-this.e2*t.y*t.y);return Je((i+e)*t.x,(i*(1-this.e2)+e)*t.y,(i+e)*t.z)}normal(t){let e=Je(t.x,t.y/(1-this.e2),t.z).normalize();for(let i=0;i<7;i++){let r=t.y+this.e2*e.y/Qr(1-this.e2*e.y*e.y);e.set(t.x,r,t.z).normalize()}return e}metric(t,e){return t.dot(e)+this.e2/(1-this.e2)*t.y*e.y}resize(){let t=this.w=innerWidth,e=this.h=innerHeight;this.compact=t<=640,this.dpr=Math.min(2,devicePixelRatio),this.r.setPixelRatio(Math.min(this.dpr,Math.max(1,Math.sqrt(32e5/(t*e))))),this.r.setSize(t,e,!1);for(let r of["sky","labels","flowAnimation"]){let s=b(r);s.width=t*this.dpr,s.height=e*this.dpr,s.getContext("2d").setTransform(this.dpr,0,0,this.dpr,0,0)}this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.focal=.5*e/Math.tan(this.cam.fov*Ot*.5),this.fov.set(t/2/this.focal,e/2/this.focal);let i=Math.min(t*(this.compact?.91:.87),Math.max(.62*e,e-(e<540?133:194)));this.d0=Math.sqrt((2*this.focal/i)**2+1)-1,this.mapWidth=Math.min(t-(this.compact?16:116),Math.max(e*.98,2*(e-(e<540?128:174)))),this.stars()}stars(){let{w:t,h:e}=this,i=b("sky").getContext("2d"),r=i.createRadialGradient(.47*t,.41*e,0,.47*t,.41*e,.75*Math.max(t,e));r.addColorStop(0,"#0b2139"),r.addColorStop(.42,"#061323"),r.addColorStop(1,"#02050c"),i.fillStyle=r,i.fillRect(0,0,t,e);let s=77,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let a=0;a<t*e/620;a++){let l=t*o(),c=e*o(),p=.24+.8*o()**5;if(i.globalAlpha=(.13+.58*o()**3)*(p+.4),i.fillStyle=o()>.18?"#c5e2ff":"#fff3ce",i.beginPath(),i.arc(l,c,p,0,ly),i.fill(),p>.94){let u=i.createRadialGradient(l,c,0,l,c,p*5);u.addColorStop(0,"#81c4ff77"),u.addColorStop(1,"#81c4ff00"),i.fillStyle=u,i.fillRect(l-p*5,c-p*5,10*p,10*p)}}i.globalAlpha=1}chartOffset(){let{s:t,w:e,h:i}=this;return t.industry&&this.biz?this.biz.offset():t.riverTour&&!document.body.classList.contains("noUI")?e<760?[0,-Math.min(102,i*.136)]:[e<1050?115:145,i<620?-21:-43]:!t.sailing&&!t.learning&&t.geography&&this.geo?.sub.enabled()&&!b("geoPanel").hidden&&!document.body.classList.contains("noUI")?e<761&&i>630?[0,-Math.round(i*.24)]:[-Math.round(Math.min(e*.16,194)),0]:t.flat||!t.sailing&&!t.learning?[0,0]:e<780&&i>540?[0,-Math.min(i*.245,t.sailing?138:185)]:[e<1100?100:t.learning?135:116,0]}update(){let{s:t,cam:e,X:i,Y:r,Z:s,N:o,C:a,u:l,w:c,h:p}=this,[u,h]=this.chartOffset();if(u!==this.shiftX||h!==this.shiftY||this.shiftW!==c||this.shiftH!==p){Object.assign(this,{shiftX:u,shiftY:h,shiftW:c,shiftH:p}),this.halo.material.uniforms.screenOffset.value.set(2*u/c,-2*h/p);for(let T of[e,this.closeup.cam])u||h?T.setViewOffset(c,p,-u,-h,c,p):T.clearViewOffset()}let m=t.lon,g=t.lat,x=t.bearing*Ot,f=t.tilt*Ot,d=!t.flat&&this.d0*6378.137/t.zoom<(t.sailing?92:498)&&Math.abs(t.lat)<84.92;if(this.local&&!d&&this.closeup.data.cancel(),this.local=d,d){this.closeup.update();return}if(this.globe.visible=!t.flat,this.map.visible=t.flat,l.flatMode.value=t.flat,this.polar=1-t.flatten/ay,this.e2=1-this.polar*this.polar,l.e2.value=this.e2,l.geoidGain.value=t.geoidGain,this.halo.material.uniforms.polar.value=this.polar,this.halo.material.uniforms.guide.value=t.guide,l.time.value=t.time,l.relief.value=t.relief,l.impulse.value=t.force,l.dry.value=t.dry,l.scale.value=t.zoom,l.gridOn.value=t.grid,l.waveGain.value=t.water*.01,l.clouds.value=t.cloud?(t.sailing||t.learning?.13:.79)*At((5-t.zoom)*.27,0,1):0,t.flat){let T=this.mapCam,v=(t.industry?this.biz.flatWidth():this.mapWidth)*t.zoom,_=c/v,w=p/v;this.ppd=v/360;let E=180*Math.max(0,1-(c-2*Math.abs(u))/v),I=180*Math.max(0,.5-(p-2*Math.abs(h))/v);t.lon=At(m,-E,E),t.lat=At(g,-I,I),Object.assign(T,{left:-_,right:_,top:w,bottom:-w}),T.position.set(t.lon/180-2*u/v,t.lat/180+2*h/v,2),T.updateProjectionMatrix();return}a.copy(fe(m,g));let S=Je(mi(m*Ot),0,-Ni(m*Ot)),y=Je().crossVectors(a,S);i.copy(S).multiplyScalar(mi(x)).addScaledVector(y,-Ni(x)),o.copy(y).multiplyScalar(mi(x)).addScaledVector(S,Ni(x)),r.copy(o).multiplyScalar(mi(f)).addScaledVector(a,Ni(f)),s.copy(a).multiplyScalar(mi(f)).addScaledVector(o,-Ni(f)),l.axes.value.set(i.x,o.x,a.x,i.y,o.y,a.y,i.z,o.z,a.z),this.dist=Math.max(t.sailing?.014:.077,this.d0/t.zoom);let M=this.surface(a,this.offset(m,g)),C=this.dist;this.ppd=this.focal*Ot/C,l.span.value=At(.72*C,.103,1.15),e.position.copy(M).addScaledVector(s,C);let A=1+(.00112*t.relief+90*t.geoidGain/cu)*At((t.tilt-16)/43,0,1)/this.polar;if(this.metric(e.position,e.position)<A*A){let T=this.metric(e.position,s),v=this.metric(s,s),_=(Qr(v*(A*A-this.metric(e.position,e.position))+T*T)-T)/v;e.position.addScaledVector(s,_),this.dist+=_,this.ppd=this.focal*Ot/this.dist}e.up.copy(r),e.lookAt(M),e.updateMatrixWorld(),this.sun.copy(a).multiplyScalar(.8).addScaledVector(i,-.51).addScaledVector(o,.49).normalize(),this.horizon=e.position.length()}draw(){if(this.regional.update(),this.updateBoundaries(),this.local)return this.closeup.draw();this.r.clear(),this.s.flat||this.r.render(this.atmosphere,this.cam),this.r.render(this.scene,this.s.flat?this.mapCam:this.cam)}project(t){if(this.local)return this.closeup.project(t);let{s:e,cam:i,X:r,Y:s,Z:o,w:a,h:l,focal:c}=this;if(e.flat)return[a*.5+(t.lon-e.lon)*this.ppd+this.shiftX,l*.5+(e.lat-t.lat)*this.ppd+this.shiftY,1];let p=t.n,u=this.surface(p,this.offset(t.lon,t.lat,t.h)).sub(i.position),h=-u.dot(p);if(h<=-.002)return null;let m=-u.dot(o);if(m<=0)return null;let g=At((h/m-.1)*3.4,0,1);return g<=0&&!t.chart?null:[a*.5+this.shiftX+c*u.dot(r)/m,l*.5+this.shiftY-c*u.dot(s)/m,g]}locate(t,e){if(this.local)return this.closeup.locate(t,e);let{w:i,h:r,cam:s,focal:o,X:a,Y:l,Z:c,s:p}=this;if(p.flat){let y=p.lon+(t-i*.5-this.shiftX)/this.ppd,M=p.lat+(r*.5+this.shiftY-e)/this.ppd;return Math.abs(y)<=180&&Math.abs(M)<=90?[y,M]:null}t-=this.shiftX,e-=this.shiftY;let u=Je().copy(c).negate().addScaledVector(a,(t-i*.5)/o).addScaledVector(l,(r*.5-e)/o).normalize(),h=s.position,m=this.metric(u,u),g=this.metric(h,u),x=this.metric(h,h)-1,f=g*g-m*x;if(f<-9e-4||g>=0)return null;if(Math.abs(i*.5-t)<.001&&Math.abs(r*.5-e)<.001)return[p.lon,p.lat];let d=(-g-Qr(Math.max(0,f)))/m,S;for(let y=0;y<10;y++){let M=h.clone().addScaledVector(u,d),C=this.normal(M);S=uy(C);let A=M.dot(C)-Qr(1-this.e2*C.y*C.y),T=this.offset(...S)-A;if(Math.abs(T)<3e-7)break;d+=At(T/Math.min(-.08,u.dot(C)),-.1,.1)*.78}return S}};var Yl={cn:{name:"\u4E2D\u56FD\u5927\u9646",color:"#ff796d"},tw:{name:"\u53F0\u6E7E\u65B9\u9762",color:"#d2a1ff"},vn:{name:"\u8D8A\u5357",color:"#ffde68"},ph:{name:"\u83F2\u5F8B\u5BBE",color:"#56dfff"},my:{name:"\u9A6C\u6765\u897F\u4E9A",color:"#71f39b"},none:{name:"\u672A\u89C1\u9A7B\u5B88",color:"#e1e9ee"},unclear:{name:"\u591A\u65B9\u6D3B\u52A8",color:"#ffafdb"}},We=n=>n?.name==="\u5357\u6D77"||!!(n?.spot?.cluster&&!n.spot.east),qn=n=>Yl[n.spot?.control?.actor],uu=n=>["\u9EC4\u5CA9\u5C9B","\u4EC1\u7231\u7901"].includes(n.name)||["none","unclear"].includes(n.spot.control.actor),Ro=(n,t)=>n.spot?.control&&(!t.controlFilter||n.spot.control.actor===t.controlFilter);function fu(n,t,{go:e,dirty:i,update:r}){let s=b("controlLegend"),o=b("controlSites"),a=b("controlKeys"),l=n.islands.filter(x=>x.spot.control),c=n.special.find(x=>x.name==="\u5357\u6D77"),p=()=>l.filter(x=>Ro(x,t)),u=Object.entries(Yl).map(([x,f])=>[x,f,l.filter(d=>d.spot.control.actor===x)]).filter(x=>x[2].length);function h(x){t.controlFilter=x;let f=p();o.replaceChildren(new Option("\u9009\u62E9\u5C9B\u7901\u770B\u8BE6\u60C5 \xB7 "+f.length+" \u5904",""));for(let d of a.children)d.setAttribute("aria-pressed",d.dataset.code===x);for(let[d,S,y]of u){if(x&&x!==d)continue;let M=document.createElement("optgroup");M.label=S.name;for(let C of y)M.append(new Option(C.name+"  \xB7  "+C.spot.cluster.slice(0,2),C.name));o.append(M)}o.value=f.includes(t.chosen)?t.chosen.name:""}function m(x){if(t.seaControl=b("seaControl").checked=x,b("controlToggle").setAttribute("aria-pressed",x),b("controlToggle").lastElementChild.textContent=x?"\u5173\u95ED\u5357\u6D77\u5B9E\u9645\u63A7\u5236":"\u67E5\u770B\u5357\u6D77\u5B9E\u9645\u63A7\u5236",h(""),x){b("controlBody").hidden=!1,b("foldControl").setAttribute("aria-expanded",!0),t.picked=null;let f=!n.local&&t.lat>=3&&t.lat<=21.6&&t.lon>=109.5&&t.lon<=119&&n.ppd>18;!We(t.chosen)&&(!f||t.sailing||t.learning||t.chosen)?e(c):b("options").hidden||b("options").querySelector(".close").click()}else We(t.chosen)&&(t.picked=t.chosen.polity||null);r(),i()}b("seaControl").onchange=x=>m(x.target.checked),b("controlToggle").onclick=()=>m(!t.seaControl),b("closeControl").onclick=()=>m(!1),b("seaHome").onclick=()=>{h(""),e(c)},b("foldControl").onclick=()=>{let x=b("controlBody");x.hidden=!x.hidden,b("foldControl").setAttribute("aria-expanded",!x.hidden),i()};for(let[x,f,d]of[...u,["",{name:"\u5168\u90E8",color:"#edf8ff"},l]]){let S=document.createElement("button");S.dataset.code=x,S.style.setProperty("--mark",f.color),S.title=x?"\u53EA\u770B"+f.name+" \xB7 \u518D\u70B9\u4E00\u6B21\u663E\u793A\u5168\u90E8":"\u663E\u793A\u5168\u90E8\u70B9\u4F4D",S.innerHTML="<i></i>"+f.name+"<small>"+d.length+"</small>",S.onclick=()=>{h(t.controlFilter===x?"":x),t.chosen!==c||n.ppd>45?e(c):r(),i()},a.append(S)}o.onchange=()=>{o.value&&e(l.find(x=>x.name===o.value))},h("");function g(x){let f=x?.spot,d=t.seaControl&&f?.control;if(b("spotCard").classList.toggle("seaSummary",t.seaControl&&We(x)&&!d),b("controlDetail").hidden=!d,b("claimNote").hidden=t.seaControl,b("spotDesc").hidden=!1,o.value=d?x.name:"",!(!t.seaControl||!We(x))){if(!d){let S=p().filter(C=>!f.cluster||C.spot.cluster===f.cluster).length,y=f.cluster||"\u5357\u6D77",M=t.controlFilter?y+" \xB7 "+Yl[t.controlFilter].name+"\uFF0C\u7B26\u5408\u7B5B\u9009\u7684\u70B9\u4F4D\u6709 "+S+" \u5904\u3002":"\u672C\u56FE\u6536\u5F55"+y+"\u7684 "+S+" \u5904\u5C9B\u7901\u548C\u6D45\u6EE9\u3002";b("spotType").textContent=f.cluster?"\u7FA4\u5C9B":"\u6D77\u57DF",b("spotDesc").textContent=M+"\u70B9\u6807\u8BB0\u67E5\u770B\u7BA1\u63A7\u60C5\u51B5\u548C\u8D44\u6599\u6765\u6E90\u3002\u5706\u70B9\u8868\u793A\u56FA\u5B9A\u9A7B\u5B88\u6216\u7BA1\u7406\uFF0C\u83F1\u5F62\u8868\u793A\u6D77\u4E0A\u7BA1\u63A7\u3001\u8239\u4E0A\u9A7B\u5B88\u6216\u672A\u89C1\u56FA\u5B9A\u9A7B\u5B88\u3002";return}b("controlActor").textContent=qn(x).name,b("controlStatus").textContent=d.status,b("controlText").textContent=d.detail,b("controlRefs").replaceChildren();for(let[S,y]of d.refs){let M=document.createElement("a");M.textContent=S+" \u2197",M.href=y,M.target="_blank",M.rel="noopener noreferrer",b("controlRefs").append(M)}}}return{filtered:p,render:g,prepare(x){t.seaControl&&x.spot.control&&!Ro(x,t)&&h("")},sync(){s.hidden=!t.seaControl||!!(t.sailing||t.learning||n.local)}}}var Zl={\u533A\u57DF:"#ffdb95",\u6E2F\u53E3:"#70f5e3",\u6C34\u9053:"#83dbff",\u5C9B\u5C7F:"#aee797",\u653F\u6CBB:"#ffac9c",\u7ECF\u8D38:"#ffd074",\u4EBA\u6587:"#e3c1ff"},dy=new Set(["\u52A0\u52D2\u6BD4\u6D77","\u5357\u6D77","\u6CE2\u65AF\u6E7E","\u963F\u66FC\u6E7E","\u4E9A\u4E01\u6E7E","\u7EA2\u6D77","\u53E4\u5DF4","\u7A46\u6851\u8FBE\u59C6\u534A\u5C9B","\u52A0\u91CC\u66FC\u4E39\u5C9B","\u6D77\u5357\u5C9B","\u5415\u5B8B\u5C9B","\u4E2D\u56FD \xB7 \u53F0\u6E7E\u5C9B","\u82CF\u95E8\u7B54\u814A\u5C9B","\u722A\u54C7\u5C9B","\u82CF\u62C9\u5A01\u897F\u5C9B","\u68C9\u5170\u8001\u5C9B","\u5357\u6C99\u7FA4\u5C9B","\u897F\u6C99\u7FA4\u5C9B","\u4E1C\u6C99\u7FA4\u5C9B","\u4E2D\u6C99\u7FA4\u5C9B"]),Fi="\u5357\u6D77\u8BF8\u5C9B",du=["\u4E1C\u6C99\u7FA4\u5C9B","\u897F\u6C99\u7FA4\u5C9B","\u4E2D\u6C99\u7FA4\u5C9B","\u5357\u6C99\u7FA4\u5C9B"],py=["\u970D\u5C14\u6728\u5179\u6D77\u5CE1","\u5357\u6D77","\u53E4\u5DF4","\u987F\u5DF4\u65AF","\u6556\u5FB7\u8428\u6E2F","\u9A6C\u516D\u7532\u6D77\u5CE1","\u52A0\u6C99\u5730\u5E26","\u5DF4\u62FF\u9A6C\u8FD0\u6CB3","\u82CF\u4F0A\u58EB\u8FD0\u6CB3","\u9ED1\u6D77","\u514B\u91CC\u7C73\u4E9A\u534A\u5C9B","\u4E0A\u6D77\u6E2F\u5916\u9AD8\u6865\u6E2F\u533A","\u65B0\u52A0\u5761\u6E2F","\u52A0\u52D2\u6BD4\u6D77","\u8428\u8D6B\u52D2\u5730\u5E26","\u8054\u5408\u56FD\u603B\u90E8"];function wr(n,t){return n.spot&&t.landmarks&&(!t.area||n.spot.group===t.area||t.area===Fi&&n.spot.cluster&&!n.spot.east)&&(!t.kind||n.spot.kind===t.kind||t.kind==="\u533A\u57DF"&&dy.has(n.name))}function pu(n){let t=JSON.parse(b("spotData").textContent);n.special=t.map(i=>{let r=n.places.find(s=>s.name===i.name);return r&&Math.abs(i.lon-r.lon)>10&&(r.name+="\uFF08\u59D4\u5185\u745E\u62C9\uFF09",r=null),r||(r={name:i.name,en:i.en,rank:i.rank,type:"spot",priority:100,min:1/0},n.places.push(r)),r.spot=i,r.type!=="peak"&&(r.lon=i.lon,r.lat=i.lat,r.n=fe(i.lon,i.lat),r.h=n.baseHeight(i.lon,i.lat)),r.color=Zl[i.kind],r.terms=[i.en,...i.aliases].map(s=>s.trim().toLowerCase()),r}),n.archipelagos=du.map(i=>n.special.find(r=>r.name===i)),n.eastIslands=n.special.filter(i=>i.spot.east),n.islands=n.archipelagos.flatMap(i=>[i,...n.special.filter(r=>r!==i&&r.spot.cluster===i.name)]);let e=i=>{let r=py.indexOf(i.name);return r<0?99+i.spot.rank:r};n.sortedSpots=n.special.slice().sort((i,r)=>e(i)-e(r))}function mu(n,t){let e={\u5357\u6D77:26,\u53E4\u5DF4:15,\u53E4\u5DF4\u5723\u5730\u4E9A\u54E5\u7701:6,\u52A0\u52D2\u6BD4\u6D77:33,\u52A0\u6C99\u5730\u5E26:3.7,\u970D\u5C14\u6728\u5179\u6D77\u5CE1:8.1,\u987F\u5DF4\u65AF:11,\u9ED1\u6D77:20,\u514B\u91CC\u7C73\u4E9A\u534A\u5C9B:9,\u4E9A\u901F\u6D77:9,\u6CE2\u65AF\u6E7E:14,\u82CF\u4F0A\u58EB\u8FD0\u6CB3:6,\u5DF4\u62FF\u9A6C\u8FD0\u6CB3:5,\u9A6C\u516D\u7532\u6D77\u5CE1:10,\u53F0\u6E7E\u6D77\u5CE1:9,\u5357\u6C99\u7FA4\u5C9B:10.5,\u897F\u6C99\u7FA4\u5C9B:3.6,\u4E1C\u6C99\u7FA4\u5C9B:2.5,\u4E2D\u6C99\u7FA4\u5C9B:6.8,\u671D\u9C9C\u534A\u5C9B:16,\u9752\u85CF\u9AD8\u539F:25,\u82CF\u4E39:25,\u4E9A\u9A6C\u5B59\u76C6\u5730:40,\u52A0\u91CC\u66FC\u4E39\u5C9B:18,\u91CC\u6D77:21,\u8428\u8D6B\u52D2\u5730\u5E26:52,\u4E2D\u4E9A:42,\u5317\u6781\u822A\u9053:36,\u5927\u5821\u7901:19,\u5357\u9AD8\u52A0\u7D22:17,\u514B\u4EC0\u7C73\u5C14\u5730\u533A:11,\u82CF\u95E8\u7B54\u814A\u5C9B:18,\u6D77\u5357\u5C9B:8,"\u4E2D\u56FD \xB7 \u53F0\u6E7E\u5C9B":7,\u5415\u5B8B\u5C9B:11,\u722A\u54C7\u5C9B:14,\u597D\u671B\u89D2\u822A\u7EBF:16,\u624E\u6CE2\u7F57\u70ED:7,\u987F\u6D85\u8328\u514B:7,\u5362\u7518\u65AF\u514B:7,\u8D6B\u5C14\u677E:7}[t.name]||(t.spot.cluster?2.2:0)||{\u6C34\u9053:7,\u533A\u57DF:15,\u5C9B\u5C7F:6,\u6E2F\u53E3:5.7,\u4EBA\u6587:5,\u653F\u6CBB:6.5,\u7ECF\u8D38:5.5}[t.spot.kind],r=Math.min(n.h*.97,n.w*.83)/e;return t.spot.east&&(r=Math.min(495,n.w*.43)),n.s.flat?At(r*360/n.mapWidth,1.6,290):At(r*n.d0*180/(Math.PI*n.focal),2.3,n.d0*6378/545)}function gu(n,t,{goto:e,openPanel:i,fly:r,dirty:s}){let o=b("topicArea"),a=b("topicList"),l=b("spotCard"),c=[],p=[],u=null,h=null,m=v=>{h=v,e(v)},g=fu(n,t,{go:m,dirty:s,update(){u=null,M(),T()}});for(let v of n.archipelagos){let _=document.createElement("button");_.textContent=v.name.slice(0,2),_.title=v.name,_.onclick=()=>m(v),b("islandTabs").append(_)}for(let v of n.eastIslands){let _=document.createElement("button");_.textContent=v.name,_.onclick=()=>m(v),b("eastTabs").append(_)}b("eastZoom").onclick=()=>{if(!u?.spot.east)return;if(n.local){m(u);return}let v={\u9493\u9C7C\u5C9B:12,\u8D64\u5C3E\u5C7F:3.5,\u9EC4\u5C3E\u5C7F:9,\u5357\u5C0F\u5C9B:6,\u5317\u5C0F\u5C9B:5}[u.name]||3.1;r({lon:u.lon,lat:u.lat,tilt:0,bearing:0,zoom:n.d0*6378.137/v},1090)};function x(){return(t.area===Fi?n.islands:n.sortedSpots).filter(_=>wr(_,{...t,landmarks:!0}))}let f=()=>{t.chosen=null,T(),s()};b("resetFilter").onclick=()=>{d(),C()};let d=()=>{t.kind=t.area="",o.value=""},S=()=>{t.landmarks=!0,b("landmarks").checked=!0};function y(){i("topicsPanel"),b("topicsPanel").hidden||(M(),h&&a.children[p.indexOf(h)]?.scrollIntoView({block:"nearest"}))}function M(){o.value=t.area,p=x(),a.replaceChildren(),a.scrollTop=0,b("spotCount").textContent=p.length+" \u5904";for(let _ of b("topicKinds").children)_.setAttribute("aria-pressed",_.dataset.kind===t.kind);for(let _ of p){let w=document.createElement("button");w.innerHTML='<span class="topicDot"></span><span></span><small></small>';let E=t.seaControl&&qn(_);w.style.setProperty("--mark",E?E.color:_.color),w.children[1].textContent=_.name,w.lastChild.textContent=E?E.name:t.area===Fi?_.name===_.spot.cluster?"\u7FA4\u5C9B\u6982\u89C8":_.spot.cluster:t.area?_.spot.kind:_.spot.group,w.onclick=()=>m(_),a.append(w)}if(!p.length){let _=document.createElement("p");_.textContent="\u8FD9\u4E2A\u4E13\u9898\u6CA1\u6709\u6B64\u7C7B\u5730\u6807\u3002\u5207\u5230\u300C\u5168\u90E8\u300D\u53EF\u6D4F\u89C8\u672C\u533A\u5176\u4ED6\u5730\u70B9\u3002",a.append(_)}let v=[t.area,t.kind].filter(Boolean).join(" \xB7 ");b("chooseKind").firstChild.textContent=v||"\u6D4F\u89C8\u4E0E\u7B5B\u9009\u5730\u6807",b("topics").classList.toggle("filtered",!!v&&t.landmarks),b("resetFilter").hidden=!v}function C(){h=null,S(),t.chosen?.spot&&!wr(t.chosen,t)&&f(),t.chosen?.spot&&(u=null),M(),s()}for(let v of new Set(n.special.map(_=>_.spot.group)))o.append(new Option(v,v)),v==="\u5357\u6D77\u4E0E\u4E1C\u5357\u4E9A"&&o.append(new Option(Fi,Fi));for(let v of["",...Object.keys(Zl)]){let _=document.createElement("button");_.dataset.kind=v,_.textContent=v||"\u5168\u90E8",v&&_.style.setProperty("--mark",Zl[v]),_.onclick=()=>{t.kind=v,C()},b("topicKinds").append(_)}o.onchange=()=>{t.area=o.value,t.kind="",C()},b("seaDashes").onchange=v=>{t.seaDashes=v.target.checked,s()},b("borders").onchange=v=>{t.borders=v.target.checked,!t.borders&&!t.political&&(t.picked=null),b("boundaryKey").hidden=!t.borders,s()},b("landmarks").onchange=v=>{t.landmarks=v.target.checked,t.landmarks||(d(),t.chosen?.spot&&!(t.seaControl&&We(t.chosen))&&f()),M(),s()},b("topics").onclick=b("chooseKind").onclick=y,b("closeSpot").onclick=f,b("spotTopic").onclick=()=>{t.area=u.spot.cluster&&!u.spot.east?Fi:u.spot.group,t.kind="",h=u,u=null,y(),s()};let A=v=>{let _=c.length;_&&u&&m(c[(c.indexOf(u)+_+v)%_])};b("prevSpot").onclick=()=>A(-1),b("nextSpot").onclick=()=>A(1);function T(){g.sync();let v=t.chosen?.spot&&(t.landmarks||t.seaControl&&We(t.chosen))?t.chosen:null;if(l.hidden=!v,v?.spot.east){let w=n.local?"\u8FD4\u56DE\u5217\u5C9B\u89C6\u89D2":"\u653E\u5927\u770B\u6D77\u5CB8\u7EBF";b("eastZoom").textContent!==w&&(b("eastZoom").textContent=w)}if(v===u)return;if(u=v,l.scrollTop=0,!v){g.render(null);return}!wr(v,t)&&!(t.seaControl&&We(v))&&d(),!t.kind&&!t.area?c=v.spot.east?n.eastIslands:v.spot.cluster?n.islands:n.sortedSpots.filter(w=>w.spot.group===v.spot.group):c=x();let _=v.spot;if(h=v,t.seaControl&&We(v)&&(c=g.filtered(),_.control||c.unshift(v)),l.style.setProperty("--mark",t.seaControl&&qn(v)?qn(v).color:v.color),b("spotName").textContent=_.name,b("spotType").textContent=_.kind,b("spotEn").textContent=_.en,b("spotTopic").textContent=_.east?"\u9493\u9C7C\u5C9B\u53CA\u5176\u9644\u5C5E\u5C9B\u5C7F":_.cluster?Fi:_.group,b("eastNote").hidden=!_.east,_.east){for(let w of b("eastTabs").children)w.setAttribute("aria-pressed",w.textContent===_.name);b("spotType").textContent="\u4E1C\u6D77"}if(b("islandNote").hidden=!!_.east||!_.cluster&&_.name!=="\u5357\u6D77",!b("islandNote").hidden){for(let[w,E]of Array.from(b("islandTabs").children).entries())E.setAttribute("aria-pressed",du[w]===_.cluster);_.cluster&&(b("spotType").textContent=_.name===_.cluster?"\u7FA4\u5C9B":_.cluster)}b("spotDesc").textContent=_.desc,g.render(v),b("spotLink").href=_.url,b("spotLink").title=new URL(_.url).hostname,b("spotIndex").textContent=t.seaControl&&We(v)&&!_.control?"\u9010\u4E2A\u770B":c.indexOf(v)+1+" / "+c.length,b("prevSpot").disabled=b("nextSpot").disabled=c.length<=1}return M(),{refresh:T,prepare(v){if(g.prepare(v),t.seaControl&&We(v)){u=null;return}S(),wr(v,t)||(d(),M()),u=null}}}var yu={\u9493\u9C7C\u5C9B:[-1,-25],\u8D64\u5C3E\u5C7F:[1,-12],\u9EC4\u5C3E\u5C7F:[1,-22],\u5317\u5C7F:[-1,-55],\u5357\u5C7F:[1,-36],\u98DE\u5C7F:[-1,38],\u5317\u5C0F\u5C9B:[1,0],\u5357\u5C0F\u5C9B:[1,37],\u66FE\u6BCD\u6697\u6C99:[1,-14],\u5357\u5A01\u5C9B:[-1,-23],\u666F\u5B8F\u5C9B:[-1,-4],\u9E3F\u5EA5\u5C9B:[1,-15],\u9A6C\u6B22\u5C9B:[1,29],\u8D39\u4FE1\u5C9B:[1,-18],\u5F39\u4E38\u7901:[-1,10],\u5149\u661F\u4ED4\u7901:[1,-20],\u5357\u5B50\u5C9B:[-1,-30],\u5317\u5B50\u5C9B:[1,-44],\u4EC1\u7231\u7901:[1,18],\u4ED9\u5BBE\u7901:[1,-22],\u897F\u6708\u5C9B:[1,-22],\u5357\u94A5\u5C9B:[1,-4],\u94C1\u7EBF\u7901:[-1,-28],\u4E1C\u6C99\u7FA4\u5C9B:[1,-15],\u4E1C\u6C99\u5C9B:[-1,8],\u897F\u6C99\u7FA4\u5C9B:[1,30],\u73CA\u745A\u5C9B:[-1,-32],\u91D1\u94F6\u5C9B:[-1,36],\u7518\u6CC9\u5C9B:[-1,0],\u6C38\u5174\u5C9B:[1,8],\u8D75\u8FF0\u5C9B:[-1,-14],\u4E1C\u5C9B:[1,7],\u4E2D\u5EFA\u5C9B:[-1,0],\u4E2D\u6C99\u7FA4\u5C9B:[1,-26],\u4E2D\u6C99\u5927\u73AF\u7901:[-1,10],\u9EC4\u5CA9\u5C9B:[1,0],\u5357\u6C99\u7FA4\u5C9B:[1,20],\u4E2D\u4E1A\u5C9B:[1,-24],\u6E1A\u78A7\u7901:[-1,-5],\u592A\u5E73\u5C9B:[1,-12],\u5357\u85B0\u7901:[-1,3],\u8D64\u74DC\u7901:[-1,12],\u4E1C\u95E8\u7901:[1,6],\u7F8E\u6D4E\u7901:[1,0],\u6C38\u6691\u7901:[-1,-10],\u534E\u9633\u7901:[-1,9]},xu="\u6C38\u5174\u5C9B \u9EC4\u5CA9\u5C9B \u4E1C\u6C99\u5C9B \u4E2D\u6C99\u5927\u73AF\u7901 \u4E2D\u5EFA\u5C9B \u592A\u5E73\u5C9B \u4E2D\u4E1A\u5C9B \u7F8E\u6D4E\u7901 \u6C38\u6691\u7901 \u5357\u5A01\u5C9B \u5F39\u4E38\u7901 \u4EC1\u7231\u7901 \u66FE\u6BCD\u6697\u6C99 \u4ED9\u5BBE\u7901 \u6E1A\u78A7\u7901 \u5357\u5B50\u5C9B \u5317\u5B50\u5C9B \u94C1\u7EBF\u7901 \u897F\u6708\u5C9B \u725B\u8F6D\u7901".split(" "),my=n=>xu.includes(n.name)?xu.indexOf(n.name):50;function vu(n,t,e,i){let{s:r,w:s,h:o,ppd:a}=n;if(a<6)return;let l=[],c=([h,m,g,x])=>h>=1&&m>=1&&g<s&&x<o&&!e.some(([f,d,S,y])=>h<S+3&&m<y+3&&g>f-3&&x>d-3);for(let h of n.islands){if(!Ro(h,r))continue;let m=n.project(h);if(!m||m[2]<.2)continue;let[g,x]=m;c([g-1,x-1,g+1,x+1])&&l.push({p:h,x:g,y:x,ink:qn(h).color,active:h===r.chosen,priority:h===r.chosen?-1:my(h)})}if(!l.length)return;l.sort((h,m)=>h.priority-m.priority);let p=[],u=[];for(let h of l){let{x:m,y:g,p:x,active:f}=h,d=Math.min(...l.filter(M=>M!==h).map(M=>Math.hypot(m-M.x,g-M.y))),S=(f?10:7)*i;h.radius=(f?6.5:At(d*.44/i,3,5.3))*i,e.push([m-S,g-S,m+S,g+S]);let y=n.compact?12:8;u.push([m-y,g-y,m+y,g+y,x,[m,g]])}t.save(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(let h of l){let{p:m,x:g,y:x,ink:f,active:d,priority:S}=h;if(!d&&!r.controlFilter&&(a<11||a<20&&S>10||a<50&&S>13||a<70&&S>19))continue;let[y,M]=yu[m.name]||[1,0],C=(m.name.length*(d?7.5:6.6)+8)*i,A=(d?14:11.5)*i,T=null;for(let v of[0,24,52,88,118]){for(let _ of[y,-y]){let w=g+_*(C+(17+v)*i);for(let E of[0,M,27,-27,52,-52,78,-78,104,-104]){let I=x+E*i,L=Math.hypot(v+17,E)+(_===y?0:12);if(T&&L>=T.cost)continue;let N=[w-C,I-A,w+C,I+A];if(!c(N))continue;let W=w-_*C,B=At(x,I-A*.55,I+A*.55);p.some(X=>[.25,.5,.75,.92].some(H=>Math.abs(g+H*(W-g)-X.cx)<X.b&&Math.abs(x+H*(B-x)-X.cy)<X.r))||(T={cx:w,cy:I,b:C,r:A,box:N,cost:L,endX:W,endY:B})}}if(T&&T.cost<v+40)break}T&&(e.push(T.box),p.push({...h,...T}),n.hits.push([...T.box,m]),t.beginPath(),t.moveTo(g,x),t.lineTo(T.endX,T.endY),t.strokeStyle="#001327da",t.lineWidth=3*i,t.stroke(),t.strokeStyle=f,t.lineWidth=1.25*i,t.stroke())}n.hits.push(...u);for(let{x:h,y:m,p:g,ink:x,active:f,radius:d}of l.reverse()){if(t.beginPath(),uu(g)){let S=1.22*d;t.moveTo(h,m-S),t.lineTo(h+S,m),t.lineTo(h,m+S),t.lineTo(h-S,m),t.closePath()}else t.arc(h,m,d,0,Math.PI*2);t.fillStyle=x,t.fill(),t.strokeStyle="#031426",t.lineWidth=1.45*i,t.stroke(),f&&(t.beginPath(),t.arc(h,m,10*i,0,Math.PI*2),t.strokeStyle="#fff",t.stroke())}for(let{p:h,ink:m,active:g,cx:x,cy:f,b:d,r:S}of p)t.beginPath(),t.roundRect(x-d,f-S,d*2,S*2,6*i),t.fillStyle=g?m:"#031a2ef2",t.fill(),t.strokeStyle=g?"#fff":m+"b0",t.lineWidth=i,t.stroke(),t.font="600 "+(g?15:13)*i+'px "Microsoft YaHei UI","PingFang SC",sans-serif',t.fillStyle=g?"#061526":m,t.fillText(h.name,x,f);t.restore()}function _u(n,t,e,i,r){let{s,w:o,h:a}=n,l=s.chosen?.spot?.cluster,c=new Set;if(!s.landmarks||n.ppd<10||n.local&&s.tilt>45)return c;let p=(h,m,g,x)=>h-g>2&&m-x>2&&h+g<o-2&&m+x<a-2&&!e.some(([f,d,S,y])=>h-g<S+3&&m-x<y+3&&h+g>f-3&&m+x>d-3),u=[];for(let h of[s.chosen,...i]){if(!h?.spot?.cluster||c.has(h)||s.seaControl&&!h.spot.east)continue;let m=h.spot.cluster===l;if(!(n.ppd>=(h.spot.east?h.spot.rank===1?12:95:78))&&(!m||n.ppd<28))continue;let x=n.project(h);!x||x[2]<.2||!p(x[0],x[1],2,2)||u.some(f=>Math.hypot(f.x-x[0],f.y-x[1])<(h.spot.east?2:4)*r)||(c.add(h),u.push({p:h,x:x[0],y:x[1],active:h===s.chosen}))}t.save(),t.textAlign="center",t.textBaseline="middle";for(let{x:h,y:m,active:g}of u){let x=(g?8:3)*r;e.push([h-x,m-x,h+x,m+x])}for(let h of u){let{p:m,x:g,y:x,active:f}=h,[d,S]=m.spot.east&&n.ppd<100?[m.name==="\u8D64\u5C3E\u5C7F"?1:-1,-37]:yu[m.name]||[1,0],y=(m.name.length*(f?7.5:6.6)+7)*r,M=(f?13:11.5)*r,C=!1;for(let A of[0,24,54,94]){for(let T of[d,-d]){let v=g+T*(y+(20+A)*r);for(let _ of[S,0,-30,30,-56,56]){let w=x+_*r;if(!p(v,w,y,M))continue;let E=[v-y,w-M,v+y,w+M];e.push(E),n.hits.push([...E,m]),Object.assign(h,{cx:v,cy:w,b:y,r:M}),t.beginPath(),t.moveTo(g,x),t.lineTo(v-T*y,At(x,w-M*.55,w+M*.55)),t.strokeStyle="#041f34cf",t.lineWidth=3*r,t.stroke(),t.strokeStyle=f?"#91ffe4":"#efbfd9",t.lineWidth=1.1*r,t.stroke(),C=!0;break}if(C)break}if(C)break}!C&&f&&c.delete(m)}for(let{p:h,x:m,y:g,active:x,cx:f,cy:d,b:S,r:y}of u){if(!c.has(h))continue;let M=x?"#97ffe5":h.color;t.beginPath(),t.arc(m,g,(x?5:3.5)*r,0,Math.PI*2),t.fillStyle=M,t.fill(),t.strokeStyle="#061e32",t.lineWidth=1.5*r,t.stroke(),x&&(t.beginPath(),t.arc(m,g,8*r,0,Math.PI*2),t.strokeStyle=M,t.stroke()),n.hits.push([m-5,g-5,m+5,g+5,h]),f!=null&&(t.beginPath(),t.roundRect(f-S,d-y,2*S,2*y,6*r),t.fillStyle=x?"#062437f5":"#061d33df",t.fill(),t.lineWidth=1*r,t.strokeStyle=x?M:"#e2dbef4d",t.stroke(),t.font="600 "+(x?15:13)*r+'px "Microsoft YaHei UI","PingFang SC",sans-serif',t.fillStyle=x?M:"#ffd1e8",t.fillText(h.name,f,d))}return t.restore(),c}function Mu(n,t,{goto:e,dirty:i}){let r=n.countriesByCode,s=b("selectedCountry"),o=b("partsList");for(let m of r.values())m.main=n.places.find(g=>g.type==="country"&&g.name===m.name),m.extra=[],m.main&&(m.main.polity=m);let a=n.parts=n.exclaves.map(([m,g,x,f,d,S])=>{let y=r.get(m),M=g+" \xB7 "+x,C=n.special.find(T=>T.name===M);if(C)return Object.assign(C,{sub:x,owner:y,polity:y,min:S}),y.extra.push(C),C;let A={name:M,sub:x,owner:y,polity:y,type:"country",lon:f,lat:d,n:fe(f,d),h:n.baseHeight(f,d),min:S,priority:5,rank:1,terms:[x,g+x]};return x==="\u963F\u62C9\u65AF\u52A0"&&A.terms.push("alaska","\u963F\u62C9\u65AF\u52A0\u5DDE","\u7F8E\u56FD\u963F\u62C9\u65AF\u52A0\u5DDE"),x==="\u590F\u5A01\u5937"&&A.terms.push("hawaii","\u590F\u5A01\u5937\u5DDE","\u590F\u5A01\u5937\u7FA4\u5C9B"),y.extra.push(A),A}).sort((m,g)=>m.min-g.min);n.places.push(...a.filter(m=>!m.spot));let l=r.get("CHN"),c=[["\u9999\u6E2F","hong kong","hongkong","hkg","\u9999\u6E2F\u7279\u533A"],["\u6FB3\u95E8","macau","macao","mac","\u6FB3\u9580","\u6FB3\u95E8\u7279\u533A"]];l.extra.unshift(...c.map(([m,...g])=>{let x=n.places.find(d=>d.type==="city"&&d.name===m),f=[m,"\u4E2D\u56FD"+m,m+"\u7279\u522B\u884C\u653F\u533A","\u4E2D\u56FD"+m+"\u7279\u522B\u884C\u653F\u533A",...g];return Object.assign(x,{name:"\u4E2D\u56FD \xB7 "+m,sub:m,owner:l,polity:l,sar:!0,min:76,terms:f}),a.push(x),x}));for(let m of n.special)m.spot.cluster&&Object.assign(m,{polity:l,color:l.color});l.extra.push(...n.eastIslands.filter(m=>m.spot.rank===1),...n.archipelagos);let p=null,u=[];function h(){let m=t.picked;if(s.hidden=!m||t.sailing||t.learning||!t.borders&&!t.political,!m||s.hidden){p=null;return}p!==m&&(b("selectedName").textContent=m.name,b("selectedSwatch").style.setProperty("--swatch",m.color),u=[m.main,...m.extra].filter(Boolean),o.replaceChildren(new Option("\u67E5\u770B\u5404\u5730 \xB7 "+u.length,"")),u.forEach((f,d)=>o.add(new Option(f.sub||(f.spot?.east?f.name:f.spot?.cluster)||{CHN:"\u4E2D\u56FD\u5927\u9646",USA:"\u7F8E\u56FD\u672C\u571F",MYS:"\u9A6C\u6765\u534A\u5C9B",GBR:"\u5927\u4E0D\u5217\u98A0\u5C9B",JPN:"\u672C\u5DDE\u5C9B",NZL:"\u5357\u5C9B"}[m.code]||m.name+"\uFF08\u4E3B\u8981\u90E8\u5206\uFF09",String(d)))),o.hidden=u.length<=1,p=m);let g=t.chosen?.spot?.cluster&&!t.chosen.spot.east?u.findIndex(f=>f.name===t.chosen.spot.cluster):u.indexOf(t.chosen),x=g<0?"":String(g);o.value!==x&&(o.value=x)}return o.onchange=()=>{o.value!==""&&e(u[+o.value])},b("clearPick").onclick=()=>{t.chosen?.polity&&(t.chosen=null),t.picked=null,i()},b("political").onchange=m=>{t.political=m.target.checked,b("colorSettings").hidden=!t.political,!t.political&&!t.borders&&(t.picked=null),i()},b("partNames").onchange=m=>{t.partNames=m.target.checked,t.partNames&&!t.names&&(t.names=!0,b("names").setAttribute("aria-pressed",!0)),!t.partNames&&t.chosen?.sub&&(t.chosen=null),i()},b("tint").oninput=m=>{t.tint=+m.target.value,b("tintText").textContent=t.tint+"%",i()},{refresh:h}}function bu(n,t){let e=!n.s.flat;if(t.sar){let r=Math.min(390,n.w*.54,n.h*.48);return{lon:113.86,lat:22.35,zoom:e?At(r*n.d0*180/(Math.PI*n.focal),3,n.d0*6378/515):At(r*360/n.mapWidth,18,290)}}if(t.sub==="\u590F\u5A01\u5937")return{lon:-157.7,lat:20.7,zoom:e?7.2:12};if(t.sub==="\u963F\u62C9\u65AF\u52A0")return{lon:-141,lat:59,zoom:e?2.45:3.95};if(t.polity?.code==="CHN"&&!t.sub)return{lon:105,lat:28.3,zoom:e?n.compact?1.75:2.05:3.45};if(t.polity?.code==="USA"&&!t.sub)return{lon:-123,lat:45,zoom:e?1.74:2.2};let i=At(t.min*1.55,16,400);return{lon:t.lon,lat:t.lat,zoom:e?At(i*n.d0*180/(Math.PI*n.focal),2.75,n.d0*6378/515):At(i*360/n.mapWidth,1.8,18)}}function Su(n,t){let e=b("countryReadout"),i=n.s,r=(i.political||i.borders)&&!i.sailing&&!i.learning?n.countryAt(...t):null;e.hidden=!r,r&&e.textContent!==r.name&&(e.textContent=r.name,e.style.setProperty("--swatch",r.color))}function wu(n,t,e,i){let{s:r,w:s,h:o}=n,a=new Set,l=i?2.3:n.compact?.86:1;if(!r.names||!r.partNames||r.learning||n.local&&r.tilt>40&&!r.chosen?.sub)return a;let c=r.chosen?.sub?[r.chosen,...n.parts.filter(u=>u!==r.chosen)]:n.parts,p='"Microsoft YaHei UI","PingFang SC","Noto Sans SC",sans-serif';t.save(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(let u of c){if(r.chosen?.name===u.sub)continue;let h=u===r.chosen,m=u.polity===r.picked,g=u.sub==="\u963F\u62C9\u65AF\u52A0",x=u.min*(m?.42:1)*(n.compact?.87:1);if(u.sar&&!i&&(x=r.chosen?.sar?0:m?11:26),!h&&n.ppd/(i?1.05:1)<x&&!g||!h&&r.sailing&&!m&&n.ppd<32)continue;let f=n.project(u);if(!f||f[2]<.18)continue;let[d,S,y]=f;if(d<1||S<5||d>s-1||S>o-5)continue;let M=u.owner.name,C=g||h||m,A=C?14:12.5,T=C?12:11;t.font="600 "+A*l+"px "+p;let v=Math.max(t.measureText(M).width,u.sub.length*T*l)/2+7*l,_=18*l,w=u.sar||!g&&n.ppd<u.min*3.4,E,I,L,N,W,B,X=v+14*l,H=_+13*l,V=[[0,0],[0,-H],[0,H],[X,-H*.6],[-X,-H*.6],[X,H*.6],[-X,H*.6],[X,0],[-X,0]];if(u.sar){let ot=u.sub==="\u9999\u6E2F"?1:-1,ft=n.ppd<85?-H:H;V.unshift([ot*(X+8*l),ft],[ot*(X+8*l),0],[ot*X*.57,-H*1.72],[0,-H*1.65])}else w&&V.push(V.shift());if(!V.some(([ot,ft])=>(W=d+ot,B=S+ft,E=W-v,I=W+v,L=B-_,N=B+_,E>3&&I<s-3&&L>4&&N<o-4&&!e.some(J=>E<J[2]+2&&I>J[0]-2&&L<J[3]+2&&N>J[1]-2))))continue;!i&&!r.sailing&&n.hits.push([E,L,I,N,u]),e.push([E,L,I,N]),a.add(u.sub),u.sub==="\u590F\u5A01\u5937"&&a.add("\u590F\u5A01\u5937\u7FA4\u5C9B"),t.globalAlpha=h?1:Math.max(.7,y);let tt=W!==d||B!==S;tt&&(t.beginPath(),t.moveTo(d,S),t.lineTo(At(d,E,I),At(S,L,N)),t.strokeStyle="#062639",t.lineWidth=3*l,t.stroke(),t.strokeStyle="#edffff",t.lineWidth=1.2*l,t.stroke(),t.beginPath(),t.arc(d,S,3*l,0,Math.PI*2),t.fillStyle=u.owner.color,t.fill(),t.strokeStyle="#07273f",t.lineWidth=1.4*l,t.stroke(),e.push([d-4,S-4,d+4,S+4]),u.sar&&!i&&!r.sailing&&n.hits.push([d-4,S-4,d+4,S+4,u])),(tt||h)&&(t.beginPath(),t.roundRect(E,L,I-E,N-L,7*l),t.fillStyle=h?"#0b2739f5":"#071e32dc",t.fill(),t.lineWidth=1.15*l,t.strokeStyle=h?"#9affde":"#c4e4ff4d",t.stroke());for(let[ot,ft,J,j]of[[M,-7,A,600],[u.sub,8,T,500]])t.font=j+" "+J*l+"px "+p,t.fillStyle=ft<0?h?"#99ffe0":"#ffffff":tt||h?"#c7deef":"#fff4cd",!tt&&!h&&(t.strokeStyle="#081d2be0",t.lineWidth=3.3*l,t.strokeText(ot,W,B+ft*l)),t.fillText(ot,W,B+ft*l)}return t.restore(),a}var Tu={continent:"\u5927\u6D32",ocean:"\u5927\u6D0B",landmark:"\u5730\u8C8C",peak:"\u5C71\u5CF0",city:"\u57CE\u5E02",country:"\u56FD\u5BB6\u548C\u5730\u533A",sea:"\u6D77\u57DF"},gy={ocean:0,continent:1,country:2,sea:3,city:4,peak:5,landmark:6},xy={ocean:[0],continent:[0],country:[0,3.3,7.5,13,22],sea:[0,3.9,7.5,12,18],landmark:[0,6.1,10,15,23],peak:[0,6,10,16,24],city:[4.3,7.8,13,19,29]},yy='"Microsoft YaHei UI","PingFang SC","Noto Sans SC",sans-serif',vy=new Set("\u5357\u6C99\u7FA4\u5C9B \u5357\u5A01\u5C9B \u666F\u5B8F\u5C9B \u9E3F\u5EA5\u5C9B \u4E2D\u4E1A\u5C9B \u9A6C\u6B22\u5C9B \u8D39\u4FE1\u5C9B \u5F39\u4E38\u7901 \u5149\u661F\u4ED4\u7901 \u592A\u5E73\u5C9B \u6C38\u6691\u7901 \u7F8E\u6D4E\u7901 \u6E1A\u78A7\u7901 \u66FE\u6BCD\u6697\u6C99".split(" ")),_y="#ffe3a5",My=[["\u4F0A\u6717",56.6,28.7],["\u963F\u66FC",56.95,23.58],["\u963F\u66FC",56.32,26.18],["\u5361\u5854\u5C14",51.2,25.5],["\u6C99\u7279\u963F\u62C9\u4F2F",50.18,24.45],["\u4FC4\u7F57\u65AF",41.4,49.9],["\u4E4C\u514B\u5170",35,49.3],["\u4E4C\u514B\u5170",31.7,47.95],["\u57C3\u53CA",33.35,30.57],["\u7F8E\u56FD",-81.7,27.7],["\u7F8E\u56FD",-80.65,26.25],["\u58A8\u897F\u54E5",-88.5,20.5],["\u4E2D\u56FD",111.55,22.87],["\u8D8A\u5357",107.86,14.38],["\u5370\u5EA6\u5C3C\u897F\u4E9A",114.7,.45],["\u9A6C\u6765\u897F\u4E9A",118,5.17],["\u571F\u8033\u5176",33.13,40.84],["\u571F\u8033\u5176",29.6,40.87],["\u5DF4\u57FA\u65AF\u5766",62.94,26.4],["\u83F2\u5F8B\u5BBE",125,7.6],["\u5DF4\u62FF\u9A6C",-80.6,8.15]];function by(n,t,e){let i=new Set,r=s=>{if(!s)return!1;let o=n.project(s);if(!o)return!1;let[a,l]=o;return a>48&&a<n.w-48&&l>80&&l<n.h-94&&!e.some(c=>a>c[0]-40&&a<c[2]+40&&l>c[1]-16&&l<c[3]+16)};n.countryAnchors||(n.countryAnchors=My.map(([s,o,a])=>{let l=n.places.find(c=>c.name===s&&c.type==="country");return{orig:l,alt:{...l,orig:l,lon:o,lat:a,n:fe(o,a),h:n.baseHeight(o,a)}}}));for(let{orig:s,alt:o}of n.countryAnchors){if(!s||i.has(s)||!r(o)||r(s))continue;let a=t.indexOf(s);a>-1&&(t[a]=o,i.add(s))}}function Eu(n){let t=new Set,e=JSON.parse(b("catalog").textContent).concat([["\u5317\u6781\u70B9",0,90,"landmark",5,"North Pole"],["\u5357\u6781\u70B9",0,-90,"landmark",5,"South Pole"]]).filter(i=>{i[0]==="\u5317\u6D77"&&i[3]==="city"&&(i[0]="\u5317\u6D77\u5E02");let r=i[0];return t.has(r)?!1:(t.add(r),!0)}).map(([i,r,s,o,a,l])=>{let c={name:i,lon:r,lat:s,type:o,rank:a,en:l,n:fe(r,s),h:n.height(r,s)};return c.priority=a*12+gy[o],c.min=xy[o][a-1]??15,(i==="\u5317\u4EAC"||i==="\u4E1C\u4EAC")&&(c.min=3.6),i==="\u73E0\u7A46\u6717\u739B\u5CF0"&&(c.min=4.9),c});n.places=e.sort((i,r)=>i.priority-r.priority),n.hits=[]}var Jl=(n,t)=>Math.abs(t).toFixed(2)+"\xB0 "+(t<0?"S":"N")+"   "+Math.abs(n).toFixed(2)+"\xB0 "+(n<0?"W":"E");function Po(n,t,e){let i=null,r=1/0;for(let s of n.hits){if(t<s[0]||e<s[1]||t>s[2]||e>s[3])continue;if(!s[5])return i||s[4];let o=Math.hypot(t-s[5][0],e-s[5][1]);o<r&&(r=o,i=s[4])}return i}function Io(n,t){let{s:e}=n,i=t&&n.locate(...t),r=e.chosen,s=i?"\u6307\u9488\u4F4D\u7F6E":r?"\u9644\u8FD1\u5730\u5F62":"\u89C6\u91CE\u4E2D\u5FC3";i||(i=r&&!r.hydro?[r.lon,r.lat]:[e.lon,e.lat]),r?.hydro&&!t&&(s="\u89C6\u91CE\u4E2D\u5FC3");let o=t&&e.hydrology&&(Po(n,...t)||n.hydro?.pick(n,...t));if(o?.hydro){b("countryReadout").hidden=!0,b("height").textContent=o.name,b("subject").textContent=o.hydro.kind==="lake"?"\u6E56\u6CCA \xB7 \u70B9\u5F00\u67E5\u770B":"\u6CB3\u6D41 \xB7 \u70B9\u5F00\u67E5\u770B",b("location").textContent=Jl(...i);return}let a=e.seaControl&&!e.sailing&&!e.learning&&!n.local&&(t?Po(n,...t):r);if(a?.spot?.control){let h=qn(a),m=b("countryReadout");m.hidden=!1,m.textContent!==h.name&&(m.textContent=h.name,m.style.setProperty("--swatch",h.color));let g=(x,f)=>{b(x).textContent!==f&&(b(x).textContent=f)};g("height",a.name),g("subject",a.spot.control.status),g("location",Jl(a.lon,a.lat));return}Su(n,i);let l=n.height(...i),c=n.ocean(...i,l),p=(c?"\u6C34\u6DF1\u7EA6 ":"\u6D77\u62D4\u7EA6 ")+Math.round(c?Math.abs(l):l).toLocaleString("zh-CN")+" \u7C73";c&&i[0]>123.3&&i[0]<124.7&&i[1]>25.6&&i[1]<26.08&&n.countryAt(...i)?.code==="CHN"&&(p="\u5C9B\u5C7F",s="\u6682\u65E0\u8BE5\u70B9\u9AD8\u7A0B"),s==="\u9644\u8FD1\u5730\u5F62"&&r.spot&&!n.local&&(p="\u5730\u6807\u4F4D\u7F6E",s=r.spot.kind==="\u533A\u57DF"?"\u533A\u57DF\u4EE3\u8868\u70B9":r.spot.kind),s==="\u9644\u8FD1\u5730\u5F62"&&r.elevation&&(p=Math.round(r.elevation).toLocaleString("zh-CN")+" \u7C73",s="\u5C71\u5CF0\u53C2\u8003\u6D77\u62D4"),s==="\u9644\u8FD1\u5730\u5F62"&&r.name==="\u73E0\u7A46\u6717\u739B\u5CF0"&&(p="8,848.86 \u7C73",s="\u5CF0\u9876\u96EA\u9762\u9AD8\u7A0B"),b("height").textContent!==p&&(b("height").textContent=p),b("subject").textContent!==s&&(b("subject").textContent=s);let u=n.local?Math.abs(i[1]).toFixed(4)+"\xB0 "+(i[1]<0?"S":"N")+"   "+Math.abs(i[0]).toFixed(4)+"\xB0 "+(i[0]<0?"W":"E"):Jl(...i);b("location").textContent!==u&&(b("location").textContent=u)}function Sy(n,t,e,i,r){n.lineWidth=1.4,n.strokeStyle="#082337",n.fillStyle=r?"#a0ffe4":_y,r&&(n.beginPath(),n.arc(t,e,8,0,Math.PI*2),n.strokeStyle="#99ffe5",n.stroke(),n.strokeStyle="#052335"),n.beginPath(),i?(n.moveTo(t,e-4),n.lineTo(t+4,e+3),n.lineTo(t-4,e+3),n.closePath()):n.arc(t,e,r?4:2.8,0,Math.PI*2),n.fill(),n.stroke()}function Au(n,t=!1){let{w:e,h:i,s:r,compact:s}=n,o=b("labels").getContext("2d"),a=n.ppd;o.clearRect(0,0,e,i);let l=n.hits=[];if(!r.industry&&!r.names&&!r.landmarks&&!r.learning&&!r.sailing&&!r.seaControl&&!r.mountainNames&&!r.hydrology&&!r.seaDashes&&!r.geography){(n.hydro.traces?.length||n.hydro.paths?.length)&&(n.hydro.traces=[],n.hydro.paths=[]);return}let c=r.sailing||r.learning,p=[],u=t?2.45:s?.88:1;t?a/=1.12:r.flat?a=Math.min(a,5.5*r.zoom):a=Math.min(a*.67,4.95*r.zoom);let h=[],m=new Set;if(r.landmarks&&!t&&!c&&!r.industry&&!r.riverTour)for(let v of n.sortedSpots){if(!wr(v,r)||n.local&&v.type==="peak"||v.spot.cluster==="\u5357\u6C99\u7FA4\u5C9B"&&n.ppd<133&&!vy.has(v.name)&&v!==r.chosen||v.spot.east&&v.spot.rank>1&&n.ppd<84&&v!==r.chosen)continue;let _=n.archipelagos.includes(v)||v.spot.east&&v.spot.rank===1?7.5:[0,10.5,20,34][v.spot.rank],w=r.area||r.kind?.43:r.chosen?.spot?.group===v.spot.group&&a>10?.58:1;a>=_*w*(s?.7:1)&&(h.push(v),m.add(v))}!c&&h.length&&h.sort((v,_)=>Number(n.archipelagos.includes(_))-Number(n.archipelagos.includes(v)));let g=r.names||r.mountainNames?n.places.filter(v=>(r.names||v.type==="peak"||v.name.endsWith("\u5C71\u8109"))&&(!v.sub||v.sar&&!r.partNames)&&v.type!=="spot"&&!m.has(v)&&(!c||r.sailing&&v.type==="country")):[],x=!t&&s;if(!t&&!document.body.classList.contains("noUI")){let v=[".brand","nav","#highControls","#sectionChart","#shape","#spotCard","#hydroCard","#streamPanel","#streamTransport","#geoPanel","#riverAttribution","#regionCredit","#controlLegend","#selectedCountry","#voyage","#historyPanel",".tools",".rail",".bar","#status","#hint"];for(let _ of v){let w=document.querySelector(_).getBoundingClientRect();w.width>0&&p.push([w.left-3,w.top-3,w.right+3,w.bottom+3])}}if(n.hydro?.draw?.(n,o,u,t),!t&&r.riverTour&&n.stream.drawStops(o,p),t||n.drawJourneys?.(o,p),!t&&r.geography&&n.geo.draw(o,p),r.industry&&!t&&!c&&n.biz.draw(o,p),r.chosen?.sar)for(let v of g.filter(_=>_.name==="\u6DF1\u5733"||_.name==="\u73E0\u6D77"))g.splice(g.indexOf(v),1),h.unshift(v);if(r.seaDashes&&!n.local&&n.ppd>10&&n.ppd<160)for(let v of n.dashes)for(let _=0;_<v.length;_+=2){let[w,E]=v[_],I=n.project({lon:w,lat:E,n:fe(w,E),h:0});I&&I[2]>.2&&I[0]>0&&I[0]<e&&I[1]>0&&I[1]<i&&p.push([I[0]-3,I[1]-3,I[0]+3,I[1]+3])}!r.learning&&!t&&!n.local&&r.names&&a>15&&by(n,g,p);let f=r.seaControl&&!t&&!c&&!n.local;f&&(h=h.filter(v=>!We(v)),vu(n,o,p,u));let d=!t&&!c?_u(n,o,p,h,u):null,S=p.length;if(n.ppd<70)for(let v of n.archipelagos){if(!m.has(v))continue;let _=n.project(v);_&&p.push([_[0]-6,_[1]-6,_[0]+6,_[1]+6])}let y=p.length-S,M=wu(n,o,p,t);p.splice(S,y),n.hydro?.labels?.(n,o,p,u,t,!0);let C=g.find(v=>v===r.picked?.main||v.orig===r.picked?.main&&!!v.orig);C&&g.splice(g.indexOf(C),1);let A=[...r.chosen&&(r.chosen.spot&&r.landmarks||r.names)?[r.chosen]:[],...C?[C]:[],...h,...g];o.textBaseline="middle",o.lineJoin="round",o.textAlign="center";let T=!1;for(let v of A){let _=r.chosen===v;if(r.industry&&!t&&!_&&!(v.type==="country"||v.type==="city"||v.type==="ocean")||r.riverTour&&(n.stream.names.has(v.name)||v.type==="peak"||v.type==="landmark"||v.type==="city"&&v.rank>(n.ppd<55?2:4))||v.hydro||v.waterDuplicate||d?.has(v)||f&&We(v)||!_&&!r.mountainNames&&(v.type==="peak"||v.name.endsWith("\u5C71\u8109"))||v.sub&&M.has(v.sub)||!_&&M.has(v.name)||_&&T)continue;_&&(T=!0);let w=m.has(v)||_&&v.spot&&r.landmarks&&!t,E=v.type,I=E==="city",L=E==="country",N=E==="continent",W=E==="ocean"||E==="sea",B=E==="ocean"||N;if(!_&&!w&&(n.local&&(B||L||E==="sea")||!n.local&&v.min===23&&E==="landmark"&&v.rank===5&&n.closeup.data.at(v.lon,v.lat)||v!==C&&a<(v.sar?13:v.min)*(x?.8:1)||!t&&!r.flat&&r.zoom<1.24&&v.rank>=2&&!["sea","country"].includes(E)||B&&!t&&(N&&(r.zoom>2.3||r.picked)||E==="ocean"&&r.zoom>5.6)||r.flat&&r.zoom<1.3&&v.rank>2&&!t))continue;let X=n.project(v);if(!X)continue;let[H,V,Y]=X;if(H<0||H>e||V<0||V>i||Y<.23)continue;let tt=_||w||I||E==="peak",ot=_?15:w?v.spot.rank===1?14:13:n.local?13.5:B?N?20:17:L?v.rank===1?15:13.5:W?13:12.5;r.flat&&r.zoom<1.45&&!t&&(ot-=1),ot*=u;let ft=(w?0:B?4.5:L&&v.name.length<=3?1.7:W?1.1:0)*u,J=v.name.length*ot+(v.name.length-1)*ft,j=tt?-(_?23:14)*u:0;N&&E==="continent"&&v.name==="\u5927\u6D0B\u6D32"&&(j=-Math.min(28*u,6*a)),N&&v.name==="\u5357\u7F8E\u6D32"&&(j=-Math.min(30*u,5*a));let O=V+j,G=O-ot*.58,z=O+ot*.58,K=H-J/2,ct=H+J/2;tt&&(z=Math.max(z,V+4*u));let vt=(B?10:w?4:I?5:7)*u,yt=(B?6:w?3:4)*u,F=H,k=_&&w&&["\u970D\u5C14\u6728\u5179\u6D77\u5CE1","\u6556\u5FB7\u8428\u6E2F","\u9A6C\u516D\u7532\u6D77\u5CE1","\u963F\u5DF4\u65AF\u6E2F","\u54C8\u74E6\u90A3","\u65B0\u52A0\u5761\u6E2F","\u9A6C\u5C3C\u62C9\u6E2F","\u52A0\u6C99\u5730\u5E26"].includes(v.name)&&H+J+50<e;k&&(F=H+J/2+34*u,O=V-19*u,K=F-J/2,ct=F+J/2,G=O-ot*.58,z=O+ot*.58,c||l.push([H-10,V-10,H+10,V+10,v]),p.push([H-9,V-9,H+9,V+9]));let kt=(xt,_t,gt,Gt)=>xt<3||gt>e-3||_t<3||Gt>i-2||p.some(Ct=>xt<Ct[2]+vt&&gt>Ct[0]-vt&&_t<Ct[3]+yt&&Gt>Ct[1]-yt);if(w&&!_&&kt(K,G,ct,z)){let xt=J*.5,_t=ot*.6,gt=5*u;if(kt(H-gt,V-gt,H+gt,V+gt))continue;let Gt=[[H,V+15*u],[H+xt+10*u,V],[H-xt-10*u,V],[H+xt+9*u,V-14*u],[H-xt-9*u,V-14*u]].find(([Ct,D])=>!kt(Ct-xt,D-_t,Ct+xt,D+_t));if(!Gt)continue;[F,O]=Gt,K=F-xt,ct=F+xt,G=O-_t,z=O+_t,c||l.push([H-gt-2,V-gt-2,H+gt+2,V+gt+2,v]),p.push([H-gt,V-gt,H+gt,V+gt])}if(!(K<3||ct>e-3||G<3||z>i-2)&&!(!_&&!t&&!r.flat&&r.zoom<1.2&&Math.hypot(Math.abs(H-e/2)+J*.32,Math.abs(O-i/2)+ot*.5)>n.focal/Math.sqrt((1+n.dist)**2-1)-4)&&!(!_&&!w&&p.some(xt=>K<xt[2]+vt&&ct>xt[0]-vt&&G<xt[3]+yt&&z>xt[1]-yt))){if(p.push(_?[K-10,G-5,ct+10,z+3]:[K,G,ct,z]),c||l.push([K-5,G-5,ct+5,z+5,v.orig||v]),o.save(),o.globalAlpha=_?1:Y*(B?.92:1),tt&&(o.save(),o.translate(H,V),o.scale(u,u),w&&!_?(o.fillStyle=v.color,o.strokeStyle="#072031",o.lineWidth=1.6,o.beginPath(),v.spot.kind==="\u6E2F\u53E3"?o.roundRect(-4.1,-4.1,8.2,8.2,1.7):v.spot.kind==="\u6C34\u9053"||v.spot.kind==="\u5C9B\u5C7F"?(o.rotate(.785398),o.rect(-3.6,-3.6,7.2,7.2)):o.arc(0,0,4,0,Math.PI*2),o.fill(),o.stroke()):Sy(o,0,0,E==="peak",_),o.restore()),o.font=(B||_||w||t&&L?"600 ":"400 ")+ot+"px "+yy,_&&(k&&(o.beginPath(),o.moveTo(H+7*u,V-5*u),o.lineTo(K-8,O),o.strokeStyle="#98ffdf",o.lineWidth=1.4,o.stroke()),o.fillStyle="rgba(6,30,43,.93)",o.strokeStyle="#91efdba8",o.lineWidth=1,o.beginPath(),o.roundRect(K-9,G-5,J+18,ot*1.16+10,8),o.fill(),o.stroke()),o.shadowColor="rgba(1,9,21,.95)",o.shadowBlur=3*u*n.dpr,o.lineWidth=(B?3:2.6)*u,o.strokeStyle="rgba(5,19,30,.52)",L&&r.political&&(o.strokeStyle="#081f32d9",o.lineWidth=3.5*u),w&&(o.lineWidth=3.5*u,o.strokeStyle="#062039b8"),o.fillStyle=_?"#9bffe6":w?v.spot.cluster?"#ffcae2":v.color:W?"#c4efff":E==="peak"||E==="landmark"?"#ffebc1":N?"#fff6e7":"#f7fbff",ft===0)o.strokeText(v.name,F,O),o.shadowBlur=0,o.fillText(v.name,F,O);else for(let xt=0;xt<v.name.length;xt++){let _t=K+ot*.5+xt*(ot+ft);o.strokeText(v.name[xt],_t,O),o.fillText(v.name[xt],_t,O)}o.restore()}}n.hydro?.labels?.(n,o,p,u,t,!1)}var wy={ship:'<path d="M2 19.5q2.5 2.5 5 0t5 0t5 0t5 0M5 17l-2-5 9-3 9 3-2 5M6 10V5h12v5M10 5V2h4v3M12 9v8"/>',play:'<path fill="currentColor" d="M6 4l13 8-13 8Z"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',track:'<circle cx="12" cy="12" r="7"/><path d="M2 12h5m10 0h5M12 2v5m0 10v5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',book:'<path d="M3 4Q7 2 12 5Q17 2 21 4V20Q16 18 12 21Q7 18 3 20Z M12 5V21"/>',layers:'<path d="M2 7 12 2 22 7 12 12Z M2 12l10 5 10-5M2 17l10 5 10-5"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',globe:'<circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4" ry="9.3"/><path d="M3 12h18"/>',map:'<path d="M2.5 5.6L9 3l6 2.5 6.5-2.4v15.3L15 21l-6-2.5-6.5 2.4zM9 3v15.5M15 5.5V21"/>',search:'<circle cx="10.6" cy="10.6" r="7.1"/><path d="m16 16 5 5"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',shrink:'<path d="M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.3M12 7.6v.3" stroke-width="2.1"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',home:'<path d="M2.5 11 12 3l9.5 8M5 9v11h5v-6h4v6h5V9"/>',terrain:'<path d="M1.7 19 10 4l5 9 2.8-5L23 19zM6.5 10.5l2.6 1.7 2.2-2 2.7 1.3M15 13l-1.5 2.6"/>',tag:'<path d="m3 12 9 9a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8l-9-9H3z"/><circle cx="8" cy="8" r="1.3"/>',cloud:'<path d="M6.5 18.5h11a4.6 4.6 0 0 0 .25-9.2A6.5 6.5 0 0 0 5.1 10.6a4 4 0 0 0 1.4 7.9Z"/>',wave:'<path d="M2 7q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 17q2.5-3 5 0t5 0 5 0 5 0"/>',rotate:'<path d="M5.3 9.7A7.2 7.2 0 1 1 6 16M2 11q0 4 10 4t10-3.8M15 12l-3 3 3 2.5"/>',pin:'<path d="M19.5 10c0 5.1-7.5 11.6-7.5 11.6S4.5 15.1 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',city:'<path d="M3 21V8h7v13M10 21V3h10v18M1 21h22M6.5 12v1m0 3v1M14 8h2m-2 4h2m-2 4h2"/>'},gi=(n,t=19)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+wy[n]+"</svg>";function Cu(){document.querySelectorAll("[data-ic]").forEach(n=>{n.textContent||n.setAttribute("aria-label",n.title),n.insertAdjacentHTML("afterbegin",gi(n.dataset.ic))})}var ts=(n,t)=>{let e=b(n);e.textContent!==t&&(e.textContent=t)};function Ru(n,t,e){let{closePanels:i,fly:r,realScale:s,halt:o,changeMap:a,byName:l,reflectOptions:c,dirty:p}=e,u=n.closeup.data,h="null",m=!1;function g(d,S){i(),t.flat&&a(!1),s(),t.dry=!1,t.names=!0,t.orbit=!1;let y=S?iu[S.id]:null;d||(d=l(y[0]));let M=y?y[1]:d.type==="peak"?14:20,C=y?y[3]:28;S&&(u.lazy(S),u.lazy(S.region)),t.chosen=d,t.picked=null,b("query").value="",t.sunAngle=S?.id==="everest"?186:S?.id==="montblanc"?214:S?.id==="siguniang"?195:S?.id==="canyon"?230:180,c(),r({lon:d.lon,lat:d.lat,zoom:n.d0*6378.137/M,bearing:C,tilt:y?y[2]:78},n.local&&Math.abs(Jt(t.lon-d.lon))<.5&&Math.abs(t.lat-d.lat)<.5?630:1620)}let x=d=>g(null,u.sites.find(S=>S.id===d)||u.sites[0]);for(let d of u.sites){let S=document.createElement("option");S.textContent=d.name,S.value=d.id,b("site").appendChild(S)}b("mountains").onclick=()=>x("everest"),b("site").onchange=d=>x(d.target.value),b("source").onclick=()=>{u.error&&(u.cancel(),u.error=!1,p())},b("outward").onclick=e.reset,b("orbit").onclick=()=>{let d=!t.orbit;o(),t.orbit=d,p()},b("side").onclick=()=>r({tilt:86},460),b("above").onclick=()=>r({tilt:0},460),b("oblique").onclick=()=>r({tilt:53},460),b("aerial").onchange=d=>{t.aerial=d.target.checked,p()},b("contours").onchange=d=>{t.contour=d.target.checked,p()},b("magLocal").oninput=d=>{t.magnify=+d.target.value,p()},b("azimuth").oninput=d=>{o(),t.bearing=+d.target.value,p()},b("illumination").oninput=d=>{t.sunAngle=+d.target.value,p()},b("remote").onchange=d=>{u.online=d.target.checked,u.cancel(),u.error=!1,p()},window.addEventListener("online",()=>{u.cancel(),u.error=!1,p()}),window.addEventListener("offline",()=>{u.cancel(),p()});function f(){let d=!!n.local;if(m!==d){m=d,document.body.classList.toggle("near",d);for(let[C,A]of[["globe",!d&&!t.flat],["flat",t.flat],["mountains",d]])b(C).setAttribute("aria-pressed",A);b("tilt").max=d?94:72,b("settingsTitle").textContent=d?"\u5C71\u5730\u4E0E\u56FE\u5C42":"\u5730\u5F62\u4E0E\u56FE\u5C42",t.flat||(b("helpText").textContent=d?"\u5DE6\u952E\u5E73\u79FB\u3000\u53F3\u952E\u73AF\u89C6\u3000\u6EDA\u8F6E\u7F29\u653E":"\u62D6\u52A8\u65CB\u8F6C\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53F3\u952E\u503E\u659C")}if(!d)return;let S=u.at(t.lon,t.lat),y=S?.id||"";h!==y&&(b("site").value=y,h=y),ts("source",u.source),b("source").classList.toggle("retry",!!u.error),b("orbit").setAttribute("aria-pressed",t.orbit);for(let[C,A]of[["above",t.tilt<25],["oblique",t.tilt>=25&&t.tilt<72],["side",t.tilt>=72]])b(C).setAttribute("aria-pressed",A);let M=Math.round(n.closeup.pitch*180/Math.PI);ts("rangeInfo","\u89C6\u8DDD "+n.closeup.range.toFixed(1)+" km\u3000\u503E\u89D2 "+M+"\xB0\u3000\u9AD8\u5DEE \xD7"+t.magnify),b("options").hidden||(ts("gainText",t.magnify+" \u500D"),ts("sunText",t.sunAngle+"\xB0"),ts("bearingText",Math.round((t.bearing+360)%360)+"\xB0"),b("magLocal").value=t.magnify,b("illumination").value=t.sunAngle,b("azimuth").value=Math.round(t.bearing),b("contours").checked=t.contour,b("photoRow").hidden=!u.hi?.image&&!t.detailOnline,b("aerial").checked=t.aerial)}return{go:g,preset:x,refresh:f}}var Yn=(n,t)=>{let[e,i]=t;if(n.local){let r=n.closeup,s=Math.max(35,r.range*4);if(Math.abs(Jt(e-n.s.lon))*r.kx>s||Math.abs(i-n.s.lat)*r.ky>s)return null}return n.project({lon:e,lat:i,n:fe(e,i),h:0,chart:!0})};function Lu(n,t,e,i){let{s:r,w:s,h:o,ppd:a}=n;if(!(a<7))for(let[l,c,p,u]of[["suez",32.4,30.6,0],["panama",-79.7,9.14,1]]){if(Math.abs(r.lat-p)>o/a*3+2||Math.abs(Jt(r.lon-c))>s/a*4+3)continue;let h=e.canals[l].line,m=(x,f)=>{t.beginPath();let d;for(let S of x){let y=Yn(n,S);y&&d&&(!r.flat||Math.abs(y[0]-d[0])<s*.8)?t.lineTo(y[0],y[1]):y&&t.moveTo(y[0],y[1]),d=y}f&&t.closePath()};t.save(),t.lineJoin="round",t.lineCap="round";let g=At(Math.max(2,Math.sqrt(a)*.43,a*.0021),2,Math.max(17,a*.0024));a>36&&(m(e.lakes[u],!0),t.fillStyle="#13739bd9",t.fill(),t.lineWidth=1,t.strokeStyle="#63caddb8",t.stroke()),m(h,!1);for(let[x,f]of[[2.3,"#0b4262ca"],[.5,"#4cd1eb"],[-1.6,"#14759c"]])t.strokeStyle=f,t.lineWidth=Math.max(.7,g+x),t.stroke();if(!r.sailing&&r.names&&a>44){let x=l==="suez"?[["\u5730\u4E2D\u6D77",32.83,31.51],["\u82CF\u4F0A\u58EB\u6E7E",32.79,29.72]]:[["\u52A0\u52D2\u6BD4\u6D77",-80.03,9.53],["\u5DF4\u62FF\u9A6C\u6E7E",-79.33,8.78]];for(let[f,d,S]of x){let y=Yn(n,[d,S]);y&&y[0]>48&&y[0]<s-48&&y[1]>72&&y[1]<o-80&&(t.font='600 14px "Microsoft YaHei",sans-serif',t.textAlign="center",t.strokeStyle="#01283b",t.lineWidth=3,t.fillStyle="#c4edff",t.strokeText(f,y[0],y[1]),t.fillText(f,y[0],y[1]),i.push([y[0]-42,y[1]-14,y[0]+42,y[1]+5]))}}t.restore()}}var Pu=(n,t)=>{let e=Math.sin((t[1]-n[1])*Ot*.5)**2+Math.cos(n[1]*Ot)*Math.cos(t[1]*Ot)*Math.sin((t[0]-n[0])*Ot*.5)**2;return Math.asin(Math.sqrt(At(e,0,1)))*12742.018};function Iu(n,t,e){return[Jt(n[0]+Jt(t[0]-n[0])*e),n[1]+(t[1]-n[1])*e]}function Du(n){let t={},e=(i,r,s)=>{let o=[],a=[],l=0,c=[];function p(g){let x=o.at(-1);if(x){let f=Math.max(1,Math.ceil(Pu(x,g)/23));for(let d=1;d<=f;d++){let S=d===f?g:Iu(x,g,d/f);l+=Pu(o.at(-1),S),o.push(S),a.push(l)}}else o.push(g),a.push(0)}function u(g,x,f){c.push({q:o.at(-1),distance:l,n:g,text:x,kind:f||"\u9014\u7ECF"})}for(let[g,x]of s.line.entries())if(typeof x=="string"){let f=n.canals[x];for(let[d,S]of f.line.entries()){p(S);let y=f.stops.find(M=>M[1]===d);y&&[0,x==="suez"?187:77,f.line.length-1].includes(d)&&u(d===0?x==="suez"?"\u82CF\u4F0A\u58EB\u8FD0\u6CB3":"\u5DF4\u62FF\u9A6C\u8FD0\u6CB3":y[0],y[2])}}else{p(x.slice(0,2));let f=s.stops?.find(d=>d[1]===g);f?u(f[0],f[2],f[3]):x[2]&&u(x[2],x[3])}let h=!!n.canals[i];s.stops?.[0][3]||(c[0].kind=h?"\u5165\u53E3":"\u51FA\u53D1\u6E2F",c.at(-1).kind=h?"\u51FA\u53E3":"\u5230\u8FBE\u6E2F");let m=g=>{let x=1,f=a.length-1;for(;x<f;){let d=x+f>>1;a[d]<g?x=d+1:f=d}return{i:x,q:Iu(o[x-1],o[x],At((g-a[x-1])/(a[x]-a[x-1]||1),0,1))}};t[i]={id:i,title:r,dist:l,path:o,len:a,at:m,stops:c,canal:h,sources:s.sources}};return n.oil&&e("oil","\u4E2D\u4E1C\u77F3\u6CB9 \u2192 \u4E2D\u56FD\u821F\u5C71",n.oil),e("suez","\u82CF\u4F0A\u58EB\u8FD0\u6CB3 \xB7 \u5730\u4E2D\u6D77 \u2192 \u7EA2\u6D77",n.canals.suez),e("europe","\u9E7F\u7279\u4E39 \u2192 \u65B0\u52A0\u5761 \xB7 \u7ECF\u82CF\u4F0A\u58EB",n.legs.europe),e("cape","\u9E7F\u7279\u4E39 \u2192 \u65B0\u52A0\u5761 \xB7 \u7ED5\u597D\u671B\u89D2",n.legs.cape),e("pacific","\u4E0A\u6D77 \u2192 \u6D1B\u6749\u77F6 \xB7 \u8DE8\u592A\u5E73\u6D0B",n.legs.pacific),e("atlantic","\u7EBD\u7EA6 \u2192 \u9E7F\u7279\u4E39 \xB7 \u8DE8\u5927\u897F\u6D0B",n.legs.atlantic),e("panama","\u5DF4\u62FF\u9A6C\u8FD0\u6CB3 \xB7 \u4E24\u6D0B\u8239\u95F8",n.canals.panama),e("americas","\u7EBD\u7EA6 \u2192 \u6D1B\u6749\u77F6 \xB7 \u7ECF\u5DF4\u62FF\u9A6C",n.legs.americas),t}function Ty(n,t,e,i,r,s,o){if(n.save(),n.translate(t[0],t[1]),n.rotate(e),n.scale(s,s),r)for(let a=0;a<4;a++){let l=(a*.25+i*1.2)%1;n.strokeStyle="rgba(190,248,252,"+.8*(1-l)+")",n.lineWidth=1.6;for(let c of[-1,1])n.beginPath(),n.moveTo(-11-19*l,c*(3+5*l)),n.quadraticCurveTo(-17-19*l,c*(4+4*l),-28-21*l,c*(8+6*l)),n.stroke()}if(n.lineJoin="round",n.lineWidth=1.7,n.strokeStyle="#052738",n.fillStyle="#f8ffff",n.shadowBlur=6,n.shadowColor="#00131f",n.shadowOffsetY=2,n.beginPath(),n.moveTo(-16,-6.3),n.lineTo(8,-6.3),n.quadraticCurveTo(14,-5.7,20,0),n.quadraticCurveTo(14,5.7,8,6.3),n.lineTo(-16,6.3),n.closePath(),n.fill(),n.stroke(),n.shadowBlur=0,n.shadowOffsetY=0,n.fillStyle=o?"#b84b32":"#134d6b",n.fillRect(-8,-4.7,17,9.4),o){n.fillStyle="#ffb773";for(let a=-6;a<=7;a+=4)n.fillRect(a,-3.4,2.3,6.8);n.fillRect(-7,-.7,19,1.4)}else for(let a=0;a<4;a++)n.fillStyle=["#e48352","#88cdc7","#f2bb58","#f0a178"][a],n.fillRect(a*4-7.5,-3.9,3.3,3.5),n.fillRect(a*4-7.5,.45,3.3,3.5);n.fillStyle="#0c3446",n.fillRect(-12,-4.8,2.7,9.6),n.fillRect(11,-1.3,2.5,2.6),n.restore()}function Uu(n,t,e,i,r,s,o,a,l=!1){let[c,p]=i;if(c<0||p<0||c>t.w||p>t.h)return;let u=t.compact?.86:1;n.font=(o?"bold ":"500 ")+(o?14:13)*u+'px "Microsoft YaHei",sans-serif';let h=n.measureText(r).width+14*u,m=11*u,g=a%2===0?-1:1,x=[[0,g*31],[0,-g*31],[1,0],[-1,0],[1,-23],[-1,23],[1,23],[-1,-23]];l&&(x=[[1,-18],[-1,18],[1,12],[-1,-14],[1,-35],[-1,-35],[1,36],[-1,36],...x]),x.push([1,-54],[-1,-54],[1,54],[-1,54],[0,-63],[0,63]);for(let[f,d]of x){let S=c+f*(h*.5+19*u),y=p+d*u,M=S-h*.5,C=M+h,A=y-m,T=y+m;if(M<3||A<3||T>t.h-3||C>t.w-3||e.some(w=>M<w[2]+4&&C>w[0]-4&&A<w[3]+3&&T>w[1]-3))continue;let v=f===1?M:f===-1?C:S,_=y;return n.strokeStyle="#06243ccc",n.lineWidth=2.8,n.beginPath(),n.moveTo(c,p),n.lineTo(v,_),n.stroke(),n.strokeStyle=s,n.lineWidth=1.1,n.stroke(),n.beginPath(),n.roundRect(M,A,h,m*2,6),n.fillStyle=o?"#12383dec":"#061b2be3",n.fill(),n.strokeStyle=o?s:"#ffffff40",n.stroke(),n.fillStyle=s,n.textBaseline="middle",n.textAlign="center",n.fillText(r,S,y-.4),e.push([M,A,C,T]),[M,A,C,T]}}function ku(n,t,e,i,r,s,o){let a=i.at(r),l=Yn(n,a.q),c=i.path.map(x=>Yn(n,x));t.save(),t.lineCap="round",t.lineJoin="round";let p=i.canal;function u(x,f,d,S,y=!1){t.beginPath();let M=null;for(let C=x;C<=f;C++){let A=C===-1||C===c.length?l:c[C];A&&M&&(!n.s.flat||Math.abs(A[0]-M[0])<n.ppd*180)?t.lineTo(A[0],A[1]):A&&t.moveTo(A[0],A[1]),M=A}t.setLineDash(y?[7,5]:[]),t.strokeStyle=d,t.lineWidth=S,t.stroke(),t.setLineDash([])}u(0,c.length-1,p?"#0347656b":"#062c41ce",p?3.3:5.1),u(0,c.length-1,"#ffe59c",p?1.9:2.5,!0);let h=c[a.i];c[a.i]=l,u(0,a.i,"#54ffe4",p?2.5:3.2),c[a.i]=h,l&&e.push([l[0]-20,l[1]-12,l[0]+20,l[1]+12]);let m=i.stops.map((x,f)=>({...x,i:f,pos:Yn(n,x.q)})).filter(x=>x.pos);for(let{pos:[x,f]}of m)e.push([x-4,f-4,x+4,f+4]);let g=x=>x.i===0||x.i===i.stops.length-1?0:/海峡|运河|船闸|苦湖|塞得港/.test(x.n)?1:2;m.sort((x,f)=>g(x)-g(f));for(let x of m){let f=x.i,d=g(x)===0,S=x.pos,y=d?"#a2fff1":"#fff2c7",M=i.id==="oil"&&d?f===0?"\u6C99\u7279 \xB7 \u62C9\u65AF\u5766\u52AA\u62C9\u6E2F":"\u4E2D\u56FD \xB7 \u5B81\u6CE2\u821F\u5C71\u6E2F":x.n,C=Uu(t,n,e,S,M,y,d,f,p||d);C&&n.hits.push([...C,{waypoint:f}]),n.hits.push([S[0]-6,S[1]-6,S[0]+6,S[1]+6,{waypoint:f}])}for(let x of m){let f=x.pos;t.fillStyle=g(x)===0?"#91ffed":"#ffe49c",t.strokeStyle="#08354b",t.lineWidth=1.65,t.beginPath(),t.arc(f[0],f[1],g(x)===0?5:3.4,0,Math.PI*2),t.fill(),t.stroke()}if(l){let x=At(i.dist*7e-4,.16,5),f=Yn(n,i.at(Math.max(0,r-x)).q)||l,d=Yn(n,i.at(Math.min(i.dist,r+x)).q)||l;Ty(t,l,Math.atan2(d[1]-f[1],d[0]-f[0]),o,s,n.compact?.74:1,i.id==="oil")}t.restore()}function Nu(n,t,e,i,r){t.save();for(let s of i){let o=Yn(n,[s.lon,s.lat]);o&&e.push([o[0]-4,o[1]-4,o[0]+4,o[1]+4])}for(let s of[r,...i.filter(o=>o!==r)]){let o=Yn(n,[s.lon,s.lat]);if(!o)continue;let a=s===r,l=a?"#9cffe5":"#ffe8bc",c=Uu(t,n,e,o,s.name==="\u4F0A\u6717"?"\u4E24\u4F0A\u6218\u4E89":s.name,l,a,i.indexOf(s),!0);c&&n.hits.push([...c,{caseName:s.name}]),n.hits.push([o[0]-8,o[1]-8,o[0]+8,o[1]+8,{caseName:s.name}]),t.fillStyle=l,t.strokeStyle="#052035",t.lineWidth=1.75,t.beginPath(),t.arc(o[0],o[1],a?5.5:3.7,0,Math.PI*2),t.fill(),t.stroke(),a&&(t.strokeStyle=l,t.beginPath(),t.arc(o[0],o[1],9,0,Math.PI*2),t.stroke())}t.restore()}var es=n=>Math.round(n).toLocaleString("zh-CN"),Ey={all:"\u5168\u90E8",\u653F\u6CBB\u4E0E\u5386\u53F2:"\u653F\u6CBB\u5386\u53F2",\u8D44\u6E90\u4E0E\u7ECF\u6D4E:"\u7ECF\u6D4E",\u519B\u4E8B\u4E0E\u5B89\u5168:"\u519B\u4E8B",\u5B97\u6559\u4E0E\u793E\u7FA4:"\u5B97\u6559\u793E\u7FA4"},Ay={all:"\u8FD9\u4E9B\u4E8B\u4EF6\u53D1\u751F\u5728\u4E0D\u540C\u5E74\u4EE3\u3002\u8FB9\u754C\u3001\u8D44\u6E90\u548C\u653F\u6743\u4E4B\u4E89\u53EF\u80FD\u5F15\u53D1\u51B2\u7A81\uFF0C\u519B\u4E8B\u5E72\u9884\u4E0E\u6559\u6D3E\u52A8\u5458\u53C8\u53EF\u80FD\u6269\u5927\u51B2\u7A81\u3002\u53EF\u70B9\u4E0A\u65B9\u5206\u7C7B\u5BF9\u7167\u5404\u5730\u3002",\u653F\u6CBB\u4E0E\u5386\u53F2:"\u8C01\u638C\u6743\uFF0C\u8FB9\u754C\u600E\u4E48\u5212\uFF1F\u5BF9\u7167\u4E24\u4F0A\u6218\u4E89\u7684\u6CB3\u754C\u4E89\u7AEF\u548C\u53D9\u5229\u4E9A\u7684\u6539\u9769\u6297\u8BAE\uFF0C\u53EF\u4EE5\u770B\u5230\u4E24\u79CD\u4E0D\u540C\u7684\u8D77\u56E0\u3002",\u519B\u4E8B\u4E0E\u5B89\u5168:"\u770B\u8C01\u51FA\u5175\u3001\u8C01\u4ECB\u5165\uFF0C\u4EE5\u53CA\u6218\u706B\u600E\u6837\u8D8A\u8FC7\u8FB9\u754C\u3002\u6D77\u6E7E\u6CB9\u8F6E\u6218\u8FD8\u7275\u6D89\u5546\u8239\u548C\u5916\u56FD\u62A4\u822A\u8230\u8247\u3002",\u8D44\u6E90\u4E0E\u7ECF\u6D4E:"\u94B1\u548C\u8D44\u6E90\u6709\u65F6\u662F\u4E89\u8BAE\u7684\u7126\u70B9\uFF0C\u6709\u65F6\u662F\u6218\u4E89\u5F71\u54CD\u6C11\u751F\u7684\u9014\u5F84\u3002\u53EF\u5BF9\u6BD4\u79D1\u5A01\u7279\u7684\u6CB9\u4EF7\u4E89\u8BAE\u548C\u7EA6\u65E6\u7684\u8D38\u6613\u53D7\u963B\u3002",\u5B97\u6559\u4E0E\u793E\u7FA4:"\u5B97\u6559\u8EAB\u4EFD\u6709\u65F6\u88AB\u7528\u6765\u52A8\u5458\u6216\u62A5\u590D\u3002\u4E5F\u6709\u5730\u65B9\u4E3B\u8981\u627F\u53D7\u4EBA\u53E3\u8FC1\u79FB\u7684\u538B\u529B\u3002\u53EF\u5BF9\u7167\u4F0A\u62C9\u514B\u7684\u6559\u6D3E\u66B4\u529B\u4E0E\u7EA6\u65E6\u7684\u96BE\u6C11\u5B89\u7F6E\u3002"};function Fu(n,t){n.replaceChildren();for(let[e,i]of t){let r=document.createElement("a");r.textContent=e+" \u2197",r.href=i,r.target="_blank",r.rel="noopener noreferrer",n.append(r)}}function Cy(n,t){let e=1e4,i=-1e4,r=90,s=-90,o=t[0][0];for(let[M,C]of t)o+=Jt(M-o),e=Math.min(e,o),i=Math.max(i,o),r=Math.min(r,C),s=Math.max(s,C);let{w:a,h:l,focal:c,s:p}=n,[u,h]=n.chartOffset(),m=h<0,g=i-e,x=m?31:a>1240?p.learning?414:391:a>1e3?355:307,f=m?35:a<1e3?99:132,d=(e+i)/2,S=(r+s)/2;g>90&&(S+=5);let y=.015;for(let[M,C]of t){let A=Jt(M-d)*Ot,T=C*Ot,v=S*Ot,_=Math.cos(T)*Math.sin(A),w=Math.sin(T)*Math.cos(v)-Math.cos(T)*Math.cos(A)*Math.sin(v),E=Math.sin(T)*Math.sin(v)+Math.cos(A)*Math.cos(T)*Math.cos(v),I=Math.max(a*.11,a/2-(_<0?x-u:f+u)),L=m?Math.max(l*.14,l/2+(w>0?h-84:-h-(p.learning?Math.min(l*.43+112,490):342))):Math.max(l*.24,l/2-(l<640?100:140)),N=1-E;y=Math.max(y,Math.abs(_)*c/I-N,Math.abs(w)*c/L-N,1.03/Math.max(E,.17)-1)}return{lon:Jt(d),lat:S,zoom:Math.max(.4,n.d0/(y*1.04)),bearing:0,tilt:0}}function Ou(n,t,e){let i=n.shipping,r=Du(i),s=i.contexts,{closePanels:o,fly:a,halt:l,realScale:c,changeMap:p,dirty:u}=e,h=b("sailingNotes"),m=new Blob([JSON.stringify(i.canals,null,2)],{type:"application/json"});b("canalData").href=URL.createObjectURL(m);let g=r.oil||r.suez,x=0,f=!1,d=!1,S=1,y=-1,M=0,C=s[0],A="all",T=s,v=!1,_=()=>n.w<780||n.h<615;function w(){(t.sailing||t.learning)&&(t.zoom=Math.max(1,t.zoom),l()),f=t.sailing=t.learning=d=v=!1,b("routeLayer").checked=!1,b("routes").setAttribute("aria-pressed",!1),b("voyage").hidden=b("historyPanel").hidden=!0,document.body.classList.remove("sailing","learning"),u()}function E(z){w(),o(),t.flat&&p(!1),l(!0),t.dry=t.contour=t.section=!1,t.sailing=z,t.learning=!z,c(),b("routeLayer").checked=z,b("routes").setAttribute("aria-pressed",z),b("voyage").hidden=!z,b("historyPanel").hidden=z,document.body.classList.add(z?"sailing":"learning")}for(let z of document.querySelectorAll(".endStory"))z.onclick=()=>{l(),w()};function I(z=640){d=!1,v=!0;let K=t.sailing?g.path:T.map(ct=>[ct.lon,ct.lat]);a(Cy(n,K),z),u()}function L(z,K,ct=660){let vt=Math.min(1,n.w/890);a({lon:z[0],lat:z[1],tilt:0,bearing:0,zoom:Math.max(1,n.d0*6378/K*vt)},ct),v=!1}let N=()=>g.at(x).q;function W(){d=!0,L(N(),g.canal?g.id==="suez"?161:101:1320)}function B(z){z&&x>=g.dist-.01&&(x=0,d&&W()),f=!!z,b("playShip").innerHTML=gi(f?"pause":"play",15)+(f?"\u6682\u505C":x>=g.dist-.01?"\u91CD\u64AD":"\u64AD\u653E"),u()}function X(z,K){x=At(z,0,g.dist),B(!1),K?W():d&&(l(),[t.lon,t.lat]=N()),u()}function H(z){g.stops[z]&&(X(g.stops[z].distance,!0),_()&&V(!1))}function V(z){b("showStops").setAttribute("aria-expanded",z),b("showStops").textContent="\u6CBF\u9014 "+g.stops.length+" \u4E2A\u822A\u70B9\u3000"+(z?"\u6536\u8D77 \u2303":"\u5C55\u5F00 \u2304"),b("stops").hidden=!z}function Y(z="oil",K=980){E(!0),x=0,y=-1,M=0,g=r[z]||r.suez,b("routePick").value=g.id,b("canalTour").textContent=g.canal?"\u539F\u6CB9\u822A\u7EBF":g.id==="americas"?"\u770B\u5DF4\u62FF\u9A6C":"\u770B\u82CF\u4F0A\u58EB",b("stops").replaceChildren(),g.stops.forEach((ct,vt)=>{let yt=document.createElement("button");yt.innerHTML="<small></small><span></span><em></em>",yt.firstChild.textContent=String(vt+1).padStart(2,"0"),yt.children[1].textContent=ct.n,yt.lastChild.textContent=ct.kind,yt.onclick=()=>H(vt),b("stops").append(yt)}),b("stops").scrollTop=0,V(!_()),I(K),B(!0)}for(let z of Object.values(r))b("routePick").append(new Option(z.title,z.id));b("routePick").onchange=z=>Y(z.target.value),b("routes").onclick=()=>{t.sailing?(l(),w()):Y()},b("routeLayer").onchange=z=>{z.target.checked?Y():w()},b("canalTour").onclick=()=>Y(g.canal?"oil":g.id==="americas"?"panama":"suez"),b("fullRoute").onclick=()=>I(),b("followShip").onclick=W,b("playShip").onclick=()=>B(!f),b("nextStop").onclick=()=>H(Math.min(y+1,g.stops.length-1)),b("prevStop").onclick=()=>H(Math.max(0,y-1)),b("speedShip").onclick=()=>{S=S===4?.5:S*2,b("speedShip").textContent=S+"\xD7"},b("progressShip").oninput=z=>X(g.dist*(+z.target.value/1e4),!1),b("showStops").onclick=()=>V(b("stops").hidden),b("routeInfo").onclick=()=>{B(!1);let z=b("routeNotes"),K=g.id==="oil"?"\u793A\u4F8B\u6CB9\u8F6E\u4ECE\u6C99\u7279\u4E1C\u5CB8\u88C5\u6CB9\uFF0C\u7ECF\u970D\u5C14\u6728\u5179\u3001\u516B\u5EA6\u3001\u516D\u5EA6\u3001\u9A6C\u516D\u7532\u3001\u65B0\u52A0\u5761\u548C\u53F0\u6E7E\u7B49\u6D77\u5CE1\u524D\u5F80\u4E2D\u56FD\u821F\u5C71\u3002\u7ECF\u8FC7\u65B0\u52A0\u5761\u6D77\u5CE1\u4E0D\u4EE3\u8868\u8FDB\u6E2F\u5378\u8D27\u3002\u8FD9\u6761\u8DEF\u7EBF\u4E0D\u8D70\u82CF\u4F0A\u58EB\u8FD0\u6CB3\u3002":g.canal?"\u7C97\u84DD\u7EBF\u4E3A\u52A0\u5BBD\u663E\u793A\u7684\u8FD0\u6CB3\u6C34\u9053\u3002\u8FD9\u91CC\u5305\u542B\u4E24\u7AEF\u7684\u6D77\u4E0A\u63A5\u9A73\u6BB5\uFF0C\u91CC\u7A0B\u5E76\u975E\u5B98\u65B9\u8FD0\u6CB3\u957F\u5EA6\u3002":"\u6B64\u5904\u7528\u5730\u7406\u901A\u9053\u8BF4\u660E\u6E2F\u53E3\u4E4B\u95F4\u5982\u4F55\u8FDE\u63A5\uFF0C\u5B9E\u9645\u822A\u7A0B\u53D6\u51B3\u4E8E\u822A\u7EBF\u3001\u8239\u578B\u4E0E\u901A\u822A\u6761\u4EF6\u3002";["europe","cape"].includes(g.id)&&(K="\u540C\u6837\u4ECE\u9E7F\u7279\u4E39\u5230\u65B0\u52A0\u5761\uFF0C\u672C\u56FE\u7ECF\u82CF\u4F0A\u58EB\u8FD0\u6CB3\u7EA6 "+es(r.europe.dist)+" \u516C\u91CC\uFF0C\u7ED5\u597D\u671B\u89D2\u7EA6 "+es(r.cape.dist)+" \u516C\u91CC\uFF0C\u4E24\u6761\u793A\u610F\u8DEF\u7EBF\u76F8\u5DEE\u7EA6 "+es(r.cape.dist-r.europe.dist)+" \u516C\u91CC\u3002"),z.innerHTML="<h3></h3><p></p><p>\u91D1\u8272\u865A\u7EBF\u8868\u793A\u524D\u65B9\u822A\u7A0B\uFF0C\u9752\u8272\u5B9E\u7EBF\u8868\u793A\u5DF2\u7ECF\u9A76\u8FC7\u7684\u822A\u7A0B\u3002\u91CC\u7A0B\u6309\u793A\u610F\u6298\u7EBF\u4F30\u7B97\uFF0C\u8239\u53EA\u4E0E\u6C34\u9053\u653E\u5927\u663E\u793A\u3002\u6F14\u793A\u4E0D\u63D0\u4F9B\u5B9E\u65F6\u8239\u4F4D\u3001\u73ED\u6B21\u6216\u822A\u884C\u6307\u5F15\u3002</p><h3>\u53C2\u8003\u8D44\u6599</h3><div></div>",z.firstChild.textContent=g.title,z.children[1].textContent=K,Fu(z.lastChild,g.sources.concat(g.id==="suez"&&i.egypt?[["\u82CF\u4F0A\u58EB \xB7 Sentinel-2B \u536B\u661F\u5F71\u50CF\uFF0C2021 \u5E74 11 \u6708 14 \u65E5",i.egypt.url]]:[])),h.showModal()},b("goOil").onclick=()=>Y(),b("history").onclick=()=>ft("\u79D1\u5A01\u7279"),b("regionView").onclick=()=>I();function tt(){let z=C;b("regionPick").replaceChildren(...T.map(K=>new Option(K.name+" \xB7 "+K.period,K.name))),b("regionPick").value=z.name,b("caseGuide").textContent=Ay[A],b("caseTime").textContent="\u5386\u53F2\u7247\u6BB5\u3000"+z.period,b("caseTitle").textContent=z.title,b("caseIntro").textContent=z.summary,b("caseFactors").replaceChildren();for(let[K,ct]of Object.entries(z.factors)){if(A!=="all"&&A!==K)continue;let vt=document.createElement("div");vt.innerHTML="<b></b><p></p>",vt.firstChild.textContent=K,vt.lastChild.textContent=ct,b("caseFactors").append(vt)}b("caseCount").textContent=T.indexOf(z)+1+" / "+T.length;for(let K of b("factorTabs").children)K.setAttribute("aria-pressed",K.dataset.key===A);b("caseBody").scrollTop=0,b("caseRefs").open=!1,Fu(b("caseRefs").querySelector("div"),z.sources),u()}function ot(z,K=!0){C=z,tt(),K&&L([z.lon,z.lat],z.name==="\u79D1\u5A01\u7279"?1610:2100)}function ft(z="\u79D1\u5A01\u7279"){E(!1),T=s,A="all";let K=s.find(ct=>ct.name===z)||s[5];ot(K,!1),I(910)}b("regionPick").onchange=z=>ot(T.find(K=>K.name===z.target.value));for(let[z,K]of Object.entries(Ey)){let ct=document.createElement("button");ct.dataset.key=z,ct.textContent=K,ct.onclick=()=>{A=z,T=s.filter(vt=>z==="all"||vt.factors[z]),ot(T.includes(C)?C:T[0],!1),I(550)},b("factorTabs").append(ct)}b("casePrev").onclick=()=>ot(T[(T.indexOf(C)+T.length-1)%T.length]),b("caseNext").onclick=()=>ot(T[(T.indexOf(C)+1)%T.length]);let J=z=>z?s.some(K=>K.name===z.name)?z.name:{\u79D1\u5A01\u7279\u5854:"\u79D1\u5A01\u7279",\u8D39\u62C9\u5361\u5C9B:"\u79D1\u5A01\u7279",\u79D1\u5A01\u7279\u57CE:"\u79D1\u5A01\u7279",\u5DF4\u52D2\u65AF\u5766:"\u52A0\u6C99\u5730\u5E26",\u8036\u8DEF\u6492\u51B7\u8001\u57CE:"\u52A0\u6C99\u5730\u5E26",\u514B\u4EC0\u7C73\u5C14\u5730\u533A:"\u514B\u4EC0\u7C73\u5C14",\u8D1D\u9C81\u7279\u6E2F:"\u9ECE\u5DF4\u5AE9",\u5927\u9A6C\u58EB\u9769\u53E4\u57CE:"\u53D9\u5229\u4E9A",\u4E9A\u4E01\u6E2F:"\u4E5F\u95E8",\u53E4\u52D2\u65AF\u5766\u5BAB:"\u4F0A\u6717",\u963F\u5DF4\u65AF\u6E2F:"\u970D\u5C14\u6728\u5179\u6D77\u5CE1"}[z.name]:null,j=b("moreContext");j.onclick=()=>ft(J(t.chosen));function O(z,K){!t.sailing||K||(f&&(M+=z,x=Math.min(g.dist,x+z*S*g.dist/(g.canal?48:g.dist>16e3?99:78)),x>=g.dist&&B(!1),u()),d&&f&&([t.lon,t.lat]=N()))}function G(){let z=J(t.chosen);if(j.hidden=!z,z&&j.dataset.place!==z&&(j.dataset.place=z,j.textContent=z+" \xB7 \u5730\u533A\u80CC\u666F \u203A"),!t.sailing)return;let K=g.stops,ct=0;for(;ct+1<K.length&&K[ct+1].distance<=x+.001;)ct++;if(ct!==y){y=ct;let yt=K[ct];b("shipFrom").textContent=(ct===K.length-1?"\u62B5\u8FBE ":"\u9A76\u7ECF ")+yt.n,b("shipNote").textContent=yt.text;let F=b("stops").children;for(let xt=0;xt<F.length;xt++)F[xt].setAttribute("aria-current",xt===y);let k=F[ct],kt=b("stops");k&&kt.clientHeight&&(kt.scrollTop=Math.max(0,k.offsetTop-kt.clientHeight*.36)),b("prevStop").disabled=y===0,b("nextStop").disabled=y===K.length-1}b("progressShip").value=Math.round(x/g.dist*1e4);let vt=es(x)+" / "+es(g.dist)+" km";b("shipDistance").textContent!==vt&&(b("shipDistance").textContent=vt),b("fullRoute").setAttribute("aria-pressed",v),b("followShip").setAttribute("aria-pressed",d)}return n.drawJourneys=(z,K)=>{Lu(n,z,i,K),t.sailing&&ku(n,z,K,g,x,f,M),t.learning&&Nu(n,z,K,T,C)},{tick:O,refresh:G,start:Y,context:ft,end:w,contextName:J,get playing(){return t.sailing&&f},toggle:()=>B(!f),manual:()=>{d=!1,v=!1},zoom:()=>{v=!1},resize:()=>{(t.sailing||t.learning)&&v&&I(50),t.sailing&&V(!_())},hit:z=>{z.waypoint!=null&&H(z.waypoint),z.caseName&&ot(T.find(K=>K.name===z.caseName))},paths:r}}function zu(n){for(let t of n.major)t.hydro.kind==="river"&&(t.direction=1);for(let t of["\u96C5\u783B\u6C5F","\u5CB7\u6C5F","\u6CB1\u6C5F","\u5609\u9675\u6C5F","\u4E4C\u6C5F","\u5927\u6E21\u6CB3","\u6C85\u6C34","\u6E58\u6C5F","\u9EC4\u6D66\u6C5F","\u695A\u739B\u5C14\u6CB3","\u5F53\u66F2","\u6C49\u6C34","\u8D63\u6C5F"]){let e=n.index.get(t);e?.hydro.kind!=="river"||e.profile||(e.direction=["\u6C49\u6C34","\u8D63\u6C5F"].includes(t)?-1:1,e.inYangtze=!0)}for(let{name:t,line:e,url:i}of n.flowData.branches){let r=n.index.get(t==="\u6C49\u6C5F"?"\u6C49\u6C34":t),s=e,o=r?.inYangtze?r:null;if(o){let l=o.hydro.p[0].slice();o.direction===-1&&l.reverse();let c=0,p=0,u=1/0;for(let h=0;h<e.length*.32;h++)for(let m=Math.max(0,l.length-80);m<l.length;m++){let g=(l[m][0]-e[h][0])**2+(l[m][1]-e[h][1])**2;g<u&&(u=g,c=m,p=h)}s=[...l.slice(0,c+1),...e.slice(p)]}else o={name:t,type:"water",rank:5,priority:39,hydro:{name:t,kind:"river",p:[],rank:5}},n.all.push(o),n.catalog.push(o),r||n.index.set(t,o);let a=[180,90,-180,-90];o.hydro.p[0]=s;for(let l of o.hydro.p)for(let[c,p]of l)a[0]=Math.min(a[0],c),a[1]=Math.min(a[1],p),a[2]=Math.max(a[2],c),a[3]=Math.max(a[3],p);o.hydro.box=a,Object.assign(o,{lon:(a[0]+a[2])/2,lat:(a[1]+a[3])/2,direction:1,inYangtze:!0,mouth:t+"\u6C47\u5165\u53E3",branchURL:i})}for(let t of n.flowData.network){let e=n.index.get(t.river);t.branch?.length&&e.hydro.p.push(t.branch);let i=[180,90,-180,-90];for(let[h,m]of t.line)i[0]=Math.min(i[0],h),i[1]=Math.min(i[1],m),i[2]=Math.max(i[2],h),i[3]=Math.max(i[3],m);let[r,s]=t.line[t.line.length-1],o=t.name+"\u6C47\u5165\u53E3",a=n.index.get(t.river==="\u957F\u6C5F"&&t.name==="\u6C49\u6C5F"?"\u6C49\u6C34":t.name),l=a&&a.hydro.box[0]<i[2]+1&&a.hydro.box[2]>i[0]-1&&a.hydro.box[1]<i[3]+1&&a.hydro.box[3]>i[1]-1,c=t.line;if(l&&!a.profile&&a.hydro.kind==="river"&&(a.branchURL&&ns(a.hydro.p[0]).total>ns(c).total&&Math.hypot(a.hydro.p[0][0][0]-c[0][0],a.hydro.p[0][0][1]-c[0][1])<.05&&(c=a.hydro.p[0]),a.replacedByGuide=!0,c!==t.line))for(let h=0;h<4;h++)i[h]=(h<2?Math.min:Math.max)(i[h],a.hydro.box[h]);let p={name:t.name,lon:(i[0]+i[2])/2,lat:(i[1]+i[3])/2,priority:1,type:"water",rank:4,hydro:{kind:"river",box:i,p:[c],name:t.name,rank:4},direction:1,branch:t,branchURL:t.url,mouth:o,profile:{name:t.name,kind:"river",region:e.profile.region,flow:(t.source||"\u56FE\u793A\u4E0A\u6E38")+" \u2192 "+t.name+" \u2192 "+t.river,detail:t.detail,url:t.url}};(e.children??=[]).push(p),n.all.push(p),n.catalog.push(p),(!a||a.replacedByGuide)&&n.index.set(t.name,p);let u=n.flowData.places.find(h=>h.name===o&&(h.river||"\u957F\u6C5F")===t.river);u||(u={river:t.river,name:o,type:"tributary",lon:r,lat:s,detail:t.detail,url:t.url},n.flowData.places.push(u)),u.branchName=t.name}n.all=n.all.filter(t=>!t.replacedByGuide),n.catalog=n.catalog.filter(t=>!t.replacedByGuide);for(let t of n.all)t.direction&&(t.km=ns(t.hydro.p[0]).km)}var Tr=(n,[t,e])=>n.project({lon:t,lat:e,n:fe(t,e),h:n.local?0:n.baseHeight(t,e),chart:!0});function ns(n){let t=new Float64Array(n.length);for(let s=1;s<n.length;s++){let[o,a]=n[s-1],[l,c]=n[s];t[s]=t[s-1]+111.195*Math.hypot((o-l)*Math.cos((a+c)*Ot*.5),a-c)}let e=t[t.length-1];function i(s){if(s<=0)return n[0];if(s>=e)return n[n.length-1];let o=0,a=n.length-1;for(;o+1<a;){let u=o+a>>1;t[u]>s?a=u:o=u}let l=(s-t[o])/(t[a]-t[o]||1),[c,p]=n[o];return[c+l*(n[a][0]-c),p+l*(n[a][1]-p)]}function r({lon:s,lat:o}){let a=1/0,l=0,c=Math.cos(o*Ot);for(let p=1;p<n.length;p++){let u=n[p-1],h=n[p],m=(u[0]-s)*c,g=u[1]-o,x=(h[0]-u[0])*c,f=h[1]-u[1],d=At(-(m*x+g*f)/(x*x+f*f||1),0,1),S=(m+d*x)**2+(g+d*f)**2;S<a&&(a=S,l=t[p-1]+(t[p]-t[p-1])*d)}return l}return{line:n,at:i,snap:r,total:e,km:t}}function Ry(n,t,e,i,r,s){let o=s/(Math.hypot(i,r)||1),a=i*o,l=r*o;n.moveTo(t-a-.66*l,e-l+.66*a),n.lineTo(t,e),n.lineTo(t-a+.66*l,e-l-.66*a)}function Py(n,t,e,i,r){let s=r||e.p.touring,a=(r?68:s?42:98)*111.195/t.ppd,l=i*(r?.54:s?.57:.2)*a%a,c=new Path2D;n.beginPath();for(let p of e.trace){let u;for(let h=0;h<p.length;h++){let m=p[e.p.direction>0?h:p.length-1-h];if(u){let g=m[0]-u[0],x=m[1]-u[1],f=Math.hypot(g,x),d=u[2]*e.p.direction,S=(m[2]-u[2])*e.p.direction;if(f>.001&&S>0&&Math.max(m[0],u[0])>-20&&Math.min(m[0],u[0])<t.w+20&&Math.max(m[1],u[1])>-20&&Math.min(m[1],u[1])<t.h+20){if(r||s){let y=a*.5;for(let M=(l-d%y+y)%y-y;M<S;M+=y){let C=Math.max(M,0)/S,A=Math.min(M+y*.42,S)/S;A>C&&(c.moveTo(u[0]+g*C,u[1]+x*C),c.lineTo(u[0]+g*A,u[1]+x*A))}}for(let y=(l-d%a+a)%a;y<S;y+=a){let M=u[0]+g*y/S,C=u[1]+x*y/S;M<0||C<0||M>t.w||C>t.h||Ry(n,M,C,g,x,r?7.5:s?5.7:4.5)}}}u=m}}n.strokeStyle=r?"#032c49":"#05385bea",n.lineWidth=r?5:3.6,n.stroke(),n.strokeStyle=r?"#faffff":s?"#a1ffde":"#c0faff",n.lineWidth=r?2.35:1.65,n.stroke(),s&&(n.strokeStyle="#ffffffed",n.lineWidth=r?2.3:1.55,n.stroke(c))}function Iy(n,t,e,i,r){let s=Tr(t,e.at(i));if(!s||s[2]<.1)return;let[o,a]=s;if(o<-30||o>t.w+30||a<-30||a>t.h+30)return;let l=At(1050/t.ppd,.03,e.total*.05),c=Tr(t,e.at(i-l)),p=Tr(t,e.at(i+l)),u=c&&p?Math.atan2(p[1]-c[1],p[0]-c[0]):0;n.save(),n.translate(o,a),n.rotate(u),n.beginPath(),n.arc(0,0,17+2*Math.sin(r*4),0,6.284),n.fillStyle="#4bf9ee53",n.fill(),n.lineWidth=1,n.strokeStyle="#dcfff9df",n.stroke(),n.beginPath(),n.arc(0,0,11.8,0,6.284),n.fillStyle="#062941",n.fill(),n.lineWidth=2.5,n.strokeStyle="#ffde8a",n.stroke(),n.beginPath(),n.moveTo(8,0),n.lineTo(-6,-6),n.lineTo(-3,0),n.lineTo(-6,6),n.closePath(),n.fillStyle="#fff3b4",n.fill(),n.restore()}function Bu(n,t){let e=b("flowAnimation").getContext("2d"),i=0,r=0,s=null,o=-1,a=!1;return(l,c,p,u)=>{let h=n.hydro.traces||[],m=t.riverMotion&&t.hydrology&&!t.dry&&!t.industry&&!t.sailing&&!t.learning;if(!(!(s!==h||p!==o)&&(!u||l-r<30||!m||!h.length))&&(u&&m&&(i+=Math.min(100,l-r)*.001),s=h,r=l,o=p,a&&e.clearRect(0,0,n.w,n.h),a=!1,!(!c&&(!m||!h.length)))){if(e.save(),e.lineCap=e.lineJoin="round",m)for(let x of h){let f=x.p===t.chosen;!f&&(c&&!x.p.touring||n.ppd<(c?24:12))||Py(e,n,x,i,f)}for(let[x,f,d,S]of n.hits)d-x>=19&&e.clearRect(x-1,f-1,d-x+2,S-f+2);c&&Iy(e,n,c,p,i),e.restore(),a=!0}}}var is={all:["\u5168\u90E8","#aee7ff"],city:["\u57CE\u5E02","#ffdd86"],tributary:["\u6C47\u6D41","#79f7bf"],dam:["\u6C34\u7535\u7AD9","#ff9e84"],reservoir:["\u6C34\u5E93","#75c7ff"],barrage:["\u67A2\u7EBD","#f896cb"],landmark:["\u5730\u8C8C","#dbbcff"]},Ly='"Microsoft YaHei UI","PingFang SC",sans-serif',Dy=n=>String(n).padStart(2,"0"),rn=(n,t)=>{let e=b(n);e.textContent!==t&&(e.textContent=t)},$l=(n,t)=>b(n).setAttribute("aria-pressed",t),Vu=n=>({\u5E15\u5409\u52D2\u63D0\u6CB3:"\u5DF4\u5409\u62C9\u8482\u6CB3",\u79D1\u897F\u6CB3:"\u6208\u897F\u6CB3",\u4E9A\u7A46\u7EB3:"\u4E9A\u7A46\u7EB3\u6CB3",\u96C5\u7A46\u7EB3\u6CB3:"\u4E9A\u7A46\u7EB3\u6CB3",\u96C5\u9C81\u85CF\u5E03\u6C5F:"\u5E03\u62C9\u9A6C\u666E\u7279\u62C9\u6CB3",\u9ED1\u6C34\u6CB3:"\u5185\u683C\u7F57\u6CB3"})[n]||n,Oi=n=>n.name==="\u957F\u6C5F";function Uy(n,t){let e=ns(n.hydro.p[0]),i=[],r=[];for(let c of t){let p=e.snap(c),[u,h]=e.at(p);c.branch&&(!n.branch||Math.hypot((c.lon-u)*Math.cos(h*Ot),c.lat-h)>.38)?r.push({...c,offChannel:!0}):i.push({...c,at:p})}if(!Oi(n))for(let c of[0,1]){let p=c*e.total,[u,h]=e.at(p),m=n.branch?c?"\u6C47\u5165"+n.branch.river:n.branch.source||"\u56FE\u793A\u4E0A\u6E38":c?"\u56FE\u793A\u7EC8\u70B9":"\u56FE\u793A\u8D77\u70B9",g=n.branch?c?n.branch.detail:(n.branch.approx?"\u4ECE\u5DF2\u6536\u5F55\u7684\u4E0A\u6E38\u6CB3\u6BB5\u51FA\u53D1\uFF0C\u56FE\u793A\u8D77\u70B9\u53EF\u80FD\u5728\u5B9E\u9645\u6E90\u5934\u4E0B\u6E38\u3002":"")+n.branch.detail:n.profile.detail;i.push({at:p,lon:u,lat:h,name:m,type:"landmark",detail:g,url:n.profile.url,endpoint:c?1:-1})}let s=i.sort((c,p)=>c.at-p.at||(c.endpoint||0)-(p.endpoint||0));s[0].at=0,s[s.length-1].at=e.total;let o=s.concat(r);o.forEach((c,p)=>{c.i=p,c.riverStop=p});let a=Oi(n)?[["\u5F53\u66F2\u6C47\u5165\u53E3","\u6CB1\u6CB1\u6CB3"],["\u5DF4\u5858\u6CB3\u6C47\u5165\u53E3","\u901A\u5929\u6CB3"],["\u5CB7\u6C5F\u6C47\u5165\u53E3","\u91D1\u6C99\u6C5F"],["\u5B9C\u660C","\u957F\u6C5F\u4E0A\u6E38"],["\u9131\u9633\u6E56\u51FA\u53E3","\u957F\u6C5F\u4E2D\u6E38"],["\u5F90\u516D\u6CFE","\u957F\u6C5F\u4E0B\u6E38"]].map(([c,p])=>[s.find(u=>u.name===c)?.at,p]):[];return{...e,stops:s,extras:r,all:o,section:c=>Oi(n)?a.find(([p])=>c<p)?.[1]||"\u957F\u6C5F\u53E3 \xB7 \u4E1C\u6D77":n.name,p:n}}function ky(n){let t=b("courseMap"),e=t.getContext("2d"),i=t.width,r=t.height,[s,o,a,l]=n.p.hydro.box,c=Math.cos(n.p.lat*Ot),p=Math.min((i-45)/((a-s)*c),(r-36)/(l-o)),u=([x,f])=>[i/2+(x-(s+a)*.5)*c*p,r/2-(f-(o+l)*.5)*p],h=n.line.map(u),m=document.createElement("canvas");m.width=i,m.height=r;let g=m.getContext("2d");g.strokeStyle="#abdaff18",g.lineWidth=1,g.beginPath();for(let x=20;x<i;x+=42)g.moveTo(x,0),g.lineTo(x,r);for(let x=18;x<r;x+=42)g.moveTo(0,x),g.lineTo(i,x);g.stroke(),g.beginPath();for(let x of h)g.lineTo(...x);g.strokeStyle="#517998",g.lineWidth=4,g.stroke();for(let x of[h[0],h[h.length-1]])g.beginPath(),g.arc(...x,6,0,6.29),g.fillStyle="#def1ff",g.fill();return x=>{e.clearRect(0,0,i,r),e.drawImage(m,0,0);let f=u(n.at(x));e.beginPath();for(let d=0;d<h.length&&n.km[d]<x;d++)e.lineTo(...h[d]);e.lineTo(...f),e.lineWidth=4,e.strokeStyle="#65f4e1",e.stroke(),e.beginPath(),e.arc(...f,10,0,6.29),e.fillStyle="#ffda72",e.fill(),e.lineWidth=3,e.strokeStyle="#0b2236",e.stroke(),e.beginPath(),e.arc(...f,13,0,6.29),e.lineWidth=2,e.strokeStyle="#fff0b9",e.stroke()}}function Ny(n,t,e,i,r,s){let o=s?6:4.2;n.fillStyle=r,n.lineWidth=2,n.strokeStyle="#06192e",n.beginPath(),i==="dam"||i==="reservoir"?n.roundRect(t-o,e-o,o*2,o*2,i==="dam"?1:3):i==="tributary"?(n.moveTo(t,e-o-1),n.lineTo(t+o+1,e),n.lineTo(t,e+o+1),n.lineTo(t-o-1,e),n.closePath()):n.arc(t,e,o,0,6.29),n.fill(),n.stroke()}function Fy(n,t,e,i,r,s){let{w:o,h:a}=n,l=n.ppd>72,c=Tr(n,s);c&&e.push([c[0]-19,c[1]-19,c[0]+19,c[1]+19]);let p=[];for(let g of i){let x=Tr(n,[g.lon,g.lat]);!x||x[2]<.22||x[0]<1||x[0]>o||x[1]<2||x[1]>a||p.push({q:g,x:x[0],y:x[1]})}let u=g=>g===r?-3:["\u957F\u6C5F\u53E3","\u59DC\u53E4\u8FEA\u5982\u51B0\u5DDD","\u4E09\u5CE1\u6C34\u7535\u7AD9","\u6B66\u6C49","\u91CD\u5E86","\u4E0A\u6D77","\u5B9C\u5BBE","\u957F\u6C5F\u7B2C\u4E00\u6E7E","\u6500\u679D\u82B1","\u5357\u4EAC","\u767D\u9E64\u6EE9\u6C34\u7535\u7AD9","\u6C49\u6C5F\u6C47\u5165\u53E3","\u5609\u9675\u6C5F\u6C47\u5165\u53E3","\u5CB7\u6C5F\u6C47\u5165\u53E3","\u6D1E\u5EAD\u6E56\u51FA\u53E3","\u9131\u9633\u6E56\u51FA\u53E3"].includes(g.name)?-2:g.type==="city"?-1:0;p.sort((g,x)=>u(g.q)-u(x.q)),t.save(),t.lineCap=t.lineJoin="round",t.textBaseline="middle",t.textAlign="center";let h=[],m=[];for(let{x:g,y:x,q:f}of p){let d=r===f,S=is[f.type][1],y=d?39:l?26:22,M=f.name,C=d?14:l?12.5:11.5;t.font="600 "+C+"px "+Ly;let A=t.measureText(M).width*.5+7,T=d?14:11,v=[[0,-y],[0,y],[A+y*.65,0],[-A-y*.65,0],[A+10,-y],[-A-10,y],[A+10,y],[-A-10,-y]];(l||d)&&v.push([0,y+28],[0,-y-28],[A+20,y+24],[-A-20,-y-24]);let _=!1;for(let[w,E]of v){let I=g+w,L=x+E,N=[I-A,L-T,I+A,L+T];if(!(N[0]<3||N[1]<5||N[2]>o-3||N[3]>a-3||e.some(([W,B,X,H])=>N[0]<X+3&&N[2]>W-3&&N[1]<H+3&&N[3]>B-3))&&!(!d&&p.some(W=>W.q!==f&&W.x>I-A-2&&W.x<I+A+2&&W.y>L-T-2&&W.y<L+T+2))){t.beginPath(),t.moveTo(g,x),t.lineTo(I,L),t.lineWidth=3,t.strokeStyle="#03162fa6",t.stroke(),t.lineWidth=1.2,t.strokeStyle=S,t.stroke(),m.push({a:I,b:L,d:A,l:T,color:S,selected:d,label:M,font:t.font}),e.push(N),n.hits.push([...N,f]),_=!0;break}}(_||!h.some(w=>Math.hypot(w.x-g,w.y-x)<7))&&(h.push({x:g,y:x,q:f,color:S,selected:d}),n.hits.push([g-7,x-7,g+7,x+7,f]),e.push([g-4,x-4,g+4,x+4]))}for(let{x:g,y:x,q:f,color:d,selected:S}of h.reverse())Ny(t,g,x,f.type,d,S);for(let{a:g,b:x,d:f,l:d,color:S,selected:y,label:M,font:C}of m)t.beginPath(),t.roundRect(g-f,x-d,f*2,d*2,6),t.fillStyle=y?S:"#061c30ed",t.fill(),t.strokeStyle=y?"#112738":S+"8c",t.lineWidth=y?2:1,t.stroke(),t.fillStyle=y?"#06223a":S,t.font=C,t.fillText(M,g,x+.5);t.restore()}function Hu(n,t,e){let i=n.hydro,{flowData:r}=i,s=i.index.get("\u957F\u6C5F");zu(i);let o=Bu(n,t),a=O=>r.places.filter(G=>O.branch?G.river===O.branch.river&&Vu(G.branch)===O.name:(G.river||"\u957F\u6C5F")===O.name&&!G.branchOnly),l=i.major.filter(O=>O.profile.kind==="river");for(let O of l)b("mainRiver").add(new Option(O.name,O.name));let c=O=>O.branch?i.index.get(O.branch.river):O,p=(O,G)=>c(O).children?.find(z=>z.name===Vu(G));function u(O){let G=c(O),z=b("tributaryPick");b("mainRiver").value=G.name,z.replaceChildren(new Option("\u652F\u6D41\u5BFC\u89C8 \xB7 "+G.children.length+" \u6761",""));for(let K of G.children)z.add(new Option(K.name,K.name));z.value=O.branch?O.name:"",b("backToRiver").hidden=!O.branch,O.branch&&rn("backToRiver",O.branch.branch?"\u21B3 \u4ECE\u5357\u6C4A\u5207\u56DE"+G.name+"\u5317\u6C4A":"\u21B3 \u4ECE\u6C47\u5165\u53E3\u7EE7\u7EED\u6CBF"+G.name+"\u8D70")}b("mainRiver").onchange=O=>X(i.index.get(O.target.value),!1),b("tributaryPick").onchange=O=>X(O.target.value?p(f.p,O.target.value):c(f.p),!!O.target.value),b("startBranch").onclick=()=>X(p(f.p,T.branchName||T.branch),!0),b("backToRiver").onclick=()=>{let O=f.p,G=c(O);X(G,!1);let z=f.stops.find(K=>K.branchName===O.name);z&&(Y(z.i),tt())};for(let O of document.querySelectorAll("#waterQuick [data-river]"))O.onclick=()=>X(i.index.get(O.dataset.river),!1);let h=new Set,m=null,g=0,x=!1,f=null,d=0,S=!1,y=!1,M="",C="all",A=[],T=null,v=null,_=-1,w=!1;function E(O){return t.flat?At(O*360/n.mapWidth,1,290):At(O*n.d0/(Ot*n.focal),1,n.d0*6378/545)}function I(O=760){let G=f.p,[z,K,ct,vt]=G.hydro.box,yt=n.w<760,F=t.flat?1:Math.cos(G.lat*Ot),k=Math.min((n.w-(yt?60:460))/((ct-z)*F),(n.h-(yt?320:305))/(vt-K)),kt=E(Math.max(2,k*.96));M="all",y=!1,e.fly({lon:G.lon,lat:G.lat,bearing:0,tilt:0,zoom:kt},O),N()}function L(O=590){let[G,z]=f.at(d),K=At(Math.min(n.w*(n.w<760?.26:.15),n.h*.24),86,235);y=!0,M="track",e.fly({lon:G,lat:z,bearing:0,tilt:0,zoom:E(K)},O),N()}function N(){let O=d>=f.total,G=S?"\u6682\u505C":O?"\u91CD\u64AD":"\u64AD\u653E";b("riverPlay").innerHTML=gi(S?"pause":"play",17)+G,b("riverPlay").setAttribute("aria-label",G),$l("riverFollow",y),$l("riverAll",M==="all")}function W(O){g=0,C=O,A=f.stops.filter(K=>C==="all"||K.type===C);let G=f.extras.filter(K=>C==="all"||K.type===C),z=b("streamStations");z.replaceChildren(),z.add(new Option("\u9009\u62E9\u6CBF\u6CB3\u5730\u70B9 \xB7 "+(A.length+G.length)+" \u5904","")),z.options[0].disabled=!0;for(let K of A)z.add(new Option(Dy(K.i+1)+"  "+K.name+"  \xB7  "+is[K.type][0],K.i));if(G.length){let K=document.createElement("optgroup");K.label="\u6D41\u57DF\u5DE5\u7A0B \xB7 \u4E0D\u5728\u6240\u9009\u6CB3\u9053\u4E0A";for(let ct of G)K.append(new Option(ct.name+" \xB7 "+ct.branch,ct.i));z.append(K)}for(let K of b("streamKeys").children)K.setAttribute("aria-pressed",K.dataset.type===C);T=null,!A.length&&G.length?Y(G[0].i):B(),e.dirty()}function B(O){let G=Math.round(d/f.total*1e4);_!==G&&(_=G,b("riverProgress").value=G,rn("streamPercent",(G/100).toFixed(G===1e4?0:1)+"%"),rn("streamSection",f.section(d)),v(d));let z=A.findLastIndex(F=>F.at<=d+1e-5),K=O||A[Math.max(0,z)]||f.stops[d>=f.total?f.stops.length-1:0],ct=A[z+1];if(rn("streamNext",g>0?"\u505C\u7559  "+Math.ceil(g)+" \u79D2":d>=f.total?Oi(f.p)?"\u5DF2\u62B5\u8FBE\u4E1C\u6D77":f.p.branch?"\u6C47\u5165"+f.p.branch.river:"\u5DF2\u5230\u56FE\u793A\u7EC8\u70B9":ct?"\u4E0B\u4E00\u5904  "+ct.name:"\u524D\u5F80\u7EC8\u70B9"),b("riverPrev").disabled=z<0||z===0&&d<=K.at+1e-5,b("riverNext").disabled=!ct,K===T&&b("streamStations").value===""==z<0)return;T=K;let vt=z<0&&!K.offChannel&&A.length;b("streamStations").value=vt?"":K.i,rn("stationName",K.name),rn("stationKind",(vt?"\u524D\u65B9 \xB7 ":"")+(K.endpoint===-1?"\u8D77\u70B9":K.endpoint===1?"\u7EC8\u70B9":is[K.type][0])),K.offChannel&&rn("streamNext","\u652F\u6D41\u5DE5\u7A0B \xB7 "+K.branch);let yt=p(f.p,K.branchName||K.branch);b("startBranch").hidden=!yt||yt===f.p,yt&&rn("startBranch","\u987A"+yt.name+"\u8D70"),b("stationKind").style.setProperty("--pin",is[K.type][1]),rn("stationDetail",K.detail),b("stationRef").href=K.url,e.dirty()}function X(O,G=!0){if(!(!O?.profile||O.hydro.kind!=="river")){t.industry&&(m=n.biz.suspend()),b("streamBiz").hidden=!m,e.end(),e.closePanels(),e.halt(),n.geo.release(),t.riverTour=!0,t.chosen=O,t.picked=null,t.names=!0,t.hydrology=b("hydrology").checked=!0,t.dry=t.section=!1,t.motionChosen||(t.riverMotion=b("riverMotion").checked=!0),e.realScale(),e.reflectOptions(),b("query").value="",g=0,f=Uy(O,a(O)),d=0,_=-1,S=G,v=ky(f),u(O),h.clear();for(let z of f.all)h.add(z.name);rn("streamName",O.branch?O.name+" \xB7 \u652F\u6D41":O.name+" \xB7 \u6C34\u6D41\u5BFC\u89C8"),rn("streamRange",Oi(O)?"\u6CB1\u6CB1\u6CB3\u6E90\u533A \u2192 \u91D1\u6C99\u6C5F \u2192 \u957F\u6C5F\u53E3 \u2192 \u4E1C\u6D77":O.profile.flow),b("streamKeys").replaceChildren();for(let[z,[K,ct]]of Object.entries(is)){let vt=z==="all"?f.all.length:f.all.filter(F=>F.type===z).length;if(!vt)continue;let yt=document.createElement("button");yt.style.setProperty("--pin",ct),yt.dataset.type=z,yt.textContent=K+" "+vt,yt.onclick=()=>W(z),b("streamKeys").append(yt)}W("all"),b("streamPanel").hidden=b("streamTransport").hidden=!1,b("streamPanel").scrollTop=0,document.body.classList.add("streaming"),G?L(930):I(),e.dirty()}}function H(){f&&(m=null,S=y=t.riverTour=!1,M="",f=null,T=null,A=[],h.clear(),b("streamPanel").hidden=b("streamTransport").hidden=!0,document.body.classList.remove("streaming"),t.chosen=null,e.dirty())}function V(){f&&(y=!1,M="manual",N())}function Y(O){let G=f?.all[O];if(G){if(G.offChannel){S=!1,g=0,B(G),b("locateStation").click();return}A.includes(G)||W("all"),e.closePanels(),g=0,S=!1,d=G.at,B(G),L()}}function tt(){if(!f)return;if(S){S=!1,N(),e.dirty();return}(!A.length||T?.offChannel)&&W("all");let O=d>=f.total;O&&(d=0,B()),S=!0,!d&&M!=="manual"||O||M==="site"?L(780):N(),e.dirty()}function ot(O,G){if(w=G,!f)return;if(t.chosen!==f.p||t.sailing||t.learning||t.industry||!t.hydrology||t.dry){H();return}if(!S||G)return;if(g>0){g=Math.max(0,g-O),B();return}let z=+b("riverSpeed").value*O*f.total/(Oi(f.p)?180:f.p.branch?At(f.total/25,16,90):115),K=x&&A.find(ct=>ct.at>d+1e-5&&ct.at<=d+z&&ct.at<f.total);if(K?(d=K.at,g=4):d=Math.min(f.total,d+z),B(),y){let[ct,vt]=f.at(d),yt=K||d===f.total?1:1-Math.exp(-O*8);t.lon+=(ct-t.lon)*yt,t.lat+=(vt-t.lat)*yt,e.dirty()}d>=f.total&&(S=!1,N(),e.dirty())}function ft(){f&&(M==="all"?I(160):y&&L(160))}function J(){if(!f||!m)return!1;let O=m;return H(),O(),!0}function j(){f&&(M==="all"?I(290):M==="site"?b("locateStation").click():y?L(290):e.fly({lon:t.lon,lat:t.lat,zoom:E(n.ppd),tilt:0,bearing:0},250))}b("bizRiver").onclick=()=>X(s,!1),b("streamBiz").onclick=J,b("startCurrent").onclick=()=>X(t.chosen),b("yangtzeTour").onclick=()=>X(s,!1),b("streamExit").onclick=()=>{let O=c(f.p);H(),e.show(O)},b("streamStations").onchange=O=>Y(+O.target.value),b("riverPlay").onclick=tt,b("riverDwell").onclick=()=>{x=!x,g=0,$l("riverDwell",x),B()},b("riverPrev").onclick=()=>Y(A.findLast(O=>O.at<d-1e-5)?.i),b("riverNext").onclick=()=>Y(A.find(O=>O.at>d+1e-5)?.i),b("riverReset").onclick=()=>Y(0),b("riverAll").onclick=()=>I(),b("riverFollow").onclick=()=>L(),b("locateStation").onclick=()=>{S=!1,V(),M="site",e.fly({lon:T.lon,lat:T.lat,zoom:t.flat?Math.min(290,630*360/n.mapWidth):n.d0*6378/155,tilt:0,bearing:0},640)},b("riverProgress").oninput=O=>{e.halt(),g=0,S=!1,d=+O.target.value/1e4*f.total,y||M==="site"?L(90):M==="all"&&I(90),B(),N(),e.dirty()},b("riverMotion").onchange=O=>{t.motionChosen=!0,t.riverMotion=O.target.checked,t.riverMotion&&(t.hydrology=b("hydrology").checked=!0),e.dirty()};for(let O of["routes","routeLayer","history","openIndustry","industryLayer","mountains","tilted","spin"])b(O)?.addEventListener("click",H,!0);return b("riverData").onclick=b("streamInfo").onclick=()=>{if(!b("riverDownload").href){let O={type:"Feature",properties:{name:"\u957F\u6C5F\u5E72\u6D41",note:r.note,license:"ODbL-1.0",attribution:"\xA9 OpenStreetMap contributors",sources:r.sources},geometry:{type:"LineString",coordinates:s.hydro.p[0]}},G=[...r.branches,...r.network].map(({name:K,url:ct,line:vt,river:yt,source:F,approx:k,branch:kt})=>({type:"Feature",properties:{name:K,river:yt||"\u957F\u6C5F",source:ct,upper:F,approx:k,license:"ODbL-1.0",attribution:"\xA9 OpenStreetMap contributors / Natural Earth"},geometry:kt?{type:"MultiLineString",coordinates:[vt,kt]}:{type:"LineString",coordinates:vt}})),z={type:"FeatureCollection",features:[O,...G]};b("riverDownload").href=URL.createObjectURL(new Blob([JSON.stringify(z)],{type:"application/geo+json"})),rn("riverNotes",r.note+" \u5171\u6536\u5F55 "+r.network.length+" \u6761\u652F\u6D41\u5BFC\u89C8\u3002\u7EBF\u4F4D\u7EFC\u5408 Natural Earth \u548C OpenStreetMap\uFF0C\u6CB3\u53E3\u5206\u6C4A\u5904\u53EF\u80FD\u4E0E\u9009\u5B9A\u7684\u5E72\u6D41\u6C4A\u9053\u4E0D\u540C\u3002\u79E6\u6DEE\u6CB3\u7ECF\u5939\u6C5F\u63A5\u5165\u957F\u6C5F\u3002");for(let[K,ct]of r.sources.slice(2)){let vt=document.createElement("a");vt.href=ct,vt.textContent=K+" \u2197",vt.target="_blank",vt.rel="noopener",b("riverRefs").append(vt)}}b("streamNotes").showModal()},b("closeStreamNotes").onclick=()=>b("streamNotes").close(),{start:X,end:H,jump:Y,toggle:tt,manual:V,resize:ft,tick:ot,names:h,returnToBiz:J,remap:j,refocus:L,caption:O=>O.profile?a(O).length+" \u5904 \xB7 "+(O.children?.length||0)+" \u652F\u6D41":"",get playing(){return S},get moving(){return S&&y},get position(){return f&&!T?.offChannel?f.at(d):null},drawStops(O,G){f&&Fy(n,O,G,A.concat(f.extras.filter(z=>C==="all"||C===z.type)),T,f.at(d))},paint(O){let G=!t.hydrology||!(f&&Oi(f.p)||i.traces?.some(z=>z.p===s||z.p.branchURL));b("riverAttribution").hidden!==G&&(b("riverAttribution").hidden=G),o(O,f,d,!f||S&&!w)},selectWater(O,G){if(!f)return!1;if(O.branch&&O!==f.p)return X(O,!0),!0;let z=O.mouth&&f.stops.find(K=>K.name===O.mouth);return z?(Y(z.i),!0):O!==f.p?!1:(G&&(e.halt(),g=0,S=!1,d=f.snap({lon:G[0],lat:G[1]}),B(),L(480)),!0)},suggest(O){return O.length<2?[]:r.places.filter(G=>[G.name,...G.aliases||[]].some(z=>z.includes(O))).sort((G,z)=>+(z.name===O)-+(G.name===O)).slice(0,4).map(G=>({name:G.name,flowSite:G,owner:G.river||"\u957F\u6C5F",type:"water"}))},visit(O){let G=i.index.get(O.owner);X(O.flowSite.branchOnly?p(G,O.flowSite.branch):G,!1);let z=f?.all.find(K=>K.name===O.name);z&&Y(z.i)}}}var $e=Uint8Array,Er=Uint16Array,Oy=Int32Array,Gu=new $e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wu=new $e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zy=new $e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xu=function(n,t){for(var e=new Er(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new Oy(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},qu=Xu(Gu,2),Yu=qu.b,By=qu.r;Yu[28]=258,By[258]=28;var Zu=Xu(Wu,0),Vy=Zu.b,D_=Zu.r,Ql=new Er(32768);for(ne=0;ne<32768;++ne)Zn=(ne&43690)>>1|(ne&21845)<<1,Zn=(Zn&52428)>>2|(Zn&13107)<<2,Zn=(Zn&61680)>>4|(Zn&3855)<<4,Ql[ne]=((Zn&65280)>>8|(Zn&255)<<8)>>1;var Zn,ne,rs=(function(n,t,e){for(var i=n.length,r=0,s=new Er(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new Er(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Er(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],p=t-n[r],u=o[n[r]-1]++<<p,h=u|(1<<p)-1;u<=h;++u)a[Ql[u]>>l]=c}else for(a=new Er(i),r=0;r<i;++r)n[r]&&(a[r]=Ql[o[n[r]-1]++]>>15-n[r]);return a}),ss=new $e(288);for(ne=0;ne<144;++ne)ss[ne]=8;var ne;for(ne=144;ne<256;++ne)ss[ne]=9;var ne;for(ne=256;ne<280;++ne)ss[ne]=7;var ne;for(ne=280;ne<288;++ne)ss[ne]=8;var ne,Ju=new $e(32);for(ne=0;ne<32;++ne)Ju[ne]=5;var ne;var Hy=rs(ss,9,1);var Gy=rs(Ju,5,1),Kl=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},vn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},jl=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Wy=function(n){return(n+7)/8|0},Xy=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new $e(n.subarray(t,e))};var qy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_n=function(n,t,e){var i=new Error(t||qy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,_n),!e)throw i;return i},Yy=function(n,t,e,i){var r=n.length,s=i?i.length:0;if(!r||t.f&&!t.l)return e||new $e(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new $e(r*3));var c=function(vt){var yt=e.length;if(vt>yt){var F=new $e(Math.max(yt*2,vt));F.set(e),e=F}},p=t.f||0,u=t.p||0,h=t.b||0,m=t.l,g=t.d,x=t.m,f=t.n,d=r*8;do{if(!m){p=vn(n,u,1);var S=vn(n,u+1,3);if(u+=3,S)if(S==1)m=Hy,g=Gy,x=9,f=5;else if(S==2){var A=vn(n,u,31)+257,T=vn(n,u+10,15)+4,v=A+vn(n,u+5,31)+1;u+=14;for(var _=new $e(v),w=new $e(19),E=0;E<T;++E)w[zy[E]]=vn(n,u+E*3,7);u+=T*3;for(var I=Kl(w),L=(1<<I)-1,N=rs(w,I,1),E=0;E<v;){var W=N[vn(n,u,L)];u+=W&15;var y=W>>4;if(y<16)_[E++]=y;else{var B=0,X=0;for(y==16?(X=3+vn(n,u,3),u+=2,B=_[E-1]):y==17?(X=3+vn(n,u,7),u+=3):y==18&&(X=11+vn(n,u,127),u+=7);X--;)_[E++]=B}}var H=_.subarray(0,A),V=_.subarray(A);x=Kl(H),f=Kl(V),m=rs(H,x,1),g=rs(V,f,1)}else _n(1);else{var y=Wy(u)+4,M=n[y-4]|n[y-3]<<8,C=y+M;if(C>r){l&&_n(0);break}a&&c(h+M),e.set(n.subarray(y,C),h),t.b=h+=M,t.p=u=C*8,t.f=p;continue}if(u>d){l&&_n(0);break}}a&&c(h+131072);for(var Y=(1<<x)-1,tt=(1<<f)-1,ot=u;;ot=u){var B=m[jl(n,u)&Y],ft=B>>4;if(u+=B&15,u>d){l&&_n(0);break}if(B||_n(2),ft<256)e[h++]=ft;else if(ft==256){ot=u,m=null;break}else{var J=ft-254;if(ft>264){var E=ft-257,j=Gu[E];J=vn(n,u,(1<<j)-1)+Yu[E],u+=j}var O=g[jl(n,u)&tt],G=O>>4;O||_n(3),u+=O&15;var V=Vy[G];if(G>3){var j=Wu[G];V+=jl(n,u)&(1<<j)-1,u+=j}if(u>d){l&&_n(0);break}a&&c(h+131072);var z=h+J;if(h<V){var K=s-V,ct=Math.min(V,z);for(K+h<0&&_n(3);h<ct;++h)e[h]=i[K+h]}for(;h<z;++h)e[h]=e[h-V]}}t.l=m,t.p=ot,t.b=h,t.f=p,m&&(p=1,t.m=x,t.d=g,t.n=f)}while(!p);return h!=e.length&&o?Xy(e,0,h):e.subarray(0,h)};var Zy=new $e(0);var Jy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&_n(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},$y=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Ar(n,t){var e=Jy(n);return e+8>n.length&&_n(6,"invalid gzip data"),Yy(n.subarray(e,-8),{i:2},t&&t.out||new $e($y(n)),t&&t.dictionary)}var Ky=typeof TextDecoder<"u"&&new TextDecoder,jy=0;try{Ky.decode(Zy,{stream:!0}),jy=1}catch{}var Qy=[0,0,2.25,3.1,7.6,14,22,31,44],tv=[0,1.8,5,12,18,32,55,98,168],ev=[0,.8,3,8,15,24,39,60,85],os=(n,t,e,i=!1)=>n.project({lon:t,lat:e,n:n.local||n.s.flat?null:fe(t,e),h:n.local?0:n.baseHeight(t,e),chart:i});function tc(n){let t=n.s.flat?.55:n.s.tilt>48?3.5:n.s.tilt>20?1.8:n.ppd<12?1.7:.85,e=Math.min(180,Math.max(2,n.h*t/n.ppd));return{dx:Math.min(180,n.w*t/n.ppd/(n.s.flat?1:Math.max(.04,Math.cos(Math.min(89,Math.abs(n.s.lat)+e)*Ot)))),dy:e}}function nv(n,t,e){let{s:i,ppd:r,w:s,h:o}=n,a=t.hydro,l=new Path2D,c=[],p=[],u=1/0,h=1/0,m=-1/0,g=-1/0,x=(e?.68:1.45)/r,f=Math.cos(i.lat*Ot),d=!1;for(let S of a.p){let y=t.direction&&S===a.p[0],M=!1,C=-1e3,A=-1e3,T;for(let v=0;v<S.length;v++){let[_,w]=S[v];if(S.length>2e3&&a.kind==="river"&&r>75&&i.tilt<15&&(Math.abs(w-i.lat)>o*1.6/r+1||Math.abs(Jt(_-i.lon))*f>s*1.65/r+1)){M=!1;continue}if(v&&v<S.length-1&&Math.abs(_-C)*f+Math.abs(w-A)<x)continue;C=_,A=w;let E=os(n,_,w,!0);if(!E||E[2]<.12){M=!1,d=!0;continue}let[I,L]=E;y&&(M||(T=[],p.push(T)),T.push([I,L,t.km?.[v]])),M?l.lineTo(I,L):l.moveTo(I,L),M=!0,u=Math.min(u,I),h=Math.min(h,L),m=Math.max(m,I),g=Math.max(g,L),I>2&&I<s-2&&L>2&&L<o-2&&c.push(E)}!d&&a.kind==="lake"&&l.closePath()}if(!(u>s||m<0||h>o||g<0))return{path:l,samples:c,trace:p,xx:u,yy:h,rx:m,ry:g,broken:d,p:t}}function $u(n,t,e,i){let{path:r,p:s,broken:o}=t,a=s.hydro.kind==="lake";a&&!o&&(n.fillStyle=i?"#179fdacb":"#0d77b5ae",n.fill(r,"evenodd"));let l=(i?3.35:s.inYangtze&&s.touring?2.4:a?1.12:s.rank<=1?1.85:s.rank===2?1.55:s.rank<=4?1.17:.86)*e;i&&(n.lineWidth=l+8*e,n.strokeStyle="#208acb75",n.stroke(r)),n.lineWidth=l+(i?2.6:s.rank<=3?1.42:.92)*e,n.strokeStyle=i?"#042e4b":s.touring?"#023c49":"#072b488c",n.stroke(r),n.lineWidth=l,n.strokeStyle=i?"#5dedff":s.touring?"#46eec2":a?"#55cbfa":s.rank<=2?"#58d7ff":s.rank<=5?"#5ec9f2dc":"#69c9ecc4",n.stroke(r)}function Ku(n,t,e,i){let{s:r,hydro:s,ppd:o}=n;if(s.paths=[],s.labelSites=[],s.traces=[],!r.hydrology||r.dry||r.learning||r.sailing)return;let{dx:a,dy:l}=tc(n),c=n.regional?.water,p=c?.active&&c.complete&&o>170,u=p&&o>370?new Map:null;if(u)for(let f of c.names){if(f.type!=="lake"&&f.type!=="river")continue;let d=u.get(f.name)||[];d.length<45&&d.push(f),u.set(f.name,d)}let h=o/(i?2:1),m=[],g=new Set;t.save(),t.lineCap=t.lineJoin="round";for(let f of s.all){let d=f.hydro,S=r.chosen===f;if(f.touring=r.riverTour&&(f.branch?.river===r.chosen?.name||r.chosen?.branch?.river===f.name||f.inYangtze&&r.chosen?.name==="\u957F\u6C5F"),h<Qy[f.rank]&&!S&&!f.touring)continue;let[y,M,C,A]=d.box;if(M>r.lat+l||A<r.lat-l||Math.abs(Jt(f.lon-r.lon))>a+(C-y)/2)continue;let T=(C-y+A-M)*o;if(!S&&T<(f.profile?1:5)*e||p&&!S&&!f.touring&&(!f.name||o>750)||n.local&&r.tilt>38&&!S&&!f.touring&&(!f.name||o>1500))continue;let v=nv(n,f,S);if(!v)continue;let _=!p||f.touring||S&&(r.riverTour||o<240||f.direction&&r.riverMotion);if(!i&&f.direction&&_&&v.trace.length&&s.traces.push(v),_&&m.push(v),!f.name||(_&&!i&&(f.touring||S?s.paths.unshift(v):s.paths.push(v)),r.riverTour&&!S&&!f.touring&&f.rank>2&&o<70)||g.has(f.name)||!S&&(h<ev[f.rank]||!f.profile&&T<27*e))continue;let{samples:w}=v,E=[];if(d.kind==="lake"){let I=os(n,f.lon,f.lat);I&&I[2]>.1&&t.isPointInPath(v.path,I[0]*n.dpr,I[1]*n.dpr,"evenodd")&&E.push(I)}for(let I of[.5,.33,.66,.2,.8,.12,.9]){let L=w[Math.floor(w.length*I)];L&&E.push(L)}if(u?.has(f.name)){let I=u.get(f.name).map(L=>os(n,L.lon,L.lat)).filter(Boolean);I.length&&(E=I.concat(E))}E.length&&(s.labelSites.push({p:f,anchors:E,kind:d.kind,active:S}),g.add(f.name))}for(let f=m.length-1;f>=0;f--){let d=m[f];r.chosen!==d.p&&$u(t,d,e,!1)}let x=m.find(f=>f.p===r.chosen);x&&$u(t,x,e,!0),t.restore()}function ju(n,t,e){if(!n.s.hydrology||!n.hydro?.paths?.length)return null;let i=document.getElementById("labels").getContext("2d"),r=n.dpr;i.save(),i.lineWidth=7;let s=null;for(let o of n.hydro.paths)if(!(t<o.xx-4||t>o.rx+4||e<o.yy-4||e>o.ry+4)&&(o.p.hydro.kind==="lake"&&!o.broken&&i.isPointInPath(o.path,t*r,e*r,"evenodd")||i.isPointInStroke(o.path,t*r,e*r))){s=o.p;break}return i.restore(),s}function iv(n,t){let e=n.hydro,{dx:i,dy:r}=tc(n),{lon:s,lat:o}=n.s;if(t<50)return e.mountains;let a=[];for(let l=Math.floor((s-i)/5);l<=Math.floor((s+i)/5);l++)for(let c=Math.floor((o-r)/5);c<=Math.floor((o+r)/5);c++){let p=e.grids.get((l>35?l-72:l<-36?l+72:l)+":"+c);p&&a.push(...p)}return a.sort((l,c)=>l.rank-c.rank||c.elevation-l.elevation)}function Qu(n,t,e,i,r,s){let{s:o,hydro:a,ppd:l,w:c,h:p}=n;if(o.sailing||o.learning)return;let u=l/(r?2:1);u<5.2&&!r&&(i*=u<2?.79:.89);let h=s?a.printed=new Set:a.printed,m=new Set(n.hits.map(f=>f[4].name));t.save(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let g=(f,d,S,y=!1,M=!1)=>{let C=f.name;if(o.riverTour&&n.stream.names.has(C)||!C||h.has(C)||m.has(C)||C.length>30&&!y)return;let A=S==="lake"||S==="river",T=S==="town",v=S==="peak",_=S==="range",w=v&&f.elevation>0&&u>115?C+" "+Math.round(f.elevation)+" m":C,E=(y?15:_?13.5:A&&f.rank<=2?13:T?11.5:12)*i;t.font=(A||_||y?"600 ":"500 ")+E+'px "Microsoft YaHei UI","PingFang SC",sans-serif';let I=t.measureText(w).width/2+(y?10:3)*i,L=(y?14:9)*i,W=A&&u<11&&["\u957F\u6C5F","\u9EC4\u6CB3","\u4E9A\u9A6C\u5B59\u6CB3","\u6052\u6CB3","\u5BC6\u897F\u897F\u6BD4\u6CB3","\u5C3C\u7F57\u6CB3","\u521A\u679C\u6CB3","\u591A\u7459\u6CB3"].includes(C)?[[0,0],[I+14,0],[-I-14,0],[0,-18],[0,18],[I+13,-19],[-I-13,19],[I+16,22],[-I-16,-22]]:[[0,0]];for(let[B,X]of W)for(let[H,V,Y]of d){let tt=H+B,ot=V+X;if(!(Y<.2||tt<0||tt>c||ot<0||ot>p)&&!(!n.local&&!o.flat&&o.zoom<1.3&&Math.hypot(Math.abs(tt-c/2)+I*.78,Math.abs(ot-p/2)+L)>n.focal/Math.sqrt((1+n.dist)**2-1)-3))for(let ft of v||T?[-14,14]:S==="river"?[-10,12]:[0,-11,13]){let J=ot+ft*i,j=[tt-I,J-L,tt+I,J+L];if(!(j[0]<2||j[2]>=c-1||j[1]<3||j[3]>=p-1||e.some(([O,G,z,K])=>j[0]<z+3&&j[2]>O-3&&j[1]<K+2&&j[3]>G-2))){if((B||X)&&(t.beginPath(),t.moveTo(H,V),t.lineTo(tt,J),t.strokeStyle="#06233bbe",t.lineWidth=2.25*i,t.stroke(),t.strokeStyle="#9ee6ff",t.lineWidth=.95*i,t.stroke()),e.push(j),h.add(C),!r&&!M&&n.hits.push([...j,f]),!r&&M){let O=a.index.get(C);A&&O&&Math.abs(Jt(O.lon-f.lon))<(O.hydro.box[2]-O.hydro.box[0])*.5+1&&Math.abs(O.lat-f.lat)<(O.hydro.box[3]-O.hydro.box[1])*.5+1?n.hits.push([...j,O]):v?n.hits.push([...j,{...f,mountain:!0}]):n.hits.push([...j,{...f,localName:!0}])}(T||v)&&(t.beginPath(),v?(t.moveTo(tt,ot-4*i),t.lineTo(tt+4*i,ot+3*i),t.lineTo(tt-4*i,ot+3*i),t.closePath()):t.arc(tt,ot,2.2*i,0,6.29),t.strokeStyle="#142632",t.lineWidth=1.3*i,t.fillStyle=v?"#ffe3a0":"#ecf5ff",t.fill(),t.stroke()),y&&(t.beginPath(),t.roundRect(j[0],j[1],I*2,L*2,7*i),t.fillStyle="#052f45f5",t.fill(),t.strokeStyle="#90faff",t.lineWidth=1.25*i,t.stroke()),t.strokeStyle=A?"#042e4be8":"#152033dc",t.lineWidth=(A?3.5:3)*i,t.strokeText(w,tt,J),t.fillStyle=y?"#abffff":A?"#abeaff":T?"#fcfaff":"#ffe7ac",t.fillText(w,tt,J);return}}}};if(s&&!o.riverTour&&o.chosen?.hydro&&o.chosen.stops?.length>1&&!o.chosen.focusedStop&&!r){let f=o.chosen,S=f.hydro.kind==="river"?["\u4E0A\u6E38","\u4E2D\u6E38","\u4E0B\u6E38"]:f.sides;for(let[y,M]of f.stops.entries()){let C=os(n,...M);if(!C||C[2]<.2)continue;let[A,T]=C;if(A<8||T<8||A>c-8||T>p-8)continue;let v={focusTarget:f,stopIndex:y+1,name:S[y]};n.hits.push([A-9,T-9,A+9,T+9,v]),t.beginPath(),t.arc(A,T,4.8*i,0,6.29),t.fillStyle="#ffcd6b",t.fill(),t.lineWidth=1.7*i,t.strokeStyle="#273241",t.stroke(),e.push([A-6,T-6,A+6,T+6]);for(let _ of[-20,20]){let w=T+_*i,E=18*i,I=10*i,L=[A-E,w-I,A+E,w+I];if(!(L[0]<2||L[1]<2||L[2]>c-2||L[3]>p-2||e.some(([N,W,B,X])=>L[0]<B+1&&L[2]>N-1&&L[1]<X+1&&L[3]>W-1))){t.beginPath(),t.roundRect(L[0],L[1],2*E,2*I,5),t.fillStyle="#16263bea",t.fill(),t.font="600 "+12*i+'px "Microsoft YaHei UI",sans-serif',t.fillStyle="#ffdc8a",t.fillText(S[y],A,w),e.push(L),n.hits.push([...L,v]);break}}}}let x=f=>f.active||!!f.p.profile&&u>=11||f.p.rank<=3&&u>13;for(let f of a.labelSites||[])x(f)===s&&g(f.p,f.anchors,f.kind,f.active);if(!s&&(o.names||o.mountainNames||o.hydrology)){if(o.mountainNames&&!o.riverTour){let{dx:d,dy:S}=tc(n);if(u<12)for(let y of a.principal){let M=n.project(y);M&&g(y,[M],"range")}for(let y of iv(n,u)){if(u<tv[y.rank])break;if(Math.abs(y.lat-o.lat)>S||Math.abs(Jt(y.lon-o.lon))>d||h.has(y.name)||y===o.chosen)continue;y.n||(y.n=fe(y.lon,y.lat),y.h=n.baseHeight(y.lon,y.lat));let M=n.project(y);M&&g(y,[M],y.range?"range":"peak")}}let f=n.regional?.water;if(f?.active){let d=[];for(let S of f.names)h.has(S.name)||m.has(S.name)||S.type==="peak"&&(!o.mountainNames||o.riverTour)||!o.hydrology&&(S.type==="river"||S.type==="lake")||S.type==="town"&&(!o.names||m.has(S.name.replace(/市$/,"")))||S.name==="\u6C49\u6C5F"&&h.has("\u6C49\u6C34")&&S.lon>105&&S.lon<115||u<180&&S.importance>1||S.type==="town"&&u<240||Math.abs(S.lat-o.lat)>p*2/l||Math.abs(Jt(S.lon-o.lon))*Math.cos(o.lat*Ot)>c*2/l||d.push(S);d.sort((S,y)=>S.importance-y.importance||y.elevation-S.elevation);for(let S of d.slice(0,1400)){if(h.has(S.name))continue;let y=os(n,S.lon,S.lat);y&&g(S,[y],S.type,!1,!0)}}}t.restore()}var tf=n=>n==="lake"?"\u6E56\u6CCA":"\u6CB3\u6D41",rv={\u957F\u6C5F:["\u901A\u5929\u6CB3","\u91D1\u6C99\u6C5F","\u6CB1\u6CB1\u6CB3","\u957F\u6C5F\u6C34\u7CFB"],\u9EC4\u6CB3:["\u9EC4\u6CB3\u6C34\u7CFB","huang he"],\u4E9A\u9A6C\u5B59\u6CB3:["\u4E9A\u9A6C\u900A\u6CB3","\u4E9A\u9A6C\u900A","\u4E9A\u9A6C\u5B59","amazon river"],\u6E44\u516C\u6CB3:["\u6F9C\u6CA7\u6C5F"],\u73E0\u6C5F:["\u897F\u6C5F","\u5357\u76D8\u6C5F","\u7EA2\u6C34\u6CB3","\u9ED4\u6C5F"],\u5C3C\u7F57\u6CB3:["\u767D\u5C3C\u7F57\u6CB3"]},ef={\u957F\u6C5F:[[99.9,27.2],[114.27,30.55],[120.3,32]],\u9EC4\u6CB3:[[101.8,36.1],[110.45,36.1],[118.2,37.5]],\u6052\u6CB3:[[78.1,29.9],[83.02,25.3],[89.7,23.8]],\u4E9A\u9A6C\u5B59\u6CB3:[[-73.25,-3.7],[-60,-3.13],[-52,-1.5]],\u5C3C\u7F57\u6CB3:[[31.6,4.8],[32.5,15.6],[31.23,30.05]],\u6E44\u516C\u6CB3:[[100.3,22],[102.6,17.9],[105.1,11.5]],\u73E0\u6C5F:[[104,25],[109.5,23.6],[113.15,22.7]],\u521A\u679C\u6CB3:[[25.2,.5],[18.5,-.5],[15.3,-4.3]],\u5BC6\u897F\u897F\u6BD4\u6CB3:[[-93.25,44.98],[-90.2,38.6],[-90.05,29.97]],\u591A\u7459\u6CB3:[[10,48.4],[19,47.5],[28.9,45.3]],\u96C5\u9C81\u85CF\u5E03\u6C5F:[[85.1,29.3],[90.7,29.3],[94.4,29.2]],\u9ED1\u9F99\u6C5F:[[124,53],[132.3,47.8],[139.9,52.8]],\u5370\u5EA6\u6CB3:[[76,35],[71.4,31],[68.3,25.4]],\u4F0F\u5C14\u52A0\u6CB3:[[36.5,56.8],[49.1,55.8],[47.7,46.4]],\u52D2\u62FF\u6CB3:[[106,56],[129.7,62],[126.7,71]],\u9102\u6BD5\u6CB3:[[83,54],[74,61],[66.5,66]],\u53F6\u5C3C\u585E\u6CB3:[[92.8,56],[90,62],[86.2,69.4]],\u8D5E\u6BD4\u897F\u6CB3:[[23.2,-16.8],[28.8,-16.4],[35.5,-18]],\u5C3C\u65E5\u5C14\u6CB3:[[-8,12.7],[2.1,13.5],[6.7,6.2]],\u5965\u91CC\u8BFA\u79D1\u6CB3:[[-66,3],[-67,7.5],[-62,8.3]],\u5DF4\u62C9\u90A3\u6CB3:[[-54.5,-25.5],[-58.9,-27.5],[-60.6,-33]],\u83B1\u8335\u6CB3:[[9.5,47],[7.6,50.4],[5.8,51.9]],\u5723\u52B3\u4F26\u65AF\u6CB3:[[-76,44.3],[-73.6,45.5],[-69.7,47.9]],\u58A8\u7D2F\u6CB3:[[147.9,-36],[144.7,-36],[139.3,-35]]},sv=(n,[t,e])=>{let i,r=1/0;for(let s of n)for(let o of s){let a=(o[0]-t)**2+(o[1]-e)**2;a<r&&(r=a,i=o)}return i},Lo=n=>Math.max(n.box[2]-n.box[0],n.box[3]-n.box[1]),Do=n=>String(n||"").toLowerCase().trim();function ov(){let n=b("hydroData"),t=atob(n.textContent);n.remove();let e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return JSON.parse(new TextDecoder().decode(Ar(e)))}function rf(n,t){let[e,i,r,s]=ov(),o=new Map,a=[],l=[],c=[],p=[],u=new Set(n.places.map(f=>f.name));for(let f of e.sort((d,S)=>d.rank-S.rank||Lo(S)-Lo(d))){let[d,S,y,M]=f.box,C=(d+y)/2,A=(S+M)/2,T={name:f.name||f.en||"",en:f.en,lon:C,lat:A,type:"water",hydro:f,priority:34+f.rank,rank:f.rank};a.push(T),T.name&&(l.push(T),(!o.has(T.name)||Lo(o.get(T.name).hydro)<Lo(f))&&o.set(T.name,T))}for(let f of i){let d=o.get(f.name);!d||d.hydro.kind!==f.kind||(d.profile=f,d.en=f.en,d.priority=0,d.rank=1,d.terms=[...f.aliases||[],...rv[d.name]||[],d.hydro.en].map(Do),p.push(d))}let h=["\u957F\u6C5F","\u9EC4\u6CB3","\u6052\u6CB3","\u4E9A\u9A6C\u5B59\u6CB3","\u5C3C\u7F57\u6CB3","\u73E0\u6C5F","\u6E44\u516C\u6CB3","\u5BC6\u897F\u897F\u6BD4\u6CB3","\u521A\u679C\u6CB3","\u591A\u7459\u6CB3","\u8D1D\u52A0\u5C14\u6E56","\u9131\u9633\u6E56","\u91CC\u6D77","\u9752\u6D77\u6E56"],m=f=>h.includes(f.name)?h.indexOf(f.name):f.profile?20:100+f.rank;p.sort((f,d)=>m(f)-m(d)),a.sort((f,d)=>m(f)-m(d));for(let f of n.places)o.has(f.name)&&!f.spot&&["landmark","sea"].includes(f.type)&&(f.waterDuplicate=!0);let g=n.places.filter(f=>f.type==="peak"||f.name.endsWith("\u5C71\u8109"));for(let[f,d,S,y,M,C,A]of r){if(!f||!Number.isFinite(d)||!Number.isFinite(S))continue;let T=u.has(f)&&g.find(_=>_.name===f&&Math.abs(_.lat-S)<.35&&Math.abs(_.lon-d)<.35);if(T){A>0&&(T.elevation=A),C&&C!==T.en&&(T.terms=[...T.terms||[],Do(C)]);continue}let v={name:f,lon:d,lat:S,type:y==="peak"?"peak":"landmark",range:y==="range",rank:M,en:C||"",elevation:A,priority:56+M,mountain:!0};c.push(v),l.push(v)}c.sort((f,d)=>f.rank-d.rank||d.elevation-f.elevation);let x=new Map;for(let f of c){let d=Math.floor(f.lon/5)+":"+Math.floor(f.lat/5);x.has(d)||x.set(d,[]),x.get(d).push(f)}n.hydro={flowData:s,all:a,index:o,major:p,catalog:l,mountains:c,grids:x,principal:g.filter(f=>f.type!=="peak"&&f.rank<=2),draw:Ku,labels:Qu,pick:ju}}function av(n){let[t,e,i,r]=n.hydro.box,s=r-e>(i-t)*Math.cos(n.lat*Ot),o=n.hydro.p.flat(),a=s?1:0;return n.sides=s?["\u5317\u5CB8","\u5357\u5CB8"]:["\u4E1C\u5CB8","\u897F\u5CB8"],[o.reduce((l,c)=>l[a]>c[a]?l:c),o.reduce((l,c)=>l[a]<c[a]?l:c)]}function nf(n,t,e=!1){let i=n.getContext("2d"),{width:r,height:s}=n,o=t.hydro;i.clearRect(0,0,r,s);let[a,l,c,p]=o.box,u=Math.cos(t.lat*Ot),h=Math.min((r-24)/Math.max(.001,(c-a)*u),(s-22)/Math.max(.001,p-l)),m=([g,x])=>[r/2+(g-t.lon)*u*h,s/2-(x-t.lat)*h];if(i.lineCap=i.lineJoin="round",!e){i.strokeStyle="#c3e0ff16",i.lineWidth=1,i.beginPath();for(let g=24;g<r;g+=48)i.moveTo(g,0),i.lineTo(g,s);for(let g=20;g<s;g+=48)i.moveTo(0,g),i.lineTo(r,g);i.stroke()}i.beginPath();for(let g of o.p){i.moveTo(...m(g[0]));for(let x=1;x<g.length;x++)i.lineTo(...m(g[x]));o.kind==="lake"&&i.closePath()}if(o.kind==="lake"&&(i.fillStyle="#1a84b9ac",i.fill()),i.strokeStyle="#81ddff",i.lineWidth=e?2.9:3.2,i.stroke(),!e)for(let g of t.stops||[])i.beginPath(),i.arc(...m(g),6.5,0,Math.PI*2),i.fillStyle="#ffc764",i.fill(),i.strokeStyle="#102c44",i.lineWidth=2,i.stroke()}function sf(n,t,{goto:e,fly:i,openPanel:r,closePanels:s,dirty:o,realScale:a,reflectOptions:l}){let c=n.hydro,p=b("waterArea"),u=b("waterList"),h=b("hydroCard"),m=null,g="",x=[],f=[],d=0;for(let T of new Set(c.major.map(v=>v.profile.region)))p.add(new Option(T,T));function S(){let T=Do(b("waterFilter").value);x=c.major.filter(v=>{let _=v.profile;return(!g||g===_.kind)&&(!p.value||p.value===_.region)&&(!T||[v.name,v.en,_.detail,_.flow,...v.terms].some(w=>Do(w).includes(T)))}),b("hydroCount").textContent=x.length+" \u5904";for(let v of b("waterKinds").children)v.setAttribute("aria-pressed",g===v.dataset.kind);u.replaceChildren();for(let v of x){let _=document.createElement("button");_.innerHTML='<canvas width="128" height="84"></canvas><div><strong></strong><small></small></div><span></span>',nf(_.firstChild,v,!0),_.querySelector("strong").textContent=v.name,_.querySelector("small").textContent=v.profile.flow,_.lastChild.textContent=v.profile.region+" \xB7 "+tf(v.hydro.kind),_.onclick=()=>e(v),u.append(_)}if(!x.length){let v=document.createElement("p");v.textContent="\u5F53\u524D\u7B5B\u9009\u6CA1\u6709\u5339\u914D\u9879\u3002\u53EF\u7528\u53F3\u4E0A\u89D2\u7684\u641C\u7D22\u6846\u67E5\u627E\u66F4\u591A\u6CB3\u6E56\u3002",u.append(v)}u.scrollTop=0}for(let T of b("waterKinds").children)T.onclick=()=>{g=T.dataset.kind,S()};p.onchange=S,b("waterFilter").oninput=S,b("waterFilter").onkeydown=T=>{T.key==="Enter"&&!T.isComposing&&x.length&&e(x[0]),T.key==="Escape"&&s()};function y(){m?.profile&&!x.includes(m)&&(g="",p.value="",b("waterFilter").value=""),r("hydroBrowser"),S(),m&&x.includes(m)&&u.children[x.indexOf(m)]?.scrollIntoView({block:"nearest"})}b("openHydro").onclick=b("backHydro").onclick=y,b("backTopics").onclick=()=>b("topics").click(),b("closeHydro").onclick=()=>{t.chosen=null,o()},b("prevHydro").onclick=()=>e(f[(f.indexOf(m)+f.length-1)%f.length]),b("nextHydro").onclick=()=>e(f[(f.indexOf(m)+1)%f.length]);for(let T of["hydrology","detailOnline","mountainNames"])b(T).onchange=v=>{t[T]=v.target.checked,T==="hydrology"&&!t.hydrology&&(t.riverMotion=b("riverMotion").checked=!1),T==="detailOnline"&&t.detailOnline&&(t.aerial=b("aerial").checked=!0),!t.hydrology&&t.chosen?.hydro&&(t.chosen=null),o()};function M(T,v=0,_){let[w,E,I,L]=T.hydro.box,N=t.flat?1:Math.max(.12,Math.cos(T.lat*Ot)),W=Math.max(.06,(I-w)*N),B=Math.max(.06,L-E),X=Math.min(n.w*(n.w<925?.85:.53)/W,n.h*(n.w<925?.46:.68)/B),H=T.hydro.kind==="lake"?At(Math.min(W,B)*.6,.065,1.4):At(Math.max(B,W)*.044,.08,1.65),V=v?Math.max(1.75*X,Math.min(n.h*.83,n.w*.86)/H):X,[Y,tt]=v?T.stops[v-1]:[T.lon,T.lat];T.focusedStop=v,!v&&n.w<925&&(tt-=.13*n.h/Math.max(V,2)),!v&&n.w>=925&&(Y-=.072*n.w/Math.max(V*N,2));let ot=t.flat?At(V*360/n.mapWidth,1,290):At(V*n.d0/(Ot*n.focal),1,n.d0*6378.137/3);d=v,v&&n.w<925&&(tt-=.095*n.h/V);for(let[ft,J]of Array.from(b("waterStops").children).entries())J.setAttribute("aria-pressed",ft===v);i({lon:Jt(Y),lat:At(tt,-84,84),zoom:ot,bearing:0,tilt:0},_??(v?940:1150))}function C(T){if(s(),b("query").value="",t.picked=null,t.chosen=T,t.hydrology=b("hydrology").checked=!0,t.names=!0,t.dry=!1,t.section=!1,t.orbit=!1,a(),l(),!T.stops){let v=T.hydro.p.reduce((_,w)=>_.length>w.length?_:w);T.stops=ef[T.name]&&T.profile?ef[T.name].map(_=>sv(T.hydro.p,_)):T.hydro.kind==="river"?[v[Math.floor(v.length/2)]]:av(T)}M(T),m=null,o()}function A(){let T=t.chosen?.hydro?t.chosen:null;if(h.hidden=!T||!!t.riverTour,t.riverTour||m===T||(m=T,!T))return;let v=T.hydro,_=T.profile;b("startCurrent").hidden=!(_&&v.kind==="river"),b("riverCount").textContent=n.stream?.caption(T)||"",h.scrollTop=0,b("hydroName").textContent=T.name,b("hydroEn").textContent=T.en&&T.en!==T.name?T.en:"",b("hydroKind").textContent=(_?_.region+" \xB7 ":"")+tf(v.kind),b("hydroFlow").textContent=_?.flow||(v.kind==="lake"?"\u6E56\u5CB8\u8F6E\u5ED3":"\u6CB3\u9053\u8D70\u5411"),b("hydroDesc").textContent=_?.detail||"\u56FE\u4E2D\u9AD8\u4EAE\u7684\u662F "+T.name+" \u7684\u5236\u56FE\u8303\u56F4\u3002\u53EF\u5207\u6362\u5C40\u90E8\u89C6\u89D2\uFF0C\u67E5\u770B\u9644\u8FD1\u7684\u5730\u5F62\u548C\u6C34\u7CFB\u3002",b("hydroDesc").hidden=!_,b("hydroSource").href=_?.url||T.branchURL||"https://www.naturalearthdata.com/downloads/10m-physical-vectors/",b("hydroSource").textContent=_?"\u6C34\u6587\u8D44\u6599 \u2197":"\u5730\u56FE\u6765\u6E90 \u2197",nf(b("hydroThumb"),T),b("waterScale").textContent="\u8F6E\u5ED3\u793A\u610F";let w=b("waterStops");w.replaceChildren(),(T.stops.length===3?["\u5168\u8C8C","\u4E0A\u6E38","\u4E2D\u6E38","\u4E0B\u6E38"]:T.stops.length===2?["\u5168\u8C8C",...T.sides]:["\u5168\u8C8C","\u653E\u5927\u6CB3\u6BB5"]).forEach((I,L)=>{let N=document.createElement("button");N.textContent=I,N.setAttribute("aria-pressed",L===d),N.onclick=()=>M(T,L),w.append(N)}),f=x.includes(T)?x:c.major.includes(T)?c.major:[T],b("hydroIndex").textContent=f.length>1?f.indexOf(T)+1+" / "+f.length:"",b("nextHydro").hidden=b("prevHydro").hidden=f.length<=1}return{show:C,browse:y,refresh:A,focus:M}}function of(n){let t=b(n),e=atob(t.textContent),i=new Uint8Array(e.length);for(let r=0;r<e.length;r++)i[r]=e.charCodeAt(r);return t.remove(),Ar(i)}function lv(n){let t=of("districtShapes"),e=0;function i(){let o=0,a=0,l;do l=t[e++],o|=(l&127)<<a,a+=7;while(l&128);return o}function r(){let o=i();return o>>>1^-(o&1)}function s(){let o=i(),a=new Float32Array(2*o),l=0,c=0,p=181,u=-181,h=-91,m=91;for(let g=0;g<a.length;g+=2){l+=r(),c+=r();let x=a[g]=l*1e-4,f=a[g+1]=c*1e-4;p=Math.min(p,x),u=Math.max(u,x),m=Math.min(m,f),h=Math.max(h,f)}return{xy:a,l:p,r:u,t:h,b:m}}for(let o of n)o.rings=Array.from({length:i()},s),o.edges=Array.from({length:i()},s);if(e!==t.length)throw Error("\u7701\u5DDE\u8FB9\u754C\u6570\u636E\u4E0D\u5B8C\u6574")}function cv(n,t,e){let i=!1;for(let{xy:r,l:s,r:o,t:a,b:l}of n.rings)if(!(t<s||t>o||e<l||e>a))for(let c=2;c<r.length;c+=2){let p=r[c+1],u=r[c-1];p>e!=u>e&&t<r[c]+(r[c-2]-r[c])*(e-p)/(u-p)&&(i=!i)}return i}var as=(n,t=9)=>n.length<=t?n:n.slice(0,t-1)+"\u2026";function hv(n,t){let e=[],{crop:i,faith:r,art:s,langs:o,sites:a}=n.info;if(t.crops&&i){let l=i.items?.filter(([p])=>!p.startsWith("\u5176\u4ED6"))||[],c=(l.length?l:i.staples?.length?i.staples:i.items||[]).slice(0,2).map(p=>p[0]);c.length&&e.push([as(c.join(" \xB7 "),12),"#e0f49b"])}if(t.religion)if(r?.shares?.length){let[l,c]=r.shares[0];e.push([as(l,7)+" "+(+c).toFixed(1)+"%","#dfc1ff"])}else a?.length&&e.push([as(a[0][0]),"#dfc1ff"]);if(t.culture){let l=s?.examples?.[0]?.[0]||o?.[0]?.[0];l&&e.push([as(l,10),"#99dcff"])}return e}function af(n,t,e,i){let r=b("geoScope"),s=b("geoCountry"),o=b("geoProvince"),a,l,c=!1,p="auto",u="-",h=null,m=0;function g(){if(a)return;let v=JSON.parse(new TextDecoder().decode(of("districtData")));l=new Map,a=v.map(([w,E,I,L,N,W,B,X,H])=>{let V={id:w,code:E,name:I,en:L,lon:N,lat:W,w:B,h:X,info:H,chart:!0,n:fe(N,W),size:Math.sqrt(B*X)};return l.has(E)||l.set(E,[]),l.get(E).push(V),V});let _=[...l].map(([w,E])=>[w,n.countriesByCode.get(w)?.name,E]);_.sort((w,E)=>w[1].localeCompare(E[1],"zh-CN"));for(let[w,E,I]of _)s.add(new Option(E,w)),I.sort((L,N)=>L.name.localeCompare(N.name,"zh-CN"))}function x(){g(),c||(lv(a),c=!0)}let f=()=>!!(e.crops||e.religion||e.culture);function d(){return f()&&(p==="local"||p==="auto"&&n.ppd>=17)}function S(){r.hidden=!f(),r.hidden?(h=null,p="auto"):g();for(let v of r.querySelectorAll("button[data-scope]"))v.setAttribute("aria-pressed",v.dataset.scope===p)}function y(v,_){if(u!==v){u=v,s.value=l.has(v)?v:"",o.replaceChildren(new Option("\u9009\u62E9\u7701\u3001\u5DDE\u6216\u90A6",""));let E=l.get(v)||[];for(let I of E)o.add(new Option(I.name,I.id));o.disabled=E.length===0}let w=_?.id||"";o.value!==w&&(o.value=w)}function M(v,_,w,E){if(!f())return null;g();let I=l.get(v),L=d();return L&&I&&x(),h=L&&I&&(E?I.find(N=>N.id===E):I.find(N=>cv(N,_,w)))||null,y(v,h),h}function C(v){if(!v)return;p="local",S();let _=At(Math.min(n.w*(n.w<780?.74:.49)/Math.max(.05,t.flat?v.w/Math.max(.1,Math.cos(v.lat*Ot)):v.w),n.h*(n.w<=760?.34:.62)/Math.max(.05,v.h)),20,1700),w=t.flat?At(_*360/n.mapWidth,1,290):At(_*n.d0/(Ot*n.focal),1,n.d0*6378/115);i.visit(v,w)}for(let v of r.querySelectorAll("button[data-scope]"))v.onclick=()=>{p=v.dataset.scope,S(),i.refresh()};s.onchange=()=>{let v=s.value;if(!v)return;let _=n.countriesByCode.get(v)?.main;_&&(p="country",S(),y(v,null),i.country(_))},o.onchange=()=>C((l.get(s.value)||[]).find(v=>v.id===o.value));function A(v){return!f()||v.length<2?[]:(g(),a.filter(_=>_.name.includes(v)||_.en?.toLowerCase()===v).sort((_,w)=>Number(w.name.startsWith(v))-Number(_.name.startsWith(v))||w.size-_.size).slice(0,3).map(_=>({province:_,type:"country",name:_.name,caption:n.countriesByCode.get(_.code).name+" \xB7 \u7701\u5DDE"})))}function T(v,_){x();let{ppd:w,w:E,h:I}=n,L=Math.max(.05,Math.cos(t.lat*Ot)),N=(t.tilt>35?2:.95)*I/w+1,W=t.flat?E*.65/w+1:Math.min(180,(E/w+1)/Math.max(.025,Math.cos(Math.min(89,Math.abs(t.lat)+N)*Ot))),B=(V,Y)=>n.project({lon:V,lat:Y,n:t.flat||n.local?null:fe(V,Y),h:n.local?0:n.baseHeight(V,Y),chart:!0});function X(V,Y){let{l:tt,r:ot,t:ft,b:J,xy:j}=V;if(J>t.lat+N||ft<t.lat-N||Math.abs(Jt((tt+ot)/2-t.lon))>W+(ot-tt)*.5||(ot-tt+ft-J)*w<2)return;let O=(Y?.8:1.55)/w,G=null,z=-400,K=0;for(let ct=0;ct<j.length;ct+=2){let vt=j[ct],yt=j[ct+1];if(ct>0&&ct<j.length-2&&Math.abs(vt-z)*L+Math.abs(yt-K)<O)continue;if(ct&&Math.abs(vt-z)>175&&(G=null),z=vt,K=yt,Math.abs(yt-t.lat)>N+1||Math.abs(Jt(vt-t.lon))>W+1){G=null;continue}let F=B(vt,yt);if(!F||F[2]<.17){G=null;continue}G?v.lineTo(F[0],F[1]):v.moveTo(F[0],F[1]),G=F}}v.beginPath(),v.lineJoin="round";let H=[];for(let V of a){for(let tt of V.edges)X(tt,!1);if(Math.abs(V.lat-t.lat)>N||Math.abs(Jt(V.lon-t.lon))>W||V.size*w<26&&V!==h)continue;let Y=B(V.lon,V.lat);!Y||Y[2]<.45||Y[0]<5||Y[0]>E-5||Y[1]<5||Y[1]>I-5||(V.valid==null&&(V.valid=n.countryAt(V.lon,V.lat)?.code===V.code),V.valid&&H.push({p:V,x:Y[0],y:Y[1]}))}if(v.lineWidth=2.25,v.strokeStyle="#041c3590",v.stroke(),v.lineWidth=.98,v.strokeStyle="#e1f5ffbc",v.setLineDash([5,2]),v.stroke(),v.setLineDash([]),h){v.beginPath();for(let V of h.rings)X(V,!0);v.lineWidth=4,v.strokeStyle="#082133c9",v.stroke(),v.lineWidth=2.1,v.strokeStyle="#ffe49b",v.stroke()}if(!(t.riverTour||t.sailing||t.learning||t.industry)){H.sort((V,Y)=>+(Y.p===h)-+(V.p===h)||Y.p.size-V.p.size),m=0;for(let{p:V,x:Y,y:tt}of H){let ot=h===V;if(m>(E<720?14:65))break;let ft=hv(V,e);!ot&&(V.size*w<66||!ft.length)&&(ft.length=0);let J=n.countriesByCode.get(V.code)?.name,j=(h&&h.code!==V.code||ot)&&J?J+" \xB7 "+V.name:V.name;ft.unshift([as(j,16),ot?"#ffe59f":"#f9fcff"]),v.font='600 12px "Microsoft YaHei UI",sans-serif';let O=Math.max(...ft.map(([ct])=>v.measureText(ct).width))*.5+8,G=ft.length*8.8+4,z=ot?tt-G-17:tt,K=[Y-O,z-G,Y+O,z+G];Y<O||Y+O>E||z<G||z+G>I||_.some(([ct,vt,yt,F])=>Y-O<yt+4&&Y+O>ct-4&&z-G<F+4&&z+G>vt-4)||(v.beginPath(),v.roundRect(Y-O,z-G,O*2,G*2,7),v.fillStyle=ot?"#082b40f5":"#061e30dc",v.fill(),v.strokeStyle=ot?"#ffe197":"#ceebf755",v.lineWidth=ot?1.5:1,v.stroke(),ft.forEach(([ct,vt],yt)=>{v.fillStyle=vt,v.fillText(ct,Y,z-G+13+17.6*yt)}),_.push(K),m++,n.hits.push([...K,{geoMark:!0,provinceID:V.id,code:V.code,name:V.name,lon:V.lon,lat:V.lat}]))}}}return{locate:M,visit:C,controls:S,suggest:A,wantsLocal:d,render:T,enabled:f,get active(){return h},get scope(){return p},get labels(){return m}}}var uv=[["zones","\u4E94\u5E26","#ffce84"],["climate","\u6C14\u5019\u4E0E\u5B63\u98CE","#7ae1bd"],["crops","\u7ECF\u6D4E\u4F5C\u7269","#d5ed89"],["religion","\u5B97\u6559\u6784\u6210","#d7bdff"],["culture","\u8BED\u8A00\u4E0E\u6587\u5316","#9bdcfa"]],ec="000000 1aa573 41cdb0 99d959 f99859 d87858 f0c15c d9a659 e4d550 d8e36c b5cc6a 56c850 8cce6e 999a58 2aacc1 73c1eb 83b9d0 9e9cde b693dd c497e0 b68bbe 5495e2 678bd0 7281b3 65689b 3d78ba 658bc1 7c8ead 7875a6 99d2ef e5f4fc".split(" "),fv="\u6D77\u57DF Af Am Aw BWh BWk BSh BSk Csa Csb Csc Cwa Cwb Cwc Cfa Cfb Cfc Dsa Dsb Dsc Dsd Dwa Dwb Dwc Dwd Dfa Dfb Dfc Dfd ET EF".split(" "),lf="\u6682\u65E0\u9646\u5730\u5206\u7C7B \u70ED\u5E26\u96E8\u6797 \u70ED\u5E26\u5B63\u98CE \u70ED\u5E26\u8349\u539F \u708E\u70ED\u6C99\u6F20 \u51B7\u6C99\u6F20 \u708E\u70ED\u534A\u5E72\u65F1 \u51B7\u534A\u5E72\u65F1 \u5730\u4E2D\u6D77\u578B\xB7\u590F\u70ED \u5730\u4E2D\u6D77\u578B\xB7\u590F\u6696 \u5730\u4E2D\u6D77\u578B\xB7\u590F\u51C9 \u51AC\u5E72\u590F\u70ED \u51AC\u5E72\u590F\u6696 \u51AC\u5E72\u590F\u51C9 \u5168\u5E74\u6E7F\u6DA6\xB7\u590F\u70ED \u5168\u5E74\u6E7F\u6DA6\xB7\u590F\u6696 \u5168\u5E74\u6E7F\u6DA6\xB7\u590F\u51C9 \u5927\u9646\u6027\xB7\u590F\u5E72\u708E\u70ED \u5927\u9646\u6027\xB7\u590F\u5E72\u6E29\u6696 \u5927\u9646\u6027\xB7\u590F\u5E72\u51C9\u723D \u5927\u9646\u6027\xB7\u590F\u5E72\u51AC\u4E25\u5BD2 \u5927\u9646\u6027\xB7\u51AC\u5E72\u590F\u70ED \u5927\u9646\u6027\xB7\u51AC\u5E72\u590F\u6696 \u5927\u9646\u6027\xB7\u51AC\u5E72\u590F\u51C9 \u5927\u9646\u6027\xB7\u51AC\u5E72\u4E25\u5BD2 \u5927\u9646\u6027\xB7\u6E7F\u6DA6\u590F\u70ED \u5927\u9646\u6027\xB7\u6E7F\u6DA6\u590F\u6696 \u5927\u9646\u6027\xB7\u6E7F\u6DA6\u590F\u51C9 \u5927\u9646\u6027\xB7\u6E7F\u6DA6\u4E25\u5BD2 \u82D4\u539F \u51B0\u539F".split(" "),nc=["\u57FA\u7763\u6559","\u4F0A\u65AF\u5170\u6559","\u65E0\u5B97\u6559\u5F52\u5C5E","\u4F5B\u6559","\u5370\u5EA6\u6559","\u72B9\u592A\u6559","\u5176\u4ED6\u5B97\u6559"],ic=["#89bbff","#85e9b4","#a8b4c6","#ffdc78","#ffad86","#caadff","#efa4de"],rc={zones:["\u4E2D\u56FD\u5929\u6C14\u7F51","https://hebei.weather.com.cn/hbsy/zhzx/03/2284937.shtml"],climate:["Beck \u7B49 \xB7 CC BY 4.0","https://www.gloh2o.org/koppen/"],monsoon:["\u5B63\u98CE\u539F\u7406","https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/wind/monsoons"],crops:["FAOSTAT","https://www.fao.org/faostat/en/#data/QCL"],religion:["Pew Research Center","https://www.pewresearch.org/dataset/dataset-of-global-religious-composition-estimates-for-2010-and-2020/"],culture:["UNESCO \xB7 CC BY-SA 4.0","https://data.unesco.org/explore/dataset/ich001/"],language:["\u8BED\u8A00\u8D44\u6599","https://github.com/mledoze/countries"]},cf=n=>Math.abs(n)<23.44?"\u70ED\u5E26":(n>=0?"\u5317":"\u5357")+(Math.abs(n)<66.56?"\u6E29\u5E26":"\u5BD2\u5E26"),hf=n=>n>0&&n<.1?"\u4F4E\u4E8E 0.1%":n>99.95&&n<100?"\u8D85\u8FC7 99.9%":n.toFixed(1)+"%",Wt=(n,t,e="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t||"",i};function zi([n,t]){let e=Wt("a",n+" \u2197");return e.href=t,e.target="_blank",e.rel="noopener noreferrer",e}function dv(n,t,e){if(!e)return"\u6C34\u9762\u6216\u672A\u8986\u76D6\u7684\u7F51\u683C\u3002\u8BF7\u5728\u9644\u8FD1\u9646\u5730\u53D6\u70B9\u3002";if(e>=29)return"\u5F53\u5730\u4EE5\u4F4E\u6E29\u4E3A\u4E3B\u8981\u9650\u5236\uFF0C\u5C71\u5730\u6C14\u5019\u8FD8\u53D7\u6D77\u62D4\u548C\u5761\u5411\u5F71\u54CD\u3002";let i=e>=4&&e<=7;return n>=102&&n<=145&&t>=20&&t<=48&&n>=Math.min(123,102+Math.max(0,t-31)*.78)?i&&n<112?"\u5E72\u65F1\u6216\u534A\u5E72\u65F1\u533A\u3002\u5B63\u98CE\u96E8\u5E26\u7684\u897F\u5317\u8FB9\u7F18\u4F1A\u968F\u5E74\u4EFD\u79FB\u52A8\u3002":(t>=34?"\u4E1C\u4E9A\u6E29\u5E26\u5B63\u98CE\u5F71\u54CD\u533A":t<23.5?"\u4E1C\u4E9A\u70ED\u5E26\u4E0E\u526F\u70ED\u5E26\u5B63\u98CE\u8FC7\u6E21\u533A":"\u4E1C\u4E9A\u4E9A\u70ED\u5E26\u5B63\u98CE\u5F71\u54CD\u533A")+"\u3002\u590F\u5B63\u6696\u6E7F\u6C14\u6D41\u5411\u9646\u5730\u8F93\u9001\u6C34\u6C7D\uFF0C\u51AC\u5B63\u5927\u9646\u6C14\u6D41\u901A\u5E38\u504F\u51B7\u3001\u504F\u5E72\u3002":n>=67&&n<102&&t>5&&t<31.5?(t>=28?"\u5357\u4E9A\u5B63\u98CE\u5317\u7F18":i?"\u5357\u4E9A\u5B63\u98CE\u5F71\u54CD\u8F83\u5F31\u7684\u5E72\u65F1\u533A":"\u5357\u4E9A\u590F\u5B63\u98CE\u5F71\u54CD\u533A")+"\u3002\u897F\u5357\u5B63\u98CE\u5E26\u6765\u590F\u5B63\u964D\u6C34\uFF0C\u5370\u5EA6\u534A\u5C9B\u4E1C\u5357\u6CBF\u5CB8\u79CB\u51AC\u8FD8\u53D7\u4E1C\u5317\u5B63\u98CE\u5F71\u54CD\u3002":n>=94&&n<126&&t>2&&t<24?"\u4E1C\u5357\u4E9A\u5B63\u98CE\u533A\u3002\u590F\u5B63\u591A\u53D7\u897F\u5357\u5B63\u98CE\u5F71\u54CD\uFF0C\u51AC\u534A\u5E74\u4E1C\u5317\u5B63\u98CE\u5728\u8FCE\u98CE\u6D77\u5CB8\u4E5F\u53EF\u5E26\u6765\u5F3A\u964D\u6C34\u3002":n>=112&&n<145&&t<-10&&t>-20?"\u6FB3\u5927\u5229\u4E9A\u5317\u90E8\u590F\u5B63\u98CE\u5F71\u54CD\u533A\u3002\u5357\u534A\u7403\u590F\u5B63\u504F\u6E7F\uFF0C\u51AC\u5B63\u8F83\u5E72\u3002":n>=-18&&n<26&&t>=5&&t<=18?"\u897F\u975E\u5B63\u98CE\u5F71\u54CD\u533A\u3002\u5317\u534A\u7403\u590F\u5B63\uFF0C\u5927\u897F\u6D0B\u6E7F\u6DA6\u6C14\u6D41\u6DF1\u5165\u5185\u9646\uFF0C\u96E8\u5E26\u968F\u5B63\u8282\u5357\u5317\u79FB\u52A8\u3002":n>=-114&&n<-103&&t>=22&&t<35?"\u5317\u7F8E\u5B63\u98CE\u5F71\u54CD\u533A\u3002\u6696\u5B63\u6E7F\u6C14\u8FDB\u5165\u58A8\u897F\u54E5\u897F\u5317\u90E8\u548C\u7F8E\u56FD\u897F\u5357\u90E8\uFF0C\u5348\u540E\u5BF9\u6D41\u964D\u6C34\u589E\u591A\u3002":n>=-69&&n<-45&&t<-6&&t>-22?"\u5357\u7F8E\u5B63\u98CE\u5F71\u54CD\u533A\u3002\u5357\u534A\u7403\u590F\u5B63\uFF0C\u4E9A\u9A6C\u5B59\u6C34\u6C7D\u5411\u5357\u8F93\u9001\uFF0C\u5DF4\u897F\u4E2D\u90E8\u96E8\u5B63\u589E\u5F3A\u3002":e===2?"\u70ED\u5E26\u5B63\u98CE\u578B\u3002\u964D\u6C34\u6709\u96C6\u4E2D\u7684\u96E8\u5B63\u548C\u8F83\u77ED\u7684\u65F1\u5B63\u3002":e===1?"\u7EC8\u5E74\u6E29\u6696\u6E7F\u6DA6\uFF0C\u6700\u5E72\u6708\u4ECD\u6709\u8F83\u591A\u964D\u6C34\u3002":e===3?"\u70ED\u5E26\u5E72\u6E7F\u5B63\u4EA4\u66FF\uFF0C\u964D\u96E8\u968F\u70ED\u5E26\u96E8\u5E26\u79FB\u52A8\u3002":i?"\u6C34\u5206\u77ED\u7F3A\u662F\u4E3B\u8981\u6C14\u5019\u7279\u5F81\uFF0C\u964D\u6C34\u91CF\u4F4E\u6216\u84B8\u53D1\u9700\u6C42\u5927\u3002":e>=8&&e<=10?"\u5178\u578B\u590F\u5E72\u51AC\u96E8\uFF0C\u590F\u5B63\u591A\u53D7\u526F\u70ED\u5E26\u9AD8\u538B\u63A7\u5236\u3002":"\u6B64\u5904\u672A\u5355\u5217\u533A\u57DF\u5B63\u98CE\u7C7B\u578B\u3002\u6C14\u5019\u5206\u7C7B\u4F9D\u636E\u6C14\u6E29\u4E0E\u964D\u6C34\u3002"}function uf(n,t,e){let i=b("geoPanel"),r=b("geoSwitches"),s=b("geoData"),o,a,l=[],c=null,p="",u=0,h={},m={zonesOn:{value:!1},climateOn:{value:!1},climateTex:{value:null},climateKey:{value:ec.map(E=>new et(...E.match(/../g).map(I=>parseInt(I,16)/255)))}};Object.assign(n.u,m),Object.assign(n.closeup.u,m);function g(){if(o)return;let E=b("climateGrid");if(o=Ar(Uint8Array.from(atob(E.textContent),L=>L.charCodeAt(0))),E.remove(),o.length!==3600*1800)throw Error("\u6C14\u5019\u7F51\u683C\u5C3A\u5BF8\u5F02\u5E38");let I=new Wn(o,3600,1800,co,De);I.flipY=!1,I.wrapS=mn,I.needsUpdate=!0,m.climateTex.value=I}function x(){if(a)return;let E=b("geoDataset");a=JSON.parse(E.textContent),E.remove();for(let I of n.countriesByCode.values()){let L=I.main,N=a[I.code];!L||!N||l.push({p:L,entry:N,code:I.code})}l.sort((I,L)=>I.p.rank-L.p.rank)}let f=af(n,t,h,{refresh:()=>{p="",_(!0),e.dirty()},visit:(E,I)=>{e.go(E,I),M(E.lon,E.lat,E.code,E.id)},country:E=>{e.go(E,E.rank<=2?3:6),M(E.lon,E.lat,E.polity?.code||b("geoCountry").value)}});function d(){f.controls(),m.zonesOn.value=!!h.zones,m.climateOn.value=!!h.climate,h.climate&&g(),(h.crops||h.religion||h.culture)&&x(),t.geography=Object.values(h).some(Boolean),b("geography").setAttribute("aria-pressed",t.geography),b("geoReset").disabled=!t.geography;for(let E of r.children)E.setAttribute("aria-pressed",!!h[E.dataset.key]);p="",e.dirty(),_(!0)}for(let[E,I,L]of uv){let N=Wt("button",I);N.id="geo-"+E,N.dataset.key=E,N.style.setProperty("--key",L),N.onclick=()=>{h[E]=!h[E],d();let W=s.querySelector('[data-topic="'+E+'"]');if(W){let B=b("geoBody");B.scrollTop+=W.getBoundingClientRect().top-B.getBoundingClientRect().top}},N.setAttribute("aria-pressed","false"),r.append(N)}function S(E){e.closePanels(),i.hidden=!E,b("geography").setAttribute("aria-expanded",E),E&&_(!0),e.dirty()}function y(){c=null,p=""}function M(E,I,L,N){c=[E,I,L,N],S(!0)}function C(){for(let E of Object.keys(h))h[E]=!1;y(),d(),S(!1)}b("geoClose").onclick=()=>S(!1),b("geography").onclick=()=>S(i.hidden),b("geoLink").onclick=()=>S(!0),b("geoReset").onclick=()=>{y();for(let E of Object.keys(h))h[E]=!1;d()};function A(E,I,L){let N=Wt("section"),W=Wt("div",null,"geo-head");return N.dataset.topic=E,W.append(Wt("b",I)),L!==!1&&W.append(zi(Array.isArray(L)?L:rc[L||E])),N.append(W),s.append(N),N}function T(E,I,L,N,W){let B=Wt("div",null,"geo-row"),X=Wt("i");X.style.background=W,X.style.width=Math.max(.25,N*100)+"%",B.append(Wt("span",I),X,Wt("span",L)),E.append(B)}function v(E){let{crop:I,faith:L,art:N,langs:W,sites:B}=E.info,X=(V,Y)=>V.append(Wt("p","\u5C1A\u672A\u6536\u5F55\u8FD9\u4E2A\u5730\u533A\u7684"+Y+"\u3002","geoMissing"));function H(V,Y,tt){if(!Y?.length)return;let ot=Y[0][1];for(let[ft,J]of Y){let j=J>=1e4?+(J/1e4).toFixed(1)+" \u4E07\u516C\u9877":J.toLocaleString("zh-CN")+" \u516C\u9877";T(V,ft,j,J/ot,tt)}}if(h.crops){let V=A("crops","\u7ECF\u6D4E\u4F5C\u7269"+(I?" \xB7 "+I.year:""),I?["MapSPAM",I.url]:!1);I?(V.append(Wt("div","\u6536\u83B7\u9762\u79EF\u4F30\u7B97","geoSub")),I.items?.length?H(V,I.items,"#cbe78e"):X(V,"\u7ECF\u6D4E\u4F5C\u7269\u9762\u79EF"),I.staples?.length&&(V.append(Wt("div","\u4E3B\u8981\u7CAE\u98DF\u4F5C\u7269","geoSub")),H(V,I.staples,"#f5cd84")),V.append(Wt("small",I.note))):X(V,"\u4F5C\u7269\u9762\u79EF")}if(h.religion){let V=A("religion",L?"\u5B97\u6559\u6784\u6210 \xB7 "+L.year:"\u5B97\u6559\u4E0E\u5730\u65B9\u4F20\u7EDF",L?["\u7EDF\u8BA1\u6765\u6E90",L.url]:!1);if(L){for(let[Y,tt]of L.shares){if(tt<=0)continue;let ot=nc.indexOf(Y.replace("\u57FA\u7763\u5B97\u6559","\u57FA\u7763\u6559"));T(V,Y,(tt<.01?"\u4F4E\u4E8E 0.01":+tt.toFixed(2))+"%",tt/100,ot>=0?ic[ot]:Y==="\u9521\u514B\u6559"?"#f1bcfa":"#c9bbef")}V.append(Wt("small",L.source+" \xB7 "+(L.note||"\u5404\u9879\u6BD4\u91CD\u7ECF\u53D6\u6574\u540E\u5408\u8BA1\u53EF\u80FD\u7565\u6709\u504F\u5DEE\u3002")))}else X(V,"\u5B97\u6559\u4EBA\u53E3\u6BD4\u4F8B");if(B?.length){V.append(Wt("div","\u5730\u65B9\u5B97\u6559\u9057\u4EA7\u4E3E\u4F8B","geoSub"));let Y=Wt("div",null,"geo-examples");for(let tt of B)Y.append(zi(tt));V.append(Y,Wt("small","\u9057\u4EA7\u5B9E\u4F8B\u4EC5\u8BF4\u660E\u5F53\u5730\u5386\u53F2\u6587\u5316\uFF0C\u65E0\u6CD5\u636E\u6B64\u63A8\u65AD\u5C45\u6C11\u4FE1\u4EF0\u3002"))}}if(h.culture){let V=A("culture","\u8BED\u8A00\u4E0E\u6587\u5316",N?.url?["\u8D44\u6599\u6765\u6E90",N.url]:!1);if(N?.note&&V.append(Wt("p",N.note)),N?.examples?.length){let Y=Wt("div",null,"geo-examples");for(let tt of N.examples)Y.append(zi(tt));V.append(Y)}if(W?.length){V.append(Wt("div","\u5F53\u5730\u8BED\u8A00\u8BB0\u5F55","geoSub"));let Y=Wt("div",null,"geo-examples");for(let[tt,ot]of W)Y.append(zi([tt,"https://glottolog.org/resource/languoid/id/"+ot]));V.append(Y,Wt("small","Glottolog \u8BED\u8A00\u4EE3\u8868\u70B9\uFF0C\u6309\u5730\u533A\u9009\u4F8B\uFF0C\u672A\u6309\u4F7F\u7528\u4EBA\u6570\u6392\u5E8F\u3002"))}N?.examples?.length||N?.note||W?.length||X(V,"\u8BED\u8A00\u6216\u6587\u5316\u5B9E\u4F8B")}}function _(E=!1){if(i.hidden)return;let I=performance.now();if(!E&&I-u<150&&(t.travel||n.stream.playing)&&p)return;u=I;let L=c||n.stream?.position||[t.lon,t.lat],N=Jt(L[0]),W=L[1],B=L[2]?n.countriesByCode.get(L[2]):n.countryAt(N,W),X=Math.abs(W).toFixed(2)+"\xB0"+(W>=0?"N":"S")+"  "+Math.abs(N).toFixed(2)+"\xB0"+(N>=0?"E":"W"),H=B?.code||"",V=a?.[H],Y=h.climate?o[At(Math.floor((90-W)*10),0,1799)*3600+At(Math.floor((180+N)*10),0,3599)]:0,tt=f.locate(H,N,W,L[3]),ot=tt?B.name+" \xB7 "+tt.name:B?.name||(n.ocean(N,W)?"\u6D77\u57DF":"\u5730\u56FE\u53D6\u70B9"),ft=b("geoFocus");if(!ft.firstChild){let j=Wt("button","\u8DDF\u968F\u89C6\u91CE");j.onclick=()=>{y(),_(!0),e.dirty()},ft.append(Wt("strong"),Wt("small"),j)}ft.children[0].textContent=ot,ft.children[1].textContent=X,ft.children[2].hidden=!c;let J=[H,tt?.id,f.wantsLocal(),Y,cf(W),Math.floor(N),Math.floor(W),!!c].join("|");if(!(p===J&&!E)){if(p=J,s.replaceChildren(),b("geoHint").textContent=t.geography?f.enabled()?f.wantsLocal()?"\u70B9\u51FB\u5730\u56FE\u9009\u533A\u3002\u7F3A\u5C11\u5F53\u5730\u8D44\u6599\u65F6\uFF0C\u53EF\u5207\u5230\u5168\u56FD\u6982\u89C8\u3002":f.scope==="auto"?"\u653E\u5927\u540E\u81EA\u52A8\u5207\u81F3\u7701\u5DDE\u3002\u4E5F\u53EF\u76F4\u63A5\u9009\u62E9\u5730\u533A\u3002":"\u5F53\u524D\u663E\u793A\u5168\u56FD\u8D44\u6599\u3002\u9009\u62E9\u7701\u3001\u5DDE\u6216\u90A6\u53EF\u67E5\u770B\u5F53\u5730\u60C5\u51B5\u3002":"\u70B9\u51FB\u5730\u56FE\u56FA\u5B9A\u53D6\u70B9\uFF0C\u62D6\u52A8\u6062\u590D\u8DDF\u968F\u3002":"\u70B9\u4E0A\u65B9\u6309\u94AE\u5F00\u542F\u56FE\u5C42\uFF0C\u53EF\u4EE5\u591A\u9009\u3002",h.zones){let j=A("zones","\u5730\u7403\u4E94\u5E26 \xB7 "+cf(W));j.append(Wt("p","\u56DE\u5F52\u7EBF\u7EA6\u5728\u5357\u5317\u7EAC 23.44\xB0\uFF0C\u6781\u5708\u7EA6\u5728 66.56\xB0\u3002\u4E94\u5E26\u6309\u7EAC\u5EA6\u5212\u5206\uFF0C\u5B9E\u9645\u6C14\u5019\u8FD8\u53D7\u5730\u5F62\u3001\u6D77\u9646\u5F71\u54CD\u3002"));let O=Wt("div",null,"geo-legend");for(let[G,z]of[["\u70ED\u5E26","#ffce84"],["\u6E29\u5E26","#75e1ad"],["\u5BD2\u5E26","#9ad5ff"]]){let K=Wt("span",G);K.style.color=z,O.append(K)}j.append(O)}if(h.climate){let j=A("climate","\u6C14\u5019\u4E0E\u5B63\u98CE"),O=Wt("strong",Y?fv[Y]+" \xB7 "+lf[Y]+"\u6C14\u5019":lf[0]);O.style.borderLeft="8px solid #"+(ec[Y]||"9ce7ed"),O.style.paddingLeft="7px",j.append(O,Wt("p",dv(N,W,Y)));let G=Wt("div",null,"geo-legend");for(let[z,K]of[["\u70ED\u5E26",2],["\u5E72\u65F1",4],["\u6E29\u548C",12],["\u5BD2\u51B7",21],["\u6781\u5730",29]]){let ct=Wt("span",z);ct.style.color="#"+ec[K],G.append(ct)}j.append(G,Wt("small","\u67EF\u672C\u6C14\u5019 \xB7 1991\u20132020 \u5E74\u5747\u6001 \xB7 0.1\xB0 \u7F51\u683C\u3002\u5B63\u98CE\u8BF4\u660E\u6309\u5927\u533A\u6982\u8FF0\u3002 "),zi(rc.monsoon))}if(f.wantsLocal()){tt?v(tt):s.append(Wt("p",H?"\u8BE5\u4F4D\u7F6E\u6CA1\u6709\u5339\u914D\u7684\u884C\u653F\u533A\u3002\u53EF\u4ECE\u4E0A\u65B9\u5217\u8868\u9009\u62E9\u6216\u67E5\u770B\u5168\u56FD\u6982\u89C8\u3002":"\u8BF7\u5728\u9646\u5730\u70B9\u9009\uFF0C\u6216\u4ECE\u4E0A\u65B9\u5217\u8868\u9009\u62E9\u56FD\u5BB6\u548C\u5730\u533A\u3002","geoMissing"));return}if(h.crops){let j=A("crops","\u4E3B\u8981\u7ECF\u6D4E\u4F5C\u7269");if(V?.crops?.length){let O=V.crops[0][1];for(let[G,z]of V.crops)T(j,G,z>=1e4?+(z/1e4).toFixed(1)+" \u4E07\u516C\u9877":z.toLocaleString()+" \u516C\u9877",z/O,"#c7de85");j.append(Wt("small","2024 \u5E74\u6536\u83B7\u9762\u79EF \xB7 \u4ECE 31 \u7C7B\u4F5C\u7269\u4E2D\u53D6\u524D\u516D\u9879\uFF0C\u6309\u5730\u533A\u6C47\u603B\uFF0C\u4E0D\u4EE3\u8868\u6240\u5728\u7530\u5757\u3002"))}else j.append(Wt("p","\u8FD9\u91CC\u6CA1\u6709\u5BF9\u5E94\u7684\u6536\u83B7\u9762\u79EF\u8BB0\u5F55\u3002"))}if(h.religion){let j=A("religion","\u5B97\u6559\u6784\u6210 \xB7 2020");if(V?.religion){let O=V.religion.map((G,z)=>[z,G]).sort((G,z)=>z[1]-G[1]);for(let[G,z]of O)z>0&&T(j,nc[G],hf(z),z/100,ic[G]);j.append(Wt("small",(H==="CHN"?"\u672C\u9879\u7EDF\u8BA1\u8303\u56F4\u4E3A\u4E2D\u56FD\u5927\u9646\u3002":"")+"\u4EBA\u53E3\u5360\u6BD4\u4F30\u8BA1\uFF0C\u53CD\u6620\u5B97\u6559\u5F52\u5C5E\u3002\u65E0\u5B97\u6559\u5F52\u5C5E\u8005\u4E5F\u53EF\u80FD\u53C2\u4E0E\u4F20\u7EDF\u4FE1\u4EF0\u6D3B\u52A8\u3002"))}else j.append(Wt("p","\u8FD9\u91CC\u672A\u6536\u5F55\u5B97\u6559\u6784\u6210\u7EDF\u8BA1\u3002"))}if(h.culture){let j=A("culture","\u8BED\u8A00\u4E0E\u6587\u5316",V?.themes?"culture":"language");if(j.append(Wt("p",V?.languages?.length?"\u8BED\u8A00\u4E3E\u4F8B \xB7 "+V.languages.slice(0,6).join("\u3001"):"\u672A\u6536\u5F55\u5F53\u5730\u8BED\u8A00\u8D44\u6599\u3002")),V?.themes?.length&&j.append(Wt("p","\u4F20\u7EDF\u7C7B\u578B \xB7 "+V.themes.join("\u3001"))),V?.examples?.length){let O=Wt("div",null,"geo-examples");for(let G of V.examples)O.append(zi(G));j.append(O)}j.append(Wt("small","\u9009\u53D6\u90E8\u5206\u6587\u5316\u4F20\u7EDF\u548C\u975E\u9057\u9879\u76EE\uFF0C\u5730\u533A\u5185\u90E8\u5B58\u5728\u591A\u79CD\u8BED\u8A00\u548C\u793E\u7FA4\u3002 "),zi(rc.language))}}}function w(E,I){let{w:L,h:N}=n;if(E.save(),E.lineJoin="round",E.textAlign="center",E.textBaseline="middle",c){let[W,B]=c,X=n.project({lon:W,lat:B,n:fe(W,B),h:n.baseHeight(W,B)});X&&X[2]>.22&&(E.beginPath(),E.arc(X[0],X[1],7,0,6.29),E.lineWidth=4,E.strokeStyle="#082636",E.stroke(),E.lineWidth=2,E.strokeStyle="#fff3b6",E.stroke(),I.push([X[0]-11,X[1]-11,X[0]+11,X[1]+11]))}if(f.wantsLocal()&&!t.sailing&&!t.learning&&!t.industry){if(i.hidden){let W=c||n.stream?.position||[t.lon,t.lat];f.locate(W[2]||n.countryAt(W[0],W[1])?.code,W[0],W[1],W[3])}f.render(E,I),E.restore();return}if(!(h.crops||h.religion||h.culture)||t.riverTour||t.industry||t.sailing||t.learning){E.restore();return}for(let{p:W,entry:B,code:X}of l){if(W.rank>1&&n.ppd<6||W.rank>2&&n.ppd<14||W.rank>4&&n.ppd<30)continue;let H=n.project(W);if(!H||H[2]<.5)continue;let[V,Y]=H,tt=[];if(h.crops&&B.crops?.length&&tt.push([B.crops[0][0],"#dbef96"]),h.religion&&B.religion){let j=Math.max(...B.religion),O=B.religion.indexOf(j);tt.push([nc[O]+" "+hf(j),ic[O]])}if(h.culture&&B.languages?.length&&tt.push([B.themes?.[0]||B.languages[0],"#a5dfff"]),!tt.length||V<0||V>L||Y<0||Y>N)continue;tt.unshift([W.name,"#f1faff"]),E.font='500 12px "Microsoft YaHei UI",sans-serif';let ot=Math.max(...tt.map(([j])=>E.measureText(j).width))/2+8,ft=tt.length*8.5+4,J=[V-ot,Y-ft,V+ot,Y+ft];V-ot<1||Y-ft<1||V+ot>L||Y+ft>N||I.some(([j,O,G,z])=>V-ot<G+5&&V+ot>j-5&&Y-ft<z+4&&Y+ft>O-4)||(E.beginPath(),E.roundRect(V-ot,Y-ft,2*ot,2*ft,8),E.fillStyle="#071e30e8",E.fill(),E.strokeStyle="#9ce7ff70",E.lineWidth=1,E.stroke(),tt.forEach(([j,O],G)=>{E.fillStyle=O,E.fillText(j,V,Y-ft+13+17*G)}),I.push(J),n.hits.push([...J,{geoMark:!0,code:X,name:W.name,lon:W.lon,lat:W.lat}]))}E.restore()}return{open:S,refresh:_,release:y,pick:M,clear:C,draw:w,flags:h,visit:f.visit,suggest:f.suggest,local:f.wantsLocal,sub:f}}var cs,pv=["#67eff0","#96afff","#ddb0fa","#93edbd","#ffc482","#ff91a9","#f3e68e","#9ecfff"],mv=[0,1,0,1,2,5,6,5,0,1,2,2,4,3,4,1,7,7,5,5,4,4,4,3,7,6,6,6,2,7,7,5,3,5,2,7,3,7],ff={\u4EBA\u5DE5\u667A\u80FD:"AI \u5927\u6A21\u578B \u6A21\u578B",\u7535\u5546:"\u7535\u5B50\u5546\u52A1 \u7F51\u8D2D \u96F6\u552E\u5E73\u53F0",\u534A\u5BFC\u4F53:"\u82AF\u7247 IC \u6676\u5706 \u5149\u523B\u673A \u96C6\u6210\u7535\u8DEF",\u4E92\u8054\u7F51:"\u5E73\u53F0 \u793E\u4EA4 \u641C\u7D22\u5F15\u64CE",\u7535\u5B50\u786C\u4EF6:"\u7535\u8111 \u624B\u673A \u7535\u5B50\u8BBE\u5907",\u51FA\u884C\u5916\u5356:"\u7F51\u7EA6\u8F66 \u53EB\u8F66 \u5916\u5356",\u6C7D\u8F66:"\u8F66\u4F01 \u8F66\u5382",\u673A\u68B0\u81EA\u52A8\u5316:"\u673A\u68B0 \u673A\u5668\u4EBA \u5DE5\u4E1A\u81EA\u52A8\u5316",\u9020\u8239\u822A\u8FD0:"\u8239\u8236 \u6D77\u8FD0 \u9020\u8239",\u65B0\u80FD\u6E90:"\u9502\u7535\u6C60 \u52A8\u529B\u7535\u6C60 \u5149\u4F0F \u98CE\u7535",\u533B\u7597\u5668\u68B0:"\u533B\u7597 \u5065\u5EB7",\u533B\u836F\u751F\u7269:"\u5236\u836F \u533B\u836F \u751F\u7269",\u652F\u4ED8\u91D1\u878D\u79D1\u6280:"\u6570\u5B57\u91D1\u878D \u79FB\u52A8\u652F\u4ED8 \u7535\u5B50\u94B1\u5305",\u8F6F\u4EF6\u4E91\u670D\u52A1:"\u8F6F\u4EF6 \u4E91\u8BA1\u7B97",\u822A\u7A7A\u822A\u5929:"\u98DE\u673A \u822A\u5929 \u519B\u5DE5",\u7F51\u7EDC\u5B89\u5168:"\u5B89\u5168\u8F6F\u4EF6",\u670D\u9970\u5962\u4F88\u54C1:"\u8FD0\u52A8\u54C1\u724C \u670D\u88C5 \u5962\u4F88\u54C1"},Jn=n=>n.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f\s\-·•.,，&()\/]/g,""),df={\u4E1C\u5357\u4E9A:"\u8D8A\u5357 \u6CF0\u56FD \u5370\u5EA6\u5C3C\u897F\u4E9A \u5370\u5C3C \u9A6C\u6765\u897F\u4E9A \u83F2\u5F8B\u5BBE \u65B0\u52A0\u5761",\u62C9\u4E01\u7F8E\u6D32:"\u62C9\u7F8E \u54E5\u4F26\u6BD4\u4E9A \u58A8\u897F\u54E5 \u5DF4\u897F \u963F\u6839\u5EF7",\u4E2D\u4E1C:"\u963F\u8054\u914B \u6C99\u7279 \u79D1\u5A01\u7279"},gv="https://github.com/BertGonzalezOlmos/forbes-2026-business-analysis-sql",ls=n=>[...new Set(n)],ce=(n,t="",e="")=>{let i=document.createElement(n);return i.className=t,i.textContent=e,i};function Bi(n,t,e=""){let i=ce("button",e,n);return i.onclick=t,i}function Cr(n,t){let e=ce("a","",n+" \u2197");return e.target="_blank",e.rel="noopener noreferrer",e.href=t,e}function pf(n,t,e){n.append(new Option(t,""));for(let i of e)n.append(new Option(i,i))}function Rr(n){return n.country+" \xB7 "+n.city}var xv=(n,t)=>!t||n.country===t||t==="\u4E2D\u56FD"&&n.country.startsWith("\u4E2D\u56FD\xB7");function yv(n,t){return n<780&&t>510?[0,-Math.round(Math.min(t*.154,128))]:n<560?[0,0]:[Math.round(Math.min(147,n*.159)),0]}function mf(n,t,e){let i=b("companyData"),r=JSON.parse(i.textContent);i.remove(),cs=Object.fromEntries(r.sectors.map((F,k)=>[F,pv[mv[k]??0]]));let s=b("biz"),o=b("bizList"),a=b("bizQuery"),l=b("bizSector"),c=b("bizCountry"),p=b("bizDetail"),u=null,h=null,m="all",g=[],x=!1,f=0,d=[],S=0,y=r.items.map((F,k)=>{let kt=Jn(F.name),xt=Jn(F.en),_t=["Grab","Sea Limited","Lazada"].includes(F.en)?df.\u4E1C\u5357\u4E9A:F.en==="MercadoLibre"?df.\u62C9\u4E01\u7F8E\u6D32:"",gt=Jn([F.country,F.city,F.market||"",_t,F.metric?.[0]||"",F.detail||"",F.tags.join(" "),F.tags.map(Ct=>ff[Ct]||"").join(" "),F.qid||""].join(" ")),Gt=Jn([F.country,F.city,F.market||"",_t,F.metric?.[0]?.split("\xB7")[0]||""].join(" "));return{...F,biz:"firm",id:k,type:"city",caption:F.city,chart:!0,label:kt,enKey:xt,haystack:gt,reach:Gt,n:fe(F.lon,F.lat),h:n.baseHeight(F.lon,F.lat),color:cs[F.tags[0]],order:F.metric?0:F.detail?1:2}}),M=ls(y.map(F=>F.country)).sort((F,k)=>F.localeCompare(k,"zh-CN")),C=new Set(M.concat(y.map(F=>F.city)).map(Jn)),A=["Grab","Safaricom","Sea Limited","Yandex","Naver","iFood","PhonePe","MTN Ghana","Reliance Jio","Econet Wireless Zimbabwe","Seznam.cz","Baidu"];pf(c,"\u5168\u90E8\u603B\u90E8\u5730\u533A",ls(["\u4E2D\u56FD","\u7F8E\u56FD","\u65E5\u672C","\u97E9\u56FD","\u5FB7\u56FD","\u6CD5\u56FD","\u82F1\u56FD",...M])),pf(l,"\u5168\u90E8\u884C\u4E1A",r.sectors);let T=()=>!t.industry||x||document.body.classList.contains("noUI")?[0,0]:yv(n.w,n.h),v=()=>Math.min(n.mapWidth,Math.max(220,n.w-2*T()[0]-(n.w<780?20:132)),Math.max(260,2*(n.h-2*Math.abs(T()[1])-148))),_=(F,k)=>k?k==="\u5370\u5EA6"&&F.country==="\u5370\u5EA6\u5C3C\u897F\u4E9A"?!1:F.label.includes(k)||F.enKey.includes(k)||(C.has(k)?F.reach.includes(k):F.haystack.includes(k)):!0,w=(F,k)=>F.label===k||F.enKey===k;function E(F){let k=Jn(F);if(!k)return[];let kt=r.sectors.find(_t=>_t===F||ff[_t]?.toLowerCase().split(" ").includes(F)),xt=y.filter(_t=>_t.label.includes(k)||_t.enKey.includes(k)||k.length>=2&&_t.detail&&Jn(_t.detail).includes(k)).sort((_t,gt)=>I(_t,k)-I(gt,k)).slice(0,4).map(_t=>({..._t,exact:w(_t,k)}));return(kt||["\u4EA7\u4E1A","\u4EA7\u4E1A\u5730\u56FE","\u884C\u4E1A","\u516C\u53F8","\u603B\u90E8","\u533A\u57DF\u79D1\u6280","\u4F01\u4E1A","\u5168\u7403\u4EA7\u4E1A","\u5E02\u573A\u4EFD\u989D"].includes(F))&&xt.unshift({name:kt||"\u5168\u7403\u4EA7\u4E1A\u5730\u56FE",sector:kt,scope:F==="\u533A\u57DF\u79D1\u6280"?"local":F==="\u5E02\u573A\u4EFD\u989D"?"share":"all",biz:"index",type:"city",caption:"\u4EA7\u4E1A\u4E13\u9898",exact:!0}),xt}function I(F,k){return k&&w(F,k)?-8:k&&(F.label.startsWith(k)||F.enKey.startsWith(k))?-6:k&&(F.label.includes(k)||F.enKey.includes(k))?-5:!k&&m!=="all"&&A.includes(F.en)?-3+A.indexOf(F.en)/A.length:m==="all"&&!k&&!l.value&&!c.value?F.detail?0:1:F.order}function L(F){x=F,s.classList.toggle("fold",F),b("bizFold").textContent=F?"+":"\u2212",b("bizFold").setAttribute("aria-expanded",!F),e.dirty()}function N(F){t.industry=F,s.hidden=!F,document.body.classList.toggle("industry",F),b("industry").setAttribute("aria-pressed",F),b("industryLayer").checked=F,e.dirty()}function W(){let{lon:F,lat:k,zoom:kt,bearing:xt,tilt:_t,flat:gt}=t,Gt=p.scrollTop,Ct=o.scrollTop;return N(!1),()=>{e.closePanels(),t.flat!==gt&&e.changeMap(gt),e.halt(!0),N(!0),p.scrollTop=Gt,o.scrollTop=Ct,u?G(u):e.fly({lon:F,lat:k,zoom:kt,bearing:xt,tilt:_t},740)}}function B(){t.industry&&(N(!1),u=null,h=null)}function X(F=!1){e.end(),e.closePanels(),F!==t.flat&&e.changeMap(F),e.halt(!0),t.section=!1,t.seaControl&&b("seaControl").click(),N(!0),L(!1),Y(),(a.value||c.value||l.value||m!=="all")&&j(g,!0)}function H(){a.value=l.value=c.value="",m="all",Y()}function V(){let F=a.value.split(/[\s，,]+/).map(Jn).filter(Boolean);return y.filter(k=>(m==="all"||(m==="local"?!!k.market:k.metric?.[1]?.includes("%")))&&xv(k,c.value)&&(!l.value||k.tags.includes(l.value))&&F.every(kt=>_(k,kt))).sort((k,kt)=>I(k,F[0])-I(kt,F[0]))}function Y(){u=h=null,g=V();for(let F of s.querySelectorAll("[data-scope]"))F.setAttribute("aria-pressed",m===F.dataset.scope);for(let F of b("bizQuick").children)F.setAttribute("aria-pressed",l.value===F.dataset.t);b("bizTotal").textContent=g.length.toLocaleString("en-US")+" \u5BB6",l.style.borderColor=cs[l.value]||"",b("bizLabel").textContent=ls(g.map(F=>F.country)).length+" \u4E2A\u5730\u533A  \xB7  "+ls(g.map(Rr)).length+" \u5EA7\u57CE\u5E02",b("bizFit").disabled=!g.length,tt()}function tt(F=!1){u=null,p.hidden=!0,b("bizBrowser").hidden=!1,b("bizGroup").hidden=!h,h&&(b("bizGroup").firstChild.textContent=(ls(h.map(Rr)).length===1?h[0].city:"\u9009\u4E2D\u533A\u57DF")+" \xB7 "+h.length+" \u5BB6"),d=h||g,F?o.scrollTop=S:(o.replaceChildren(),f=0,ft(),d.length||o.append(ce("p","biz-empty","\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u4F01\u4E1A\u3002\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u91CD\u7F6E\u7B5B\u9009\u3002")),o.scrollTop=0),b("bizHelp").textContent="\u70B9\u6570\u5B57\u653E\u5927 \xB7 \u67E5\u770B\u4F01\u4E1A",e.dirty()}function ot(F){let k=Bi("",()=>O(F),"biz-row");k.dataset.i=F.id,k.style.setProperty("--bc",F.color);let kt=F.metric?.[1]?.includes("%"),xt=ce("span");xt.append(ce("strong","",F.name),ce("small","",Rr(F))),kt?xt.append(ce("small","biz-unit",F.metric[0])):m==="local"&&xt.append(ce("small","biz-unit",F.market));let _t=ce("span","biz-tag",kt?F.metric[1]:F.tags[0]);return k.title=F.name+" \xB7 "+F.en+" \xB7 "+(F.metric?.[0]||F.tags.join(" / ")),k.append(ce("i"),xt,_t),k}function ft(){let F=Math.min(d.length,f+40),k=document.createDocumentFragment();for(;f<F;f++)k.append(ot(d[f]));o.append(k)}o.onscroll=()=>{o.scrollHeight-o.scrollTop-o.clientHeight<230&&ft()};function J(F,k,kt,xt=900){e.halt(!0),e.fly({lon:F,lat:k,zoom:kt,tilt:0,bearing:0},xt)}function j(F=g,k=!1){if(!F.length)return;if(F.length===1){k?J(F[0].lon,F[0].lat,24):O(F[0]);return}let kt=F.map(pt=>pt.lon),xt=F.map(pt=>pt.lat),_t=Math.min(...kt),gt=Math.max(...kt),Gt=Math.min(...xt),Ct=Math.max(...xt),D=(_t+gt)/2,R=(Ct+Gt)/2;if(gt-_t>180&&!t.flat){let pt=kt.map(St=>St<0?360+St:St);Math.max(...pt)-Math.min(...pt)<gt-_t&&(_t=Math.min(...pt),gt=Math.max(...pt),D=Jt((_t+gt)*.5))}if(gt-_t>135||Ct-Gt>95){!t.flat&&!k&&e.changeMap(!0),J(t.flat?0:108,t.flat?0:22,1);return}let[Q,at]=T(),ht=Math.max(160,n.w-Q*2-140),lt=Math.max(170,n.h+at*2-210),It=Math.min(ht/Math.max(.08,(gt-_t)*(t.flat?1:Math.cos(R*Math.PI/180))),lt/Math.max(.08,Ct-Gt));J(D,R,At(t.flat?It*300/v():It*n.d0*46/n.focal,1,220))}function O(F){if(!p.hidden&&u?.id===F.id){J(F.lon,F.lat,t.flat?275:Math.max(240,t.zoom),580);return}t.industry||X(t.flat),L(!1),u||(S=o.scrollTop),u=y[F.id],F=u,p.hidden=!1,b("bizBrowser").hidden=!0,p.replaceChildren(),p.style.setProperty("--bc",F.color);let k=ce("div","biz-line"),kt=d.length?d:[F],xt=kt.indexOf(F);k.append(Bi("\u2039 \u4F01\u4E1A\u5217\u8868",()=>tt(!0),"biz-return"),ce("small","",xt+1+" / "+kt.length));for(let at of[-1,1]){let ht=Bi(at<0?"\u2190":"\u2192",()=>O(kt[(xt+at+kt.length)%kt.length]),"biz-arrow");ht.title=at<0?"\u4E0A\u4E00\u5BB6":"\u4E0B\u4E00\u5BB6",ht.disabled=kt.length<2,k.append(ht)}p.append(k,ce("h2","",F.name)),F.name!==F.en&&p.append(ce("div","biz-en",F.en));let _t=ce("div","biz-pills");for(let at of F.tags)_t.append(Bi(at,()=>{H(),l.value=at,Y(),j()},"biz-mini"));p.append(_t),F.detail&&p.append(ce("p","",F.detail));let gt=ce("div","biz-loc"),Gt=F.resolution.endsWith("\u57CE\u5E02"),Ct=Gt?2:4,D=(at,ht,lt)=>Math.abs(at).toFixed(Ct)+"\xB0"+(at>=0?ht:lt);if(gt.append(ce("strong","",Rr(F)),ce("small","",F.resolution+"  \xB7  "+D(F.lat,"N","S")+"  "+D(F.lon,"E","W"))),gt.append(ce("small","",Gt?"\u57CE\u5E02\u4EE3\u8868\u70B9\uFF0C\u672A\u5B9A\u4F4D\u5230\u5177\u4F53\u529E\u516C\u697C":"\u8FD1\u4F3C\u4F4D\u7F6E\uFF0C\u53EF\u80FD\u4E0E\u5F53\u524D\u529E\u516C\u697C\u6709\u504F\u5DEE")),p.append(gt),F.market&&p.append(ce("div","biz-market","\u670D\u52A1\u5E02\u573A  \xB7  "+F.market)),F.metric){let[at,ht,lt,It]=F.metric,pt=ce("div","biz-metric");if(pt.append(ce("b","",ht),ce("div","",at)),ht.includes("%")){let St=ce("div","biz-meter");St.style.setProperty("--val",ht.replace("\u7EA6 ","")),pt.append(St)}pt.append(Cr(lt,It)),p.append(pt)}let R=ce("div","biz-actions");R.append(Bi("\u518D\u653E\u5927",()=>J(F.lon,F.lat,t.flat?290:Math.min(3800,Math.max(480,t.zoom*3)),540)),Bi("\u770B\u540C\u57CE\u4F01\u4E1A",()=>{H(),h=y.filter(at=>Rr(at)===Rr(F)),tt(),h.length>1&&j(h,!0)})),p.append(R);let Q=ce("div","biz-refs");F.url&&Q.append(Cr("\u5B98\u7F51",F.url)),F.qid&&Q.append(Cr("Wikidata","https://www.wikidata.org/wiki/"+F.qid)),F.rank&&Q.append(Cr("\u540D\u5F55\u6765\u6E90",gv)),!F.url&&!F.qid&&!F.rank&&Q.append(Cr("\u67E5\u4F01\u4E1A\u8D44\u6599","https://www.bing.com/search?q="+encodeURIComponent(F.en+" "+F.city+" headquarters"))),Q.append(Cr("\u5728\u5730\u56FE\u4E2D\u67E5\u627E","https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(F.en+" "+F.city+" headquarters"))),p.append(Q),p.scrollTop=0,b("bizHelp").textContent=F.resolution+" \xB7 \u975E\u5B9E\u65F6",G(F)}function G(F){let k=F.resolution.endsWith("\u57CE\u5E02");J(F.lon,F.lat,t.flat?k?95:220:n.d0*6378/(k?60:12))}function z(F){if(!t.industry){e.changeMap(F);return}F!==t.flat&&e.changeMap(F),u?G(u):j(h||g,!0)}function K(F){if(e.closePanels(),b("query").value="",F.biz==="cluster"){h=F.members,L(!1),tt(),h.every(kt=>kt.lon===h[0].lon&&kt.lat===h[0].lat)||t.zoom>=(t.flat?230:1200)?J(F.lon,F.lat,Math.max(t.zoom,t.flat?106:n.d0*6378/60),560):j(h,!0);return}if(F.biz==="index"){X(t.flat),H(),l.value=F.sector||"",m=F.scope,Y(),j();return}t.industry||X(t.flat),d.some(k=>k.id===F.id)||H(),O(F)}function ct(){u?tt(!0):h?(h=null,tt()):B()}function vt(){t.industry&&(h=null,tt())}b("industry").onclick=()=>{t.industry?B():n.stream?.returnToBiz()||X(t.flat)},b("industryLayer").onchange=()=>{b("industryLayer").checked?X(t.flat):B()},b("openIndustry").onclick=()=>X(t.flat),b("bizNotes").onclick=()=>{b("info").click(),b("manual").scrollTop=0},b("bizFold").onclick=()=>L(!x),b("bizClose").onclick=B,b("bizClear").onclick=()=>{H(),J(t.flat?0:108,t.flat?0:22,1)},b("bizUngroup").onclick=()=>{h=null,tt()},b("bizFit").onclick=()=>{h=null,tt(),j()};for(let F of["\u534A\u5BFC\u4F53","\u4EBA\u5DE5\u667A\u80FD","\u6C7D\u8F66","\u65B0\u80FD\u6E90","\u652F\u4ED8\u91D1\u878D\u79D1\u6280","\u822A\u7A7A\u822A\u5929"]){let k=Bi(F==="\u652F\u4ED8\u91D1\u878D\u79D1\u6280"?"\u652F\u4ED8":F,()=>{l.value=l.value===F?"":F,Y(),j(g,!0)});k.dataset.t=F,k.style.setProperty("--bc",cs[F]),b("bizQuick").append(k)}for(let F of s.querySelectorAll("[data-scope]"))F.onclick=()=>{m=F.dataset.scope,Y(),j(g,!0)};a.oninput=Y,a.onkeydown=F=>{F.isComposing||(F.key==="Enter"&&g.length&&(F.preventDefault(),a.blur(),g.length===1||w(g[0],Jn(a.value))?O(g[0]):j()),F.key==="Escape"&&(a.value="",a.blur(),Y()))},c.onchange=l.onchange=()=>{Y(),j(g,!0)};for(let F of["routes","routeLayer","mountains","tilted","history","openHydro","seaControl","outward"])b(F).addEventListener("click",()=>{t.industry&&B()},!0);return{suggest:E,select:K,start:X,suspend:W,off:B,escape:ct,backToMap:vt,switchView:z,draw:(F,k)=>vv(n,F,k,g,u,l.value,s),offset:T,flatWidth:v,get selected(){return u},get filtered(){return g}}}function vv(n,t,e,i,r,s,o){let{s:a,w:l,h:c}=n,p=l<780,u=n.ppd>110?28:p?32:36,h=o.getBoundingClientRect();h.width&&e.push([h.left-3,h.top-3,h.right+3,h.bottom+3]);let m=(y,M,C,A,T=2)=>y<1||M<1||C>l-1||A>c-1||e.some(v=>y<v[2]+T&&C>v[0]-T&&M<v[3]+T&&A>v[1]-T),g=new Map,x=[],f=y=>{if(n.ppd>45&&a.tilt<45&&(Math.abs(a.lat-y.lat)>2.5*(l+c)/n.ppd||Math.abs(Jt(y.lon-a.lon))*Math.cos(a.lat*Math.PI/180)>2.5*(l+c)/n.ppd))return;let M=n.project(y);if(!M||M[2]<.18)return;let[C,A]=M;if(C<0||C>l||A<0||A>c)return;let T=Math.floor(A/u)*1e4+Math.floor(C/u),v,_=u*u;if(y!==r)for(let w=-1;w<=1;w++)for(let E=-1;E<=1;E++){let I=g.get(T+w*1e4+E);if(!I)continue;let L=(I.x-C)**2+(I.y-A)**2;L<_&&(v=I,_=L)}if(v)v.members.push(y);else{let w={x:C,y:A,p:y,members:[y]};x.push(w),g.set(T,w)}};r&&f(r);for(let y of i)y!==r&&f(y);t.save(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let d=[],S=e.slice();for(let y of x){let{p:M,members:C,x:A,y:T}=y,v=M===r,_=C.length,w=_>1&&!v,E=v?9:w?Math.min(u/2-1,9+Math.log2(_+1)*1.05):5;if(!v&&S.some(W=>A-E<W[2]&&A+E>W[0]&&T-E<W[3]&&T+E>W[1]))continue;let I=s?cs[s]:v||C.every(W=>W.tags[0]===M.tags[0])?M.color:"#a0f6df";t.beginPath(),t.arc(A,T,E+2,0,Math.PI*2),t.fillStyle="#03132296",t.fill(),t.beginPath(),t.arc(A,T,E,0,Math.PI*2),t.fillStyle=w?"#082538":I,t.fill(),t.lineWidth=w?1.7:1.4,t.strokeStyle=w||v?I:"#092130",t.stroke(),w?(t.fillStyle="#f6ffff",t.font="bold "+(_>99?10:11)+'px "Segoe UI",sans-serif',t.fillText(_,A,T+.5)):(t.beginPath(),t.arc(A,T,v?3.7:1.55,0,Math.PI*2),t.fillStyle="#081c2c",t.fill(),v&&(t.strokeStyle="white",t.beginPath(),t.arc(A,T,E+3,0,Math.PI*2),t.stroke()));let L=w?{biz:"cluster",members:C,lon:M.lon,lat:M.lat,name:M.city+"\u7B49 \xB7 "+_+" \u5BB6"}:M,N=Math.max(10,E+2);e.push([A-E-2,T-E-2,A+E+2,T+E+2]),n.hits.push([A-N,T-N,A+N,T+N,L,[A,T]]),(v||n.ppd>15||i.length<=28||x.length<=15||_>=18)&&d.push({hit:L,ink:I,x:A,y:T,r:E,big:w,active:v,p:M,n:_,members:C})}d.sort((y,M)=>Number(M.active)-Number(y.active)||M.n-y.n);for(let y of d){let{x:M,y:C,r:A,active:T,ink:v,p:_,big:w,members:E,hit:I}=y,L=w&&E.every(ft=>ft.city===_.city);if(w&&!L&&n.ppd<42)continue;let N=w?L?_.city:_.city+"\u5468\u8FB9":_.name,W=T?15:p?11.5:12.5;t.font="600 "+W+'px "Segoe UI","Microsoft YaHei UI",sans-serif',t.measureText(N).width>158&&(N=N.slice(0,13)+"\u2026");let B=Math.ceil(t.measureText(N).width/2)+7,X=T?14:11,V=[[M,C-A-X-6],[M,C+A+X+6],[M+B+A+5,C],[M-B-A-5,C]].find(([ft,J])=>!m(ft-B,J-X,ft+B,J+X));if(!V)continue;let[Y,tt]=V;t.beginPath(),t.roundRect(Y-B,tt-X,2*B,2*X,6),t.fillStyle=T?"#071e30":"#071626d9",t.fill(),t.strokeStyle=T?v:"#e0ffff33",t.lineWidth=1,t.stroke(),t.fillStyle=T?v:"#f5fcff",t.fillText(N,Y,tt+.3,2*B-8);let ot=[Y-B,tt-X,Y+B,tt+X];e.push(ot),n.hits.push([...ot,I])}t.restore()}var ds,yf,lc,oe,vf,jn,ps={lon:108,lat:22,zoom:1,tilt:0,bearing:0},U={...ps,riverMotion:!1,riverTour:!1,hydrology:!1,mountainNames:!1,detailOnline:!1,borders:!1,seaDashes:!1,seaControl:!1,controlFilter:"",political:!1,tint:70,partNames:!1,picked:null,landmarks:!1,area:"",kind:"",orbit:!1,section:!1,track:.5,aerial:!1,magnify:1,sunAngle:155,contour:!1,travel:!1,flat:!1,spin:!1,dry:!1,names:!1,grid:!1,cloud:!1,force:0,time:0,flatten:1,geoidGain:1,guide:!1,relief:1,water:0,chosen:null},rt=new Co,Ke=b("labels"),Tn=b("manual"),Ir=(n,t,e)=>n+(t-n)*e,ms=(n,t)=>b(n).setAttribute("aria-pressed",t),No=n=>rt.places.find(t=>t.name===n),Bt=!0,_e=null,je=null,an=0,ln=0,Ne=1,$n=null,ve=null,gf,_f=["trips","options","results","topicsPanel","hydroBrowser"],sn=new Map,wn=null,_v=3.6,Lr=()=>U.sailing||U.learning?.4:1,Dr=()=>U.flat?290:Math.abs(U.lat)>84.9&&!ve?rt.d0*6378.137/498.5:rt.d0*6378.137/2.5;function Mf(n){clearTimeout(gf),b("note").textContent=n,b("note").classList.add("on"),gf=setTimeout(()=>b("note").classList.remove("on"),2e3)}function me(n=!1){b("topics").setAttribute("aria-expanded",!1),Bt=!0,n||(b("shapePanel").hidden=!0,b("shape").setAttribute("aria-expanded",!1));for(let t of _f)b(t).hidden=!0;b("finder").classList.remove("open"),b("query").blur(),b("explore").setAttribute("aria-expanded",!1),b("settings").setAttribute("aria-expanded",!1)}function Uo(n){Bt=!0,Re();let t=b(n).hidden;me(),t&&(b(n).hidden=!1,b(n==="trips"?"explore":n==="topicsPanel"||n==="hydroBrowser"?"topics":"settings").setAttribute("aria-expanded",!0),b("note").classList.remove("on"))}function Fo(n){U.spin=n&&!U.flat,ms("spin",U.spin),U.spin&&(ve=null,U.chosen=null,$n=null,an=ln=0)}function on(n=!1){ve=null,an=ln=0,U.orbit=!1,Ne=U.zoom,$n=null,n&&(U.chosen=U.picked=null),Fo(!1),Bt=!0}function us(){let n=U.flatten===1&&U.geoidGain===1&&U.relief===1;b("scaleText").textContent=n?"\u771F\u5B9E\u6BD4\u4F8B":[U.flatten>1?"\u6241\u7387 \xD7"+U.flatten:"",U.geoidGain>1?"\u6C34\u51C6\u9762 \xD7"+U.geoidGain:"",U.relief>1?"\u5730\u5F62 \xD7"+U.relief:""].filter(Boolean).join(" \xB7 "),b("flatValue").textContent=U.flatten+" \u500D",b("geoidValue").textContent=U.geoidGain+" \u500D",b("flatten").value=U.flatten,b("undulate").value=U.geoidGain===1?0:U.geoidGain,b("guide").checked=U.guide}function En(){U.flatten=U.relief=U.geoidGain=U.magnify=1,U.guide=!1,U.force=0,rt.u.hit.value.w=-100,Re(),Bt=!0}function xf(){(innerWidth<1100||innerHeight<680)&&me(),U.chosen=null,_e=null,U.guide=!0,us(),Fe({lon:U.lon,lat:0,bearing:0,zoom:1,tilt:0},750)}function Re(){us();for(let n of["relief","tilt","water"])b(n).value=Math.round(U[n]);b("mag").textContent=U.relief+" \u500D",b("angle").textContent=Math.round(U.tilt)+"\xB0",b("strength").textContent=U.water+"%",b("water").disabled=U.dry,b("depth").checked=U.dry,b("grid").checked=U.grid;for(let n of["names","cloud"])ms(n,U[n])}function gs(){U.zoom=At(U.zoom,Lr(),Dr()),U.flat||(U.lat=At(U.lat,-89.995,89.995),U.lon=Jt(U.lon),U.bearing=Jt(U.bearing),U.tilt=At(U.tilt,0,Math.min(U.zoom>rt.d0*6378.137/498?94:72,Math.max(0,Math.log2(U.zoom)*38))))}function Fe(n,t=1050){on();let e={...U},i={...U,...n};U.flat&&(i.tilt=i.bearing=0),i.zoom=At(i.zoom,Lr(),U.flat?290:rt.d0*6378.137/(Math.abs(i.lat)>84.9?498.5:2.5));let r=U.flat?i.lon-U.lon:Jt(i.lon-U.lon),s=Math.max(Math.abs(r),Math.abs(i.lat-U.lat));ve={from:e,to:i,dx:r,t0:performance.now(),duration:t,arc:Math.min(1,s/72)*Math.log(Math.min(e.zoom,i.zoom)),travel:s>.4||Math.abs(i.zoom/U.zoom-1)>.9}}function ko(){rt.geo?.release(),rt.stream?.end(),rt.biz?.backToMap(),oe?.end(),me(),U.chosen=U.picked=null,_e=null,U.dry=!1,U.contour=!1,U.section=!1,En(),Fe(U.flat?{...ps,lon:0,lat:0}:ps,820)}function fs(n){let t=U.riverTour,e=U.sailing||U.learning;if(oe?.end(),me(),n===U.flat){t&&rt.local?rt.stream.refocus():(rt.local||e)&&ko();return}on(!t),_e=null,U.flat=n,t||Object.assign(U,n?{...ps,lon:0,lat:0}:ps),document.body.classList.toggle("isFlat",n),ms("flat",n),ms("globe",!n),b("helpText").textContent=n?"\u62D6\u52A8\u5E73\u79FB\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53CC\u51FB\u62C9\u8FD1":"\u62D6\u52A8\u65CB\u8F6C\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\u53F3\u952E\u503E\u659C",t?rt.stream.remap():Ne=1,Re()}function hs(n,t=rt.w/2+rt.shiftX,e=rt.h/2+rt.shiftY){(innerWidth<1100||innerHeight<680)&&me(),ve&&on(),oe.zoom(),rt.stream.manual();let i=At(Ne*n,Lr(),Dr());U.orbit=!1,Fo(!1),an=ln=0;let r=rt.locate(t,e);$n=r&&U.tilt<25?{x:t,y:e,a:r}:null,$n&&!U.chosen?.hydro&&Math.hypot(rt.w/2-t,rt.h/2-e)>35&&(U.chosen=null),Ne=i,Bt=!0}function cc(n,t,e=!1){(U.dry||U.water===0)&&(U.dry=!1,U.water||(U.water=85),Re());let i=fe(n,t);rt.u.hit.value.set(i.x,i.y,i.z,U.time),U.force=Math.max(U.force,e?1:.21),Bt=!0}function Mv(){U.water||(U.water=85,Re()),me();let n=[U.lon,U.lat],t=!1;for(let e=0;e<=7&&!t;e++)for(let i=0;i<16;i++){let r=i*Math.PI/8,s=Math.min(rt.w,rt.h)*e*.053,o=rt.locate(rt.w/2+s*Math.cos(r),rt.h/2+s*Math.sin(r));if(o&&rt.ocean(...o)&&rt.height(...o)<-500){n=o,t=!0;break}}t?cc(...n,!0):(U.dry=!1,Re(),Fe({lon:148,lat:16,zoom:4.5,bearing:0,tilt:26},780),U.chosen=null,ve.wave=!0)}function Kn(n,t){if(!n)return;if(n.province){rt.geo.visit(n.province);return}if(n.geoMark){rt.geo.pick(n.lon,n.lat,n.code,n.provinceID);return}if(rt.geo.release(),n.flowSite){rt.stream.visit(n);return}if(n.riverStop!=null){rt.stream.jump(n.riverStop);return}if(U.riverTour&&n===U.chosen)return;if(rt.stream.end(),n.biz){rt.biz.select(n);return}if(U.industry&&rt.biz.off(),n.waypoint!=null||n.caseName){oe.hit(n);return}if(!t&&(n.route||["\u82CF\u4F0A\u58EB\u8FD0\u6CB3","\u5DF4\u62FF\u9A6C\u8FD0\u6CB3"].includes(n.name))){b("query").value="",oe.start(n.route||(n.name==="\u82CF\u4F0A\u58EB\u8FD0\u6CB3"?"suez":"panama"));return}if(n.waterIndex){b("query").value="",jn.browse();return}if(n.localName){me(),_e=null,U.chosen=null,U.picked=null,Fe({lon:n.lon,lat:n.lat,zoom:Math.min(Dr(),U.zoom*2.4)},720),Mf(n.name);return}if(n.focusTarget){_e=null,jn.focus(n.focusTarget,n.stopIndex);return}if((n.mountain||n.type==="peak"||n.name?.endsWith("\u5C71\u8109"))&&(n.n=fe(n.lon,n.lat),n.h=rt.baseHeight(n.lon,n.lat),Oo(),U.mountainNames=b("mountainNames").checked=!0),n.branch){rt.stream.start(n,!0);return}if(n.hydro){oe.end(),_e=null,jn.show(n);return}if(n.topic){b("query").value="",oe.context(n.topic);return}if(oe.end(),U.picked=U.seaControl&&n.spot?.cluster&&!n.spot.east?null:n.polity||null,!t&&!n.spot&&(n.sub||["USA","CHN"].includes(n.polity?.code))){me(),b("query").value="",_e=null,U.chosen=n,U.names=!0,U.dry=!1,U.section=!1,n.sub&&(U.partNames=!0,b("partNames").checked=!0),En(),Fe({...bu(rt,n),tilt:0,bearing:0},1040);return}if(n.spot&&!t&&(lc.prepare(n),n.type!=="peak")){me(),b("query").value="",_e=null,U.chosen=n,U.dry=!1,U.section=!1,U.names=!0,En();let s=n.name==="\u5357\u6C99\u7FA4\u5C9B"?7.7:n.name==="\u5357\u6D77"?13.3:n.lat;Fe({lon:n.lon,lat:s,zoom:mu(rt,n),tilt:0,bearing:0},Math.max(Math.abs(Jt(U.lon-n.lon)),Math.abs(U.lat-n.lat))<8?760:1330);return}if(!t&&!U.flat){let s=rt.closeup.data.at(n.lon,n.lat);if(s||n.type==="peak"){_e=null,ds.go(n,s);return}}!t&&!U.flat&&n.name==="\u9A6C\u91CC\u4E9A\u7EB3\u6D77\u6C9F"&&(t=bf[1]),me(),b("query").value="",_e=null;let e={continent:1.4,ocean:1.34,sea:4,country:n.rank<=2?3:6,peak:16,landmark:7,city:11}[n.type],i=n.type==="peak"?58:0,r=0;t&&(U.flat&&fs(!1),e=t[2],i=t[3],r=t[4],U.dry=t[5]||!1,i>30&&U.relief<8&&(U.relief=16)),(n.name==="\u5317\u6781\u70B9"||n.name==="\u5357\u6781\u70B9")&&(e=2),U.flat&&(e=Math.max(1.25,e*.87)),U.chosen=n,U.names=!0,Re(),Fe({lon:n.lon,lat:n.lat,zoom:e,tilt:i,bearing:r},1150)}var bf=[["\u559C\u9A6C\u62C9\u96C5\u5C71\u8109","\u659C\u770B\u7FA4\u5CF0",14,60,6],["\u9A6C\u91CC\u4E9A\u7EB3\u6D77\u6C9F","\u6D77\u5E95\u5730\u5F62",12,52,-18,!0],["\u5927\u5821\u7901","\u6D45\u6D77\u4E0E\u73CA\u745A\u7901",7.5,24,-8],["\u5B89\u7B2C\u65AF\u5C71\u8109","\u5357\u7F8E\u6D32\u897F\u5CB8",7,54,-34],["\u6492\u54C8\u62C9\u6C99\u6F20","\u5317\u975E\u6C99\u6F20",3,12,0],["\u5357\u6781\u6D32","\u6781\u5730\u51B0\u539F",1.86,0,0],["\u592A\u5E73\u6D0B","\u6D77\u9762\u6CE2\u52A8",2.3,22,0]];function Sf(n,t,e){let i={water:"wave",spot:"pin",ocean:"wave",sea:"wave",country:"map",continent:"globe",city:"city",peak:"terrain",landmark:"terrain"}[n.type],r=document.createElement("button");return r.className="item",r.innerHTML='<span class="ico">'+gi(i,17)+"</span><span></span><small></small>",r.children[1].textContent=n.name,r.lastChild.textContent=t,r.onclick=e,r}var bv={\u7F8E\u56FD\u672C\u571F:"\u7F8E\u56FD",\u56DB\u59D1\u5A18\u5C71:"\u5E7A\u59B9\u5CF0",\u9EC4\u5C71:"\u83B2\u82B1\u5CF0",\u5927\u5CE1\u8C37:"\u79D1\u7F57\u62C9\u591A\u5927\u5CE1\u8C37",\u559C\u9A6C\u62C9\u96C5:"\u559C\u9A6C\u62C9\u96C5\u5C71\u8109",\u4E2D\u56FD\u5317\u4EAC:"\u5317\u4EAC",\u73E0\u7A46\u6717\u739B:"\u73E0\u7A46\u6717\u739B\u5CF0",\u5317\u6781:"\u5317\u6781\u70B9",\u5357\u6781:"\u5357\u6781\u70B9",\u73E0\u5CF0:"\u73E0\u7A46\u6717\u739B\u5CF0",\u5357\u51B0\u6D0B:"\u5357\u5927\u6D0B",\u4E9A\u9A6C\u900A:"\u4E9A\u9A6C\u5B59",\u6D1B\u57FA:"\u843D\u57FA",\u4E2D\u56FD\u5927\u9646:"\u4E2D\u56FD",\u4E2D\u56FD\u53F0\u6E7E:"\u4E2D\u56FD \xB7 \u53F0\u6E7E\u5C9B",\u559C\u9A6C\u62C9\u96C5\u5C71:"\u559C\u9A6C\u62C9\u96C5\u5C71\u8109",\u9A6C\u91CC\u4E9A\u90A3:"\u9A6C\u91CC\u4E9A\u7EB3",\u7EBD\u7EA6\u5E02:"\u7EBD\u7EA6",\u5317\u4EAC\u5E02:"\u5317\u4EAC"},Pr=0,ke=[];function wf(){let n=b("query").value.trim().toLowerCase();n&&(Oo(),hc());let t=n;t=bv[t]||t;let e=b("results");e.hidden=!1,e.replaceChildren(),Pr=0;let i=s=>s.profile&&s.name===t?-10:s.spot&&s.name===t?-8:s.sub===t?-7.5:s.name===t||s.en?.toLowerCase()===t?-7:s.terms?.includes(t)?-6:s.name.startsWith(t)?-5:s.name.includes(t)||s.terms?.some(o=>o.includes(t))?-3:s.spot?.kind===t?-2:0;if(ke=t?rt.places.filter(s=>!s.waterDuplicate).concat(rt.hydro.catalog).filter(s=>s.name.includes(t)||s.en?.toLowerCase().includes(t)||s.terms?.some(o=>o.includes(t))||s.spot&&(s.spot.kind===t||s.spot.group.includes(t)||t.length>=2&&s.spot.desc.includes(t))).sort((s,o)=>i(s)-i(o)||s.priority-o.priority).slice(0,8):["\u970D\u5C14\u6728\u5179\u6D77\u5CE1","\u5357\u6D77","\u53E4\u5DF4","\u987F\u5DF4\u65AF","\u9A6C\u516D\u7532\u6D77\u5CE1","\u6556\u5FB7\u8428\u6E2F","\u73E0\u7A46\u6717\u739B\u5CF0","\u4E2D\u56FD"].map(No).filter(Boolean),t){let s=Object.values(oe.paths).filter(a=>("\u822A\u7EBF"+a.title+(a.id==="oil"?"\u539F\u6CB9\u6CB9\u8F6E\u4E2D\u4E1C\u77F3\u6CB9\u8FD0\u8F93\u970D\u5C14\u6728\u5179":"")).includes(t)).map(a=>({route:a.id,type:"sea",name:a.title}));["\u6C34\u6587","\u4E3B\u8981\u7684\u6C34\u6587\u7279\u5F81","\u6CB3\u6D41","\u6E56\u6CCA","\u6C34\u7CFB"].includes(t)&&s.unshift({waterIndex:!0,type:"water",name:"\u4E3B\u8981\u7684\u6C34\u6587\u7279\u5F81"}),["\u6D77\u6E7E\u6218\u4E89","\u4F0A\u62C9\u514B\u6218\u4E89","\u5B97\u6559","\u51B2\u7A81","\u6218\u4E89","\u79D1\u5A01\u7279","\u963F\u5BCC\u6C57","\u4E2D\u4E1C","\u4E2D\u4E1C\u51B2\u7A81","\u519B\u4E8B","\u7ECF\u6D4E"].includes(t)&&s.push({topic:t==="\u4F0A\u62C9\u514B\u6218\u4E89"?"\u4F0A\u62C9\u514B":t==="\u963F\u5BCC\u6C57"?t:"\u79D1\u5A01\u7279",type:"landmark",name:"\u5730\u533A\u4E0E\u51B2\u7A81\u80CC\u666F"}),s.push(...rt.geo.suggest(t),...rt.stream.suggest(t)),ke=(ke[0]?.name===t?[ke[0],...s,...ke.slice(1)]:[...s,...ke]).slice(0,9);let o=rt.biz.suggest(n);if(o.length){let a=ke[0]?.name===t&&!o[0].exact?1:0;ke.splice(a,0,...o),ke.length=Math.min(ke.length,9)}}let r=document.createElement("div");r.className="heading",r.textContent=t?ke.length?"\u641C\u7D22\u7ED3\u679C":"\u6CA1\u6709\u5339\u914D\u9879\uFF0C\u8BD5\u8BD5\u8F83\u77ED\u7684\u540D\u79F0":"\u5E38\u7528\u5730\u70B9",e.append(r);for(let s of ke)e.append(Sf(s,s.province?s.caption:s.flowSite?s.owner+"\u5BFC\u89C8":s.biz?s.caption:s.route?"\u822A\u7EBF":s.topic||s.waterIndex?"\u4E13\u9898":s.hydro?s.branch?s.branch.river+"\u652F\u6D41":s.hydro.kind==="river"?"\u6CB3\u6D41":"\u6E56\u6CCA":s.range?"\u5C71\u8109":(s.spot?.east?"\u4E1C\u6D77\u5C9B\u5C7F":s.spot?.cluster)||s.spot?.kind||(s.sar?"\u7279\u522B\u884C\u653F\u533A":s.sub?"\u5206\u79BB\u5730\u533A":Tu[s.type]),()=>Kn(s)));e.querySelector(".item")?.classList.add("current")}function sc(){b("hydroBrowser").hidden=b("topicsPanel").hidden=b("trips").hidden=b("options").hidden=!0;for(let n of["explore","settings","topics"])b(n).setAttribute("aria-expanded",!1);b("finder").classList.add("open"),document.activeElement!==b("query")&&b("query").focus(),wf()}function hc(){b("companyData")&&(rt.biz=mf(rt,U,{fly:Fe,halt:on,closePanels:me,changeMap:fs,end:()=>{rt.stream?.end(),oe.end()},dirty:()=>{Bt=!0,_e=null}}))}function Oo(){jn||(rf(rt,U),jn=sf(rt,U,{goto:Kn,fly:Fe,openPanel:Uo,closePanels:me,realScale:En,reflectOptions:Re,dirty:()=>{Bt=!0}}),rt.stream=Hu(rt,U,{fly:Fe,halt:on,closePanels:me,realScale:En,reflectOptions:Re,dirty:()=>{Bt=!0},end:()=>{_e=null,oe.end()},show:n=>{_e=null,jn.show(n)}}),Bt=!0)}function Sv(){Cu(),pu(rt),vf=Mu(rt,U,{goto:Kn,dirty:()=>{Bt=!0}}),oe=Ou(rt,U,{closePanels:me,fly:Fe,halt:on,realScale:En,changeMap:fs,dirty:()=>{Bt=!0}});for(let t of["mountains","tilted"])b(t).addEventListener("click",()=>oe.end(),!0);rt.hydro={pick:()=>null,catalog:[]};let n=()=>{};rt.stream={paint:n,tick:n,manual:n,end:n,returnToBiz:()=>!1};for(let t of["click","change"])document.addEventListener(t,e=>{e.target.closest?.("#industry,#industryLayer,#openIndustry")&&hc(),e.target.closest?.("#hydrology,#riverMotion,#mountainNames,#detailOnline,#openHydro,#bizRiver,#yangtzeTour,#mountains,#tilted")&&Oo()},!0);lc=gu(rt,U,{goto:Kn,openPanel:Uo,fly:Fe,dirty:()=>{Bt=!0}}),rt.biz={switchView:fs,off:n,backToMap:n},rt.geo=uf(rt,U,{closePanels:me,go:(t,e)=>{rt.stream.end(),oe.end(),rt.biz.off(),on(!0),_e=null,me(),b("query").value="",Fe({lon:t.lon,lat:t.lat,zoom:e,tilt:0,bearing:0},850)},dirty:()=>{Bt=!0}}),b("allOff").onclick=()=>{rt.stream.end(),oe.end(),rt.biz.off(),rt.geo.clear(),on(!0);for(let t of["seaControl","landmarks","partNames","political","borders","seaDashes","riverMotion","hydrology","detailOnline","mountainNames","aerial","remote","contours","grid","depth","guide"]){let e=b(t);e.checked&&(e.checked=!1,e.dispatchEvent(new Event("change")))}U.names=U.cloud=U.orbit=U.section=!1,U.water=0,U.motionChosen=!1,U.picked=null,En(),Re(),me(),Bt=!0},yf=Zh(rt,U,()=>{Bt=!0}),ds=Ru(rt,U,{closePanels:me,fly:Fe,realScale:En,halt:on,changeMap:fs,byName:No,reflectOptions:Re,reset:ko,dirty:()=>{Bt=!0,_e=null}}),b("shape").onclick=()=>{let t=b("shapePanel").hidden;me(),b("shapePanel").hidden=!t,b("shape").setAttribute("aria-expanded",t),t&&us()},b("flatten").oninput=t=>{U.flatten=+t.target.value,Bt=!0,us()},b("undulate").oninput=t=>{U.geoidGain=+t.target.value||1,Bt=!0,us()},b("guide").onchange=t=>{U.guide=t.target.checked,Bt=!0},b("equator").onclick=xf,b("demoShape").onclick=()=>{U.flatten=35,xf()},b("restore").onclick=En;for(let t of bf){let e=No(t[0]);e&&b("triplist").append(Sf(e,t[1],()=>Kn(e,t)))}b("globe").onclick=()=>rt.biz.switchView(!1),b("flat").onclick=()=>rt.biz.switchView(!0),b("plus").onclick=()=>hs(1.55),b("minus").onclick=()=>hs(1/1.55),b("north").onclick=()=>Fe({bearing:0,tilt:0},570),b("reset").onclick=ko,b("explore").onclick=()=>Uo("trips"),b("settings").onclick=()=>Uo("options"),b("splash").onclick=Mv,b("spin").onclick=()=>{me(),Fo(!U.spin)};for(let t of["names","cloud"])b(t).onclick=()=>{U[t]=!U[t],ms(t,U[t]),Bt=!0};b("tilt").oninput=t=>{on(),U.tilt=+t.target.value,U.zoom=Ne=Math.max(U.zoom,2**(U.tilt/38)),Re()},b("relief").oninput=t=>{U.relief=+t.target.value,Re(),Bt=!0},b("water").oninput=t=>{U.water=+t.target.value,Re(),Bt=!0},b("depth").onchange=t=>{U.dry=t.target.checked,Bt=!0,Re()},b("grid").onchange=t=>{U.grid=t.target.checked,Bt=!0},b("trueSize").onclick=En,b("tilted").onclick=()=>ds.preset("everest"),b("find").onclick=sc,b("query").onfocus=sc,b("query").oninput=wf,b("query").onkeydown=t=>{if(!t.isComposing&&(t.key==="Escape"&&(t.preventDefault(),me()),!!ke.length&&(t.key==="Enter"&&(t.preventDefault(),Kn(ke[Pr])),["ArrowDown","ArrowUp"].includes(t.key)))){t.preventDefault(),Pr=(Pr+(t.key==="ArrowDown"?1:-1)+ke.length)%ke.length;let e=b("results").querySelectorAll(".item");e.forEach((i,r)=>i.classList.toggle("current",r===Pr)),e[Pr].scrollIntoView({block:"nearest"})}},b("info").onclick=()=>{me(),Tn.showModal(),Tn.scrollTop=0},document.querySelectorAll(".close").forEach(t=>t.onclick=()=>{me(),Tn.close(),b("sailingNotes").close()}),Tn.onclick=t=>{if(t.target===Tn){let e=Tn.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&Tn.close()}},b("expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Mf("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F\uFF0C\u53EF\u6309 F11 \u6D4F\u89C8")}},document.onfullscreenchange=()=>{b("expand").innerHTML=gi(document.fullscreenElement?"shrink":"expand"),b("expand").title=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u6D4F\u89C8"},document.addEventListener("pointerdown",t=>{t.target.closest("#finder,#lower,#shapeTools")?t.target.closest("#finder,#lower")&&(b("shapePanel").hidden=!0,b("shape").setAttribute("aria-expanded",!1)):me(innerWidth>=1100&&innerHeight>=680&&!!t.target.closest("#view,.rail"))}),document.addEventListener("keydown",t=>{if(!(Tn.open||b("sailingNotes").open||b("streamNotes").open||t.isComposing||t.ctrlKey||t.altKey||t.metaKey||["INPUT","SELECT"].includes(t.target.tagName))){if(U.industry&&t.key==="Escape"&&_f.every(e=>b(e).hidden)){rt.biz.escape();return}if(t.key==="Escape"&&(me(),rt.stream.end(),oe.end(),U.chosen=U.picked=null,document.body.classList.remove("noUI"),Bt=!0),t.key==="/"&&(t.preventDefault(),document.body.classList.remove("noUI"),sc()),t.key.toLowerCase()==="r"&&ko(),t.key.toLowerCase()==="h"&&(document.body.classList.toggle("noUI"),Bt=!0),t.key===" "&&t.target.tagName!=="BUTTON"&&(!U.flat||U.riverTour)&&(t.preventDefault(),U.riverTour?rt.stream.toggle():U.sailing?oe.toggle():rt.local?b("orbit").click():Fo(!U.spin)),(t.key==="+"||t.key==="=")&&hs(1.42),t.key==="-"&&hs(1/1.42),t.key.startsWith("Arrow")){t.preventDefault(),oe.manual(),rt.stream.manual(),on(!t.shiftKey&&!U.riverTour);let e=t.key==="ArrowRight"?1:t.key==="ArrowLeft"?-1:0,i=t.key==="ArrowUp"?1:t.key==="ArrowDown"?-1:0;t.shiftKey&&!U.flat?(U.bearing+=e*5,U.tilt+=i*4,gs()):Tf(-e*48,i*48)}}}),Re()}function oc(n,t){return Po(rt,n,t)||rt.hydro.pick(rt,n,t)}function Tf(n,t){let e=U.bearing*Ot,i=Math.cos(e),r=Math.sin(e),s=t/Math.max(.54,Math.cos(U.tilt*Ot)),o=(-i*n+r*s)/rt.ppd/(U.flat?1:Math.max(.17,Math.cos(U.lat*Ot))),a=(r*n+i*s)/rt.ppd;return U.lon+=o,U.lat+=a,gs(),Bt=!0,[o,a]}function wv(){Ke.oncontextmenu=e=>e.preventDefault(),Ke.onwheel=e=>{e.preventDefault();let i=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1);hs(Math.exp(-At(i,-260,260)*(e.ctrlKey?.008:.00165)),e.clientX,e.clientY)};let n=e=>[e.clientX,e.clientY],t=()=>{let[e,i]=sn.values();return Math.hypot(e[0]-i[0],e[1]-i[1])};Ke.onpointerdown=e=>{if(e.button>2)return;on(),_e=null,Ke.setPointerCapture(e.pointerId);let[i,r]=n(e);if(sn.set(e.pointerId,[i,r]),sn.size>=2){let[s,o]=sn.values();wn={distance:t(),zoom:U.zoom,tilt:U.tilt,bearing:U.bearing,angle:Math.atan2(s[1]-o[1],s[0]-o[0]),y:(s[1]+o[1])*.5},je=null,an=ln=0;return}je={x:i,y:r,sx:i,sy:r,t:performance.now(),moved:!1,right:(e.button!==0||e.shiftKey)&&!U.flat},Ke.className="drag"},Ke.onpointermove=e=>{let[i,r]=n(e);if(!sn.has(e.pointerId)){e.pointerType==="mouse"&&(_e=[i,r],Ke.className=oc(i,r)?"over":"",Io(rt,_e));return}if(sn.set(e.pointerId,[i,r]),wn&&sn.size>=2){if(oe.zoom(),rt.stream.manual(),Ne=At(wn.zoom*t()/Math.max(wn.distance,1),Lr(),Dr()),rt.local){let[c,p]=sn.values();U.bearing=wn.bearing+Jt((Math.atan2(c[1]-p[1],c[0]-p[0])-wn.angle)/Ot),U.tilt=wn.tilt+(wn.y-(c[1]+p[1])*.5)*.24}U.zoom=Ne,Bt=!0,U.riverTour||(U.chosen=null),gs();return}if(!je)return;let s=je,o=i-s.x,a=r-s.y,l=performance.now();if(!(Math.hypot(s.sx-i,s.sy-r)<4&&!s.moved)){if(s.moved||(oe.manual(),rt.stream.manual(),rt.geo.release()),s.moved=!0,s.right)U.bearing+=o*.33,U.tilt=At(U.tilt-a*.35,0,rt.local?94:72),U.zoom=Ne=Math.max(U.zoom,2**(U.tilt/38)),Re();else{U.riverTour||(U.chosen=null);let c=Math.max(10,l-s.t)/1e3,[p,u]=Tf(o,a);an=Ir(an,At(p/c,-145,145),.55),ln=Ir(ln,At(u/c,-96,96),.55);let h=Math.hypot(o,a)/c;U.water&&(U.force=Math.min(1,Math.max(U.force,h/850))),h>120&&rt.u.motion.value.copy(rt.X).multiplyScalar(o).addScaledVector(rt.Y,-a).normalize()}Object.assign(s,{x:i,y:r,t:l}),Bt=!0}},Ke.onpointerup=e=>{if(sn.delete(e.pointerId),Bt=!0,sn.size<2&&(wn=null),sn.size||(Ke.className=""),!je)return;let i=je;if(je=null,(performance.now()-i.t>95||i.right)&&(ln=an=0),i.moved||i.right)return;let[r,s]=n(e),o=oc(r,s);if(o?.geoMark){rt.geo.pick(o.lon,o.lat,o.code,o.provinceID);return}if(U.geography){let c=rt.locate(r,s);if(c&&o?.riverStop==null&&!o?.hydro&&!o?.biz&&!o?.spot&&o?.waypoint==null&&(rt.geo.pick(...c),rt.geo.local()&&!o?.focusTarget))return}if(o?.hydro&&U.riverTour&&rt.stream.selectWater(o,rt.locate(r,s)))return;if(o){Kn(o);return}if(U.riverTour)return;U.chosen=null;let a=rt.locate(r,s),l=a&&(U.borders||U.political)&&!U.sailing&&!U.learning?rt.countryAt(...a):null;U.picked=l===U.picked?null:l,!l&&a&&rt.ocean(...a)&&!U.dry&&U.water&&cc(...a),Bt=!0},Ke.onpointercancel=e=>{Bt=!0,sn.delete(e.pointerId),je=wn=null,Ke.className="",an=ln=0},Ke.onpointerleave=()=>{_e=null,Io(rt,null)},Ke.ondblclick=e=>{if(oc(e.clientX,e.clientY))return;let r=rt.locate(e.clientX,e.clientY);r&&(oe.manual(),rt.stream.manual(),Fe({lon:r[0],lat:r[1],zoom:Math.min(Dr(),U.zoom*2.2)},560))},window.onresize=()=>{let e=rt.d0,i=rt.w<925;rt.resize(),oe.resize(),U.riverTour&&rt.stream.resize(),!U.riverTour&&U.chosen?.hydro&&i!==rt.w<925&&!ve&&jn.focus(U.chosen,U.chosen.focusedStop||0,160),rt.local&&!ve&&(U.zoom=Ne=U.zoom*rt.d0/e),Bt=!0}}var ac=0;function Ef(n){if(requestAnimationFrame(Ef),document.hidden||b("deepTime").open&&!Bt)return;rt.needsFrame&&(Bt=!0,rt.needsFrame=!1);let t=Bt||je||ve||Math.abs(Ne-U.zoom)>.001||Math.abs(an)+Math.abs(ln)>.01,e=rt.stream.playing||oe.playing||U.orbit||U.spin||U.force>.001||!U.flat&&U.cloud&&U.zoom<5||!U.dry&&U.water>0&&(!rt.local||rt.height(U.lon,U.lat)<60);if(!t&&(!e||n-ac<(oe.playing||U.orbit||U.spin||U.force>.03?15:32))){rt.stream.paint(n);return}let i=At((n-ac)*.001,.001,.075);if(ac=n,U.time+=i,U.force*=Math.exp(-1.9*i),ve){let{from:r,to:s,dx:o,t0:a,duration:l,arc:c,wave:p}=ve,u=At((n-a)/l,0,1),h=u*u*(3-2*u);U.lon=r.lon+o*h,U.lat=Ir(r.lat,s.lat,h),U.tilt=Ir(r.tilt,s.tilt,h),U.bearing=r.bearing+Jt(s.bearing-r.bearing)*h,U.zoom=Ne=Math.max(Lr(),Math.exp(Ir(Math.log(r.zoom),Math.log(s.zoom),h)-c*Math.sin(Math.PI*h))),u===1&&(ve=null,p&&cc(U.lon,U.lat,!0)),Bt=!0}else if(!je&&(rt.local&&U.orbit&&(U.bearing+=i*8,Bt=!0),U.spin&&(U.lon+=_v*i/Math.sqrt(U.zoom),Bt=!0),Math.abs(an)+Math.abs(ln)>.01&&(U.lon+=an*i,U.lat+=ln*i,an*=Math.exp(-5.2*i),ln*=Math.exp(-5.2*i),Bt=!0),Math.abs(Ne-U.zoom)>1e-4)){let r=Math.exp(-14*i);if(U.zoom=Ir(Ne,U.zoom,r),Math.abs(Ne-U.zoom)<.001&&(U.zoom=Ne),gs(),rt.update(),$n){let s=rt.locate($n.x,$n.y);if(s){let o=Jt($n.a[0]-s[0]),a=$n.a[1]-s[1];(!rt.local||Math.max(Math.abs(o),Math.abs(a))<rt.closeup.range/70)&&(U.lon+=o,U.lat+=a)}}Bt=!0}oe.tick(i,!!ve||!!je||Tn.open||b("sailingNotes").open),rt.stream.tick(i,!!ve||!!je||Tn.open||b("sailingNotes").open||b("streamNotes").open),gs(),U.travel=rt.stream.moving||!!ve?.travel||oe.playing&&rt.local||!!je||Math.abs(Ne/U.zoom-1)>.01,rt.inFlight=!!ve,rt.update(),rt.draw(),Bt&&(ds.refresh(),yf(),lc.refresh(),jn?.refresh(),oe.refresh(),vf.refresh(),rt.geo.refresh(),Au(rt),Io(rt,_e),b("zoomFactor").textContent=+U.zoom.toFixed(U.zoom>=100?0:1)+"\xD7",b("plus").disabled=U.zoom>=Dr()-.001,b("minus").disabled=U.zoom<=Lr()+.001,b("needle").style.transform="rotate("+-U.bearing+"deg)",b("options").hidden||(b("tilt").value=Math.round(U.tilt),b("angle").textContent=Math.round(U.tilt)+"\xB0"),Bt=!1),!Bt&&rt.stream.playing&&U.geography&&!rt.stream.moving&&rt.geo.refresh(),rt.stream.paint(n)}async function Tv(){try{await rt.init(U),Eu(rt),Sv(),wv(),(location.hash==="#mountains"||location.hash==="#everest")&&(ds.preset("everest"),ve.t0-=1350);let n={china:"\u4E2D\u56FD",hongkong:"\u4E2D\u56FD \xB7 \u9999\u6E2F",macau:"\u4E2D\u56FD \xB7 \u6FB3\u95E8",macao:"\u4E2D\u56FD \xB7 \u6FB3\u95E8",diaoyu:"\u9493\u9C7C\u5C9B",chiwei:"\u8D64\u5C3E\u5C7F",nansha:"\u5357\u6C99\u7FA4\u5C9B",xisha:"\u897F\u6C99\u7FA4\u5C9B",zhongsha:"\u4E2D\u6C99\u7FA4\u5C9B",dongsha:"\u4E1C\u6C99\u7FA4\u5C9B",taiwan:"\u4E2D\u56FD \xB7 \u53F0\u6E7E\u5C9B",alaska:"\u7F8E\u56FD \xB7 \u963F\u62C9\u65AF\u52A0",usa:"\u7F8E\u56FD",hormuz:"\u970D\u5C14\u6728\u5179\u6D77\u5CE1",sea:"\u5357\u6D77",black:"\u987F\u5DF4\u65AF",cuba:"\u53E4\u5DF4"}[location.hash.slice(1)];n&&Kn(No(n));let t={yangtze:"\u957F\u6C5F",yellow:"\u9EC4\u6CB3",ganges:"\u6052\u6CB3",amazon:"\u4E9A\u9A6C\u5B59\u6CB3",nile:"\u5C3C\u7F57\u6CB3",baikal:"\u8D1D\u52A0\u5C14\u6E56",poyang:"\u9131\u9633\u6E56"}[location.hash.slice(1)];(t||["#hydro","#yangtze-flow","#yellow-flow","#ganges-flow","#amazon-flow"].includes(location.hash))&&Oo(),t&&Kn(rt.hydro.index.get(t)),location.hash==="#hydro"&&jn.browse();let e=location.hash.slice(1),i={"yangtze-flow":"\u957F\u6C5F","yellow-flow":"\u9EC4\u6CB3","ganges-flow":"\u6052\u6CB3","amazon-flow":"\u4E9A\u9A6C\u5B59\u6CB3"}[e];i&&rt.stream.start(rt.hydro.index.get(i),!1),(e==="industry-map"||e==="industry")&&(hc(),rt.biz.start(e!=="industry")),Object.hasOwn(oe.paths,e)?oe.start(e,1):e==="conflicts"&&oe.context(),ve&&e!=="mountains"&&e!=="everest"&&(ve.t0-=ve.duration+1),Ef(performance.now()),b("boot").style.opacity=0,setTimeout(()=>b("boot").remove(),450)}catch(n){console.error(n),b("boot").innerHTML="<p></p>",b("boot").firstChild.textContent=n.message}}Tv();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
