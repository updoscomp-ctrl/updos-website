var ni=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var e3=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function ms(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Vp(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var oi,ma,Qu,bn,De,Ri,Se,Xu,n3,i3,Wp,s3,r3,ln,Ve,_s,jl,ts,ri,td,Gl,Xp,Dn,o3,a3,Op,ed,Er,Bu,nd,l3,c3,Be,ji,Yu,id,mi,Xl,Yp,qp,Ql,ga,Zp,_a,h3,Hl,u3,sd,Vs,qu,Jp,ii,ku,Up,Vl,rd,od,Ws,ad,Vn,We,Fe,wr,d3,Yl,ld,$p,Kp,jp,gi,f3,ro,Fp,ql,da,p3,Qp,tc,Xs,Sr,m3,Zu,g3,Bp,oo,Zl,ec,nc,t0,Qi,e0,n0,_3,Jl,x3,y3,ao,kp,v3,Ai,fa,Ys,La,Tn,L3,Ju,i0,M3,Ci,$u,s0,r0,Ku,o0,a0,S3,b3,T3,l0,E3,w3,co,c0,A3,zp,pi,ha,so,h0,u0,Ae,ua,zu,d0,f0,Gp,gs,R3,cd,xa,si,lo,ce,C3,P3,I3,D3,N3,O3,br,Ar,p0,Gu,Hu,hd,ya,In,U3,ud,F3,dd,Hs,ju,fd,B3,k3,z3,pa,$l,m0,$e,pd,g0,G3,H3,ic,_0,V3,md,gd,W3,X3,Y3,_d,Wn,Tr,Wl,q3,Hp,Z3,Vu,va,x0,J3,Kl,$3,K3,Wu,Nn,j3,Q3,t1,e1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,d1,f1,p1,m1,xd=ni(()=>{oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ma={duration:.5,overwrite:!1,delay:0},Ri=1e8,Se=1/Ri,Xu=Math.PI*2,n3=Xu/4,i3=0,Wp=Math.sqrt,s3=Math.cos,r3=Math.sin,ln=function(t){return typeof t=="string"},Ve=function(t){return typeof t=="function"},_s=function(t){return typeof t=="number"},jl=function(t){return typeof t>"u"},ts=function(t){return typeof t=="object"},ri=function(t){return t!==!1},td=function(){return typeof window<"u"},Gl=function(t){return Ve(t)||ln(t)},Xp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Dn=Array.isArray,o3=/random\([^)]+\)/g,a3=/,\s*/g,Op=/(?:-?\.?\d|\.)+/gi,ed=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Er=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Bu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,nd=/[+-]=-?[.\d]+/,l3=/[^,'"\[\]\s]+/gi,c3=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,mi={},Xl={},qp=function(t){return(Xl=ro(t,mi))&&Nn},Ql=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ga=function(t,e){return!e&&console.warn(t)},Zp=function(t,e){return t&&(mi[t]=e)&&Xl&&(Xl[t]=e)||mi},_a=function(){return 0},h3={suppressEvents:!0,isStart:!0,kill:!1},Hl={suppressEvents:!0,kill:!1},u3={suppressEvents:!0},sd={},Vs=[],qu={},ii={},ku={},Up=30,Vl=[],rd="",od=function(t){var e=t[0],n,i;if(ts(e)||Ve(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Vl.length;i--&&!Vl[i].targetTest(e););n=Vl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new hd(t[i],n)))||t.splice(i,1);return t},Ws=function(t){return t._gsap||od(Ci(t))[0]._gsap},ad=function(t,e,n){return(n=t[e])&&Ve(n)?t[e]():jl(n)&&t.getAttribute&&t.getAttribute(e)||n},Vn=function(t,e){return(t=t.split(",")).forEach(e)||t},We=function(t){return Math.round(t*1e5)/1e5||0},Fe=function(t){return Math.round(t*1e7)/1e7||0},wr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},d3=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Yl=function(){var t=Vs.length,e=Vs.slice(0),n,i;for(qu={},Vs.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ld=function(t){return!!(t._initted||t._startAt||t.add)},$p=function(t,e,n,i){Vs.length&&!bn&&Yl(),t.render(e,n,i||!!(bn&&e<0&&ld(t))),Vs.length&&!bn&&Yl()},Kp=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(l3).length<2?e:ln(t)?t.trim():t},jp=function(t){return t},gi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},f3=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ro=function(t,e){for(var n in e)t[n]=e[n];return t},Fp=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ts(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},ql=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},da=function(t){var e=t.parent||Be,n=t.keyframes?f3(Dn(t.keyframes)):gi;if(ri(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},p3=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Qp=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},tc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Xs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Sr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},m3=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Zu=function(t,e,n,i){return t._startAt&&(bn?t._startAt.revert(Hl):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},g3=function s(t){return!t||t._ts&&s(t.parent)},Bp=function(t){return t._repeat?oo(t._tTime,t=t.duration()+t._rDelay)*t:0},oo=function(t,e){var n=Math.floor(t=Fe(t/e));return t&&n===t?n-1:n},Zl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ec=function(t){return t._end=Fe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Se)||0))},nc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Fe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ec(t),n._dirty||Sr(n,t)),t},t0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Zl(t.rawTime(),e),(!e._dur||La(0,e.totalDuration(),n)-e._tTime>Se)&&e.render(n,!0)),Sr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Se}},Qi=function(t,e,n,i){return e.parent&&Xs(e),e._start=Fe((_s(n)?n:!n&&Jl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Be?Ai(t,n,e):t._time)+e._delay),e._end=Fe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Qp(t,e,"_first","_last",t._sort?"_start":0),Jl(e)||(t._recent=e),i||t0(t,e),t._ts<0&&nc(t,t._tTime),t},e0=function(t,e){return(mi.ScrollTrigger||Ql("scrollTrigger",e))&&mi.ScrollTrigger.create(e,t)},n0=function(t,e,n,i,r){if(fd(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!bn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Jp!==si.frame)return Vs.push(t),t._lazy=[r,i],1},_3=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Jl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},x3=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&_3(t)&&!(!t._initted&&Jl(t))||(t._ts<0||t._dp._ts<0)&&!Jl(t))?0:1,a=t._rDelay,l=0,c,h,f;if(a&&t._repeat&&(l=La(0,t._tDur,e),h=oo(l,a),t._yoyo&&h&1&&(o=1-o),h!==oo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||bn||i||t._zTime===Se||!e&&t._zTime){if(!t._initted&&n0(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Se:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Zu(t,e,n,!0),t._onUpdate&&!n&&pi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&pi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Xs(t,1),!n&&!bn&&(pi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},y3=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ao=function(t,e,n,i){var r=t._repeat,o=Fe(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Fe(o*(r+1)+t._rDelay*r):o,a>0&&!i&&nc(t,t._tTime=t._tDur*a),t.parent&&ec(t),n||Sr(t.parent,t),t},kp=function(t){return t instanceof In?Sr(t):ao(t,t._dur)},v3={_start:0,endTime:_a,totalDuration:_a},Ai=function s(t,e,n){var i=t.labels,r=t._recent||v3,o=t.duration()>=Ri?r.endTime(!1):t._dur,a,l,c;return ln(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Dn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},fa=function(t,e,n){var i=_s(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new $e(e[0],o,e[r+1])},Ys=function(t,e){return t||t===0?e(t):e},La=function(t,e,n){return n<t?t:n>e?e:n},Tn=function(t,e){return!ln(t)||!(e=c3.exec(t))?"":e[1]},L3=function(t,e,n){return Ys(n,function(i){return La(t,e,i)})},Ju=[].slice,i0=function(t,e){return t&&ts(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ts(t[0]))&&!t.nodeType&&t!==ji},M3=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return ln(i)&&!e||i0(i,1)?(r=n).push.apply(r,Ci(i)):n.push(i)})||n},Ci=function(t,e,n){return De&&!e&&De.selector?De.selector(t):ln(t)&&!n&&(Yu||!lo())?Ju.call((e||id).querySelectorAll(t),0):Dn(t)?M3(t,n):i0(t)?Ju.call(t,0):t?[t]:[]},$u=function(t){return t=Ci(t)[0]||ga("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ci(e,n.querySelectorAll?n:n===t?ga("Invalid scope")||id.createElement("div"):t)}},s0=function(t){return t.sort(function(){return .5-Math.random()})},r0=function(t){if(Ve(t))return t;var e=ts(t)?t:{each:t},n=br(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,f=i;return ln(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],f=i[1]),function(d,u,m){var g=(m||e).length,p=o[g],_,y,T,v,b,E,x,M,C;if(!p){if(C=e.grid==="auto"?0:(e.grid||[1,Ri])[1],!C){for(x=-Ri;x<(x=m[C++].getBoundingClientRect().left)&&C<g;);C<g&&C--}for(p=o[g]=[],_=l?Math.min(C,g)*h-.5:i%C,y=C===Ri?0:l?g*f/C-.5:i/C|0,x=0,M=Ri,E=0;E<g;E++)T=E%C-_,v=y-(E/C|0),p[E]=b=c?Math.abs(c==="y"?v:T):Wp(T*T+v*v),b>x&&(x=b),b<M&&(M=b);i==="random"&&s0(p),p.max=x-M,p.min=M,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(C>g?g-1:c?c==="y"?g/C:C:Math.max(C,g/C))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=Tn(e.amount||e.each)||0,n=n&&g<0?O3(n):n}return g=(p[d]-p.min)/p.max||0,Fe(p.b+(n?n(g):g)*p.v)+p.u}},Ku=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Fe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(_s(n)?0:Tn(n))}},o0=function(t,e){var n=Dn(t),i,r;return!n&&ts(t)&&(i=n=t.radius||Ri,t.values?(t=Ci(t.values),(r=!_s(t[0]))&&(i*=i)):t=Ku(t.increment)),Ys(e,n?Ve(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Ri,h=0,f=t.length,d,u;f--;)r?(d=t[f].x-a,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-a),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:o,r||h===o||_s(o)?h:h+Tn(o)}:Ku(t))},a0=function(t,e,n,i){return Ys(Dn(t)?!e:n===!0?!!(n=0):!i,function(){return Dn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},S3=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},b3=function(t,e){return function(n){return t(parseFloat(n))+(e||Tn(n))}},T3=function(t,e,n){return c0(t,e,0,1,n)},l0=function(t,e,n){return Ys(n,function(i){return t[~~e(i)]})},E3=function s(t,e,n){var i=e-t;return Dn(t)?l0(t,s(0,t.length),e):Ys(n,function(r){return(i+(r-t)%i)%i+t})},w3=function s(t,e,n){var i=e-t,r=i*2;return Dn(t)?l0(t,s(0,t.length-1),e):Ys(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},co=function(t){return t.replace(o3,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(a3);return a0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},c0=function(t,e,n,i,r){var o=e-t,a=i-n;return Ys(r,function(l){return n+((l-t)/o*a||0)})},A3=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=ln(t),a={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Dn(t)&&!Dn(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(s(t[c-1],t[c]));f--,r=function(m){m*=f;var g=Math.min(d,~~m);return h[g](m-g)},n=e}else i||(t=ro(Dn(t)?[]:{},t));if(!h){for(l in e)ud.call(a,t,l,"get",e[l]);r=function(m){return gd(m,a)||(o?t.p:t)}}}return Ys(n,r)},zp=function(t,e,n){var i=t.labels,r=Ri,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},pi=function(t,e,n){var i=t.vars,r=i[e],o=De,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Vs.length&&Yl(),a&&(De=a),h=l?r.apply(c,l):r.call(c),De=o,h},ha=function(t){return Xs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!bn),t.progress()<1&&pi(t,"onInterrupt"),t},h0=[],u0=function(t){if(t)if(t=!t.name&&t.default||t,td()||t.headless){var e=t.name,n=Ve(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:_a,render:gd,add:ud,kill:X3,modifier:W3,rawVars:0},o={targetTest:0,get:0,getSetter:ic,aliases:{},register:0};if(lo(),t!==i){if(ii[e])return;gi(i,gi(ql(t,r),o)),ro(i.prototype,ro(r,ql(t,o))),ii[i.prop=e]=i,t.targetTest&&(Vl.push(i),sd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Zp(e,i),t.register&&t.register(Nn,i,Wn)}else h0.push(t)},Ae=255,ua={aqua:[0,Ae,Ae],lime:[0,Ae,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ae],navy:[0,0,128],white:[Ae,Ae,Ae],olive:[128,128,0],yellow:[Ae,Ae,0],orange:[Ae,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ae,0,0],pink:[Ae,192,203],cyan:[0,Ae,Ae],transparent:[Ae,Ae,Ae,0]},zu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ae+.5|0},d0=function(t,e,n){var i=t?_s(t)?[t>>16,t>>8&Ae,t&Ae]:0:ua.black,r,o,a,l,c,h,f,d,u,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ua[t])i=ua[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ae,i&Ae,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ae,t&Ae]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(Op),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=zu(l+1/3,r,o),i[1]=zu(l,r,o),i[2]=zu(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(ed),n&&i.length<4&&(i[3]=1),i}else i=t.match(Op)||ua.transparent;i=i.map(Number)}return e&&!m&&(r=i[0]/Ae,o=i[1]/Ae,a=i[2]/Ae,f=Math.max(r,o,a),d=Math.min(r,o,a),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===r?(o-a)/u+(o<a?6:0):f===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},f0=function(t){var e=[],n=[],i=-1;return t.split(gs).forEach(function(r){var o=r.match(Er)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Gp=function(t,e,n){var i="",r=(t+i).match(gs),o=e?"hsla(":"rgba(",a=0,l,c,h,f;if(!r)return t;if(r=r.map(function(d){return(d=d0(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=f0(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(gs,"1").split(Er),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(gs),f=c.length-1;a<f;a++)i+=c[a]+r[a];return i+c[f]},gs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ua)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),R3=/hsl[a]?\(/,cd=function(t){var e=t.join(" "),n;if(gs.lastIndex=0,gs.test(e))return n=R3.test(e),t[1]=Gp(t[1],n),t[0]=Gp(t[0],n,f0(t[1])),!0},si=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,f,d,u,m=function g(p){var _=s()-i,y=p===!0,T,v,b,E;if((_>t||_<0)&&(n+=_-e),i+=_,b=i-n,T=b-o,(T>0||y)&&(E=++f.frame,d=b-f.time*1e3,f.time=b=b/1e3,o+=T+(T>=r?0:r-T),v=1),y||(l=c(g)),v)for(u=0;u<a.length;u++)a[u](b,d,E,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Yp&&(!Yu&&td()&&(ji=Yu=window,id=ji.document||{},mi.gsap=Nn,(ji.gsapVersions||(ji.gsapVersions=[])).push(Nn.version),qp(Xl||ji.GreenSockGlobals||!ji.gsap&&ji||{}),h0.forEach(u0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(p){return setTimeout(p,o-f.time*1e3+1|0)},xa=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),xa=0,c=_a},lagSmoothing:function(p,_){t=p||1/0,e=Math.min(_||33,t)},fps:function(p){r=1e3/(p||240),o=f.time*1e3+r},add:function(p,_,y){var T=_?function(v,b,E,x){p(v,b,E,x),f.remove(T)}:p;return f.remove(p),a[y?"unshift":"push"](T),lo(),T},remove:function(p,_){~(_=a.indexOf(p))&&a.splice(_,1)&&u>=_&&u--},_listeners:a},f})(),lo=function(){return!xa&&si.wake()},ce={},C3=/^[\d.\-M][\d.\-,\s]/,P3=/["']/g,I3=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(P3,"").trim():+c,i=l.substr(a+1).trim();return e},D3=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},N3=function(t){var e=(t+"").split("("),n=ce[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[I3(e[1])]:D3(t).split(",").map(Kp)):ce._CE&&C3.test(t)?ce._CE("",t):n},O3=function(t){return function(e){return 1-t(1-e)}},br=function(t,e){return t&&(Ve(t)?t:ce[t]||N3(t))||e},Ar=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Vn(t,function(a){ce[a]=mi[a]=r,ce[o=a.toLowerCase()]=n;for(var l in r)ce[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ce[a+"."+l]=r[l]}),r},p0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Gu=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Xu*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*r3((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:p0(a);return r=Xu/r,l.config=function(c,h){return s(t,c,h)},l},Hu=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:p0(n);return i.config=function(r){return s(t,r)},i};Vn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Ar(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ce.Linear.easeNone=ce.none=ce.Linear.easeIn;Ar("Elastic",Gu("in"),Gu("out"),Gu());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Ar("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Ar("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Ar("Circ",function(s){return-(Wp(1-s*s)-1)});Ar("Sine",function(s){return s===1?1:-s3(s*n3)+1});Ar("Back",Hu("in"),Hu("out"),Hu());ce.SteppedEase=ce.steps=mi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Se;return function(a){return((i*La(0,o,a)|0)+r)*n}}};ma.ease=ce["quad.out"];Vn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return rd+=s+","+s+"Params,"});hd=function(t,e){this.id=i3++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:ad,this.set=e?e.getSetter:ic},ya=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ao(this,+e.duration,1,1),this.data=e.data,De&&(this._ctx=De,De.data.push(this)),xa||si.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ao(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(lo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(nc(this,n),!r._dp||r.parent||t0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Se||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),$p(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Bp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Bp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?oo(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Se?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Zl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Se?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(La(-Math.abs(this._delay),a,r),i!==!1),ec(this),m3(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{lo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Se,o;if(r)for(this._tTime-=Se,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Se){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Fe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Qi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=u3);var i=bn;return bn=n,ld(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),bn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,kp(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,kp(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ai(this,n),ri(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Se),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Se:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Se,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Se)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Ve(n)?n:jp,l=function(){var h=i.then;i.then=null,r&&r(),Ve(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){ha(this)},s})();gi(ya.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Se,_prom:0,_ps:!1,_rts:1});In=(function(s){Vp(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=ri(n.sortChildren),Be&&Qi(n.parent||Be,ms(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&e0(ms(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return fa(0,arguments,this),this},e.from=function(i,r,o){return fa(1,arguments,this),this},e.fromTo=function(i,r,o,a){return fa(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,da(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new $e(i,r,Ai(this,o),1),this},e.call=function(i,r,o){return Qi(this,$e.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new $e(i,o,Ai(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,da(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,f){return a.startAt=o,da(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,r,a,l,c,h,f)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Fe(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,m,g,p,_,y,T,v,b,E,x;if(this!==Be&&h>l&&i>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,v=this._start,T=this._ts,_=!T,f&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(d=Fe(h%p),h===l?(g=this._repeat,d=c):(b=Fe(h/p),g=~~b,g&&g===b&&(d=c,g--),d>c&&(d=c)),b=oo(this._tTime,p),!a&&this._tTime&&b!==g&&this._tTime-b*p-this._dur<=0&&(b=g),E&&g&1&&(d=c-d,x=1),g!==b&&!this._lock){var M=E&&b&1,C=M===(E&&g&1);if(g<b&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Fe(g*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&pi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=y3(this,Fe(a),Fe(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!b&&(pi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(u=this._first;u;){if(m=u._next,(u._act||d>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,r,o),d!==this._time||!this._ts&&!_){y=0,m&&(h+=this._zTime=-Se);break}}u=m}else{u=this._last;for(var w=i<0?i:d;u;){if(m=u._prev,(u._act||w<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(w-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(w-u._start)*u._ts,r,o||bn&&ld(u)),d!==this._time||!this._ts&&!_){y=0,m&&(h+=this._zTime=w?-Se:Se);break}}u=m}}if(y&&!r&&(this.pause(),y.render(d>=a?0:-Se)._zTime=d>=a?1:-1,this._ts))return this._start=v,ec(this),this.render(i,r,o);this._onUpdate&&!r&&pi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Xs(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(pi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(_s(r)||(r=Ai(this,r,i)),!(i instanceof ya)){if(Dn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(ln(i))return this.addLabel(i,r);if(Ve(i))i=$e.delayedCall(0,i);else return this}return this!==i?Qi(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ri);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof $e?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return ln(i)?this.removeLabel(i):Ve(i)?this.killTweensOf(i):(i.parent===this&&tc(this,i),i===this._recent&&(this._recent=this._last),Sr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Fe(si.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Ai(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=$e.delayedCall(0,r||_a,o);return a.data="isPause",this._hasPause=1,Qi(this,a,Ai(this,i))},e.removePause=function(i){var r=this._first;for(i=Ai(this,i);r;)r._start===i&&r.data==="isPause"&&Xs(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Hs!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Ci(i),l=this._first,c=_s(r),h;l;)l instanceof $e?d3(l._targets,a)&&(c?(!Hs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Ai(o,i),l=r,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,m=$e.to(o,gi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Se,onStart:function(){if(o.pause(),!u){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&ao(m,p,0,1).render(m._time,!0,!0),u=1}h&&h.apply(m,f||[])}},r));return d?m.render(0):m},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,gi({startAt:{time:Ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),zp(this,Ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),zp(this,Ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Se)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Fe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Sr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Sr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Ri,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Qi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Fe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;ao(o,o===Be&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Be._ts&&($p(Be,Zl(i,Be)),Jp=si.frame),si.frame>=Up){Up+=oi.autoSleep||120;var r=Be._first;if((!r||!r._ts)&&oi.autoSleep&&si._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||si.sleep()}}},t})(ya);gi(In.prototype,{_lock:0,_hasPause:0,_forcing:0});U3=function(t,e,n,i,r,o,a){var l=new Wn(this._pt,t,e,0,1,md,null,r),c=0,h=0,f,d,u,m,g,p,_,y;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=co(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(Bu)||[];f=Bu.exec(i);)m=f[0],g=i.substring(c,f.index),u?u=(u+1)%5:g.substr(-5)==="rgba("&&(u=1),m!==d[h++]&&(p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:p,c:m.charAt(1)==="="?wr(p,m)-p:parseFloat(m)-p,m:u&&u<4?Math.round:0},c=Bu.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(nd.test(i)||_)&&(l.e=0),this._pt=l,l},ud=function(t,e,n,i,r,o,a,l,c,h){Ve(i)&&(i=i(r||0,t,o));var f=t[e],d=n!=="get"?n:Ve(f)?c?t[e.indexOf("set")||!Ve(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=Ve(f)?c?G3:g0:pd,m;if(ln(i)&&(~i.indexOf("random(")&&(i=co(i)),i.charAt(1)==="="&&(m=wr(d,i)+(Tn(d)||0),(m||m===0)&&(i=m))),!h||d!==i||ju)return!isNaN(d*i)&&i!==""?(m=new Wn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?V3:_0,0,u),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!f&&!(e in t)&&Ql(e,i),U3.call(this,t,e,d,i,u,l||oi.stringFilter,c))},F3=function(t,e,n,i,r){if(Ve(t)&&(t=pa(t,r,e,n,i)),!ts(t)||t.style&&t.nodeType||Dn(t)||Xp(t))return ln(t)?pa(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=pa(t[a],r,e,n,i);return o},dd=function(t,e,n,i,r,o){var a,l,c,h;if(ii[t]&&(a=new ii[t]).init(r,a.rawVars?e[t]:F3(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Wn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==so))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},fd=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,m=t._dur,g=t._startAt,p=t._targets,_=t.parent,y=_&&_.data==="nested"?_.vars.targets:p,T=t._overwrite==="auto"&&!Qu,v=t.timeline,b=i.easeReverse||f,E,x,M,C,w,N,D,H,P,G,F,O,K;if(v&&(!d||!r)&&(r="none"),t._ease=br(r,ma.ease),t._rEase=b&&(br(b)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(H=p[0]?Ws(p[0]).harness:0,O=H&&i[H.prop],E=ql(i,sd),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!u?g.render(-1,!0):g.revert(h&&m?Hl:h3),g._lazy=0),o){if(Xs(t._startAt=$e.set(p,gi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return pi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(bn||!a&&!u)&&t._startAt.revert(Hl),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!g){if(e&&(a=!1),M=gi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ri(l),immediateRender:a,stagger:0,parent:_},E),O&&(M[H.prop]=O),Xs(t._startAt=$e.set(p,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(bn?t._startAt.revert(Hl):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Se,Se);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&ri(l)||l&&!m,x=0;x<p.length;x++){if(w=p[x],D=w._gsap||od(p)[x]._gsap,t._ptLookup[x]=G={},qu[D.id]&&Vs.length&&Yl(),F=y===p?x:y.indexOf(w),H&&(P=new H).init(w,O||E,t,F,y)!==!1&&(t._pt=C=new Wn(t._pt,w,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(k){G[k]=C}),P.priority&&(N=1)),!H||O)for(M in E)ii[M]&&(P=dd(M,E,t,F,w,y))?P.priority&&(N=1):G[M]=C=ud.call(t,w,M,"get",E[M],F,y,0,i.stringFilter);t._op&&t._op[x]&&t.kill(w,t._op[x]),T&&t._pt&&(Hs=t,Be.killTweensOf(w,G,t.globalTime(e)),K=!t.parent,Hs=0),t._pt&&l&&(qu[D.id]=1)}N&&_d(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,d&&e<=0&&v.render(Ri,!0,!0)},B3=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return ju=1,t.vars[e]="+=0",fd(t,a),ju=0,l?ga(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,f.e&&(f.e=We(n)+Tn(f.e)),f.b&&(f.b=h.s+Tn(f.b))},k3=function(t,e){var n=t[0]?Ws(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=ro({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},z3=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Dn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},pa=function(t,e,n,i,r){return Ve(t)?t.call(e,n,i,r):ln(t)&&~t.indexOf("random(")?co(t):t},$l=rd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",m0={};Vn($l+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return m0[s]=1});$l=$l.split(",");$e=(function(s){Vp(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:da(i))||this;var l=a.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,m=l.keyframes,g=l.defaults,p=l.scrollTrigger,_=i.parent||Be,y=(Dn(n)||Xp(n)?_s(n[0]):"length"in i)?[n]:Ci(n),T,v,b,E,x,M,C,w;if(a._targets=y.length?od(y):ga("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,m||d||Gl(c)||Gl(h)){i=a.vars;var N=i.easeReverse||i.yoyoEase;if(T=a.timeline=new In({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),T.kill(),T.parent=T._dp=ms(a),T._start=0,d||Gl(c)||Gl(h)){if(E=y.length,C=d&&r0(d),ts(d))for(x in d)~$l.indexOf(x)&&(w||(w={}),w[x]=d[x]);for(v=0;v<E;v++)b=ql(i,m0),b.stagger=0,N&&(b.easeReverse=N),w&&ro(b,w),M=y[v],b.duration=+pa(c,ms(a),v,M,y),b.delay=(+pa(h,ms(a),v,M,y)||0)-a._delay,!d&&E===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),T.to(M,b,C?C(v,M,y):0),T._ease=ce.none;T.duration()?c=h=0:a.timeline=0}else if(m){da(gi(T.vars.defaults,{ease:"none"})),T._ease=br(m.ease||i.ease||"none");var D=0,H,P,G;if(Dn(m))m.forEach(function(F){return T.to(y,F,">")}),T.duration();else{b={};for(x in m)x==="ease"||x==="easeEach"||z3(x,m[x],b,m.easeEach);for(x in b)for(H=b[x].sort(function(F,O){return F.t-O.t}),D=0,v=0;v<H.length;v++)P=H[v],G={ease:P.e,duration:(P.t-(v?H[v-1].t:0))/100*c},G[x]=P.v,T.to(y,G,D),D+=G.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return u===!0&&!Qu&&(Hs=ms(a),Be.killTweensOf(y),Hs=0),Qi(_,ms(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!m&&a._start===Fe(_._time)&&ri(f)&&g3(ms(a))&&_.data!=="nested")&&(a._tTime=-Se,a.render(Math.max(0,-h)||0)),p&&e0(ms(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Se&&!h?l:i<Se?0:i,d,u,m,g,p,_,y,T;if(!c)x3(this,i,r,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,T=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,r,o);if(d=Fe(f%g),f===l?(m=this._repeat,d=c):(p=Fe(f/g),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),_=this._yoyo&&m&1,_&&(d=c-d),p=oo(this._tTime,g),d===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(Fe(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(n0(this,h?i:d,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var b=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!p&&(pi(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;T&&T.render(i<0?i:T._dur*T._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Zu(this,i,r,o),pi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&pi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&Zu(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Xs(this,1),!r&&!(h&&!a)&&(f||a||_)&&(pi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){xa||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||fd(this,c),h=this._ease(c/this._dur),B3(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(nc(this,0),this.parent||Qp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ha(this):this.scrollTrigger&&this.scrollTrigger.kill(!!bn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Hs&&Hs.vars.overwrite!==!0)._first||ha(this),this.parent&&o!==this.timeline.totalDuration()&&ao(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ci(i):a,c=this._ptLookup,h=this._pt,f,d,u,m,g,p,_;if((!r||r==="all")&&p3(a,l))return r==="all"&&(this._pt=0),ha(this);for(f=this._op=this._op||[],r!=="all"&&(ln(r)&&(g={},Vn(r,function(y){return g[y]=1}),r=g),r=k3(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){d=c[_],r==="all"?(f[_]=r,m=d,u={}):(u=f[_]=f[_]||{},m=r);for(g in m)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&tc(this,p,"_pt"),delete d[g]),u!=="all"&&(u[g]=1)}return this._initted&&!this._pt&&h&&ha(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return fa(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return fa(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Be.killTweensOf(i,r,o)},t})(ya);gi($e.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vn("staggerTo,staggerFrom,staggerFromTo",function(s){$e[s]=function(){var t=new In,e=Ju.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});pd=function(t,e,n){return t[e]=n},g0=function(t,e,n){return t[e](n)},G3=function(t,e,n,i){return t[e](i.fp,n)},H3=function(t,e,n){return t.setAttribute(e,n)},ic=function(t,e){return Ve(t[e])?g0:jl(t[e])&&t.setAttribute?H3:pd},_0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},V3=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},md=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},gd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},W3=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},X3=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?tc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Y3=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},_d=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Wn=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||_0,this.d=l||this,this.set=c||pd,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Y3,this.m=n,this.mt=r,this.tween=i},s})();Vn(rd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return sd[s]=1});mi.TweenMax=mi.TweenLite=$e;mi.TimelineLite=mi.TimelineMax=In;Be=new In({sortChildren:!1,defaults:ma,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=cd;Tr=[],Wl={},q3=[],Hp=0,Z3=0,Vu=function(t){return(Wl[t]||q3).map(function(e){return e()})},va=function(){var t=Date.now(),e=[];t-Hp>2&&(Vu("matchMediaInit"),Tr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=ji.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Vu("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Hp=t,Vu("matchMedia"))},x0=(function(){function s(e,n){this.selector=n&&$u(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Z3++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ve(n)&&(r=i,i=n,n=Ve);var o=this,a=function(){var c=De,h=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=$u(r)),De=o,f=i.apply(o,arguments),Ve(f)&&o._r.push(f),De=c,o.selector=h,o.isReverted=!1,f};return o.last=a,n===Ve?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=De;De=null,n(this),De=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof $e&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof In?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof $e)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Tr.length;o--;)Tr[o].id===this.id&&Tr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(va):a.removeEventListener("change",va)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),J3=(function(){function s(e){this.contexts=[],this.scope=e,De&&De.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){ts(n)||(n={matches:n});var o=new x0(0,r||this.scope),a=o.conditions={},l,c,h;De&&!o.selector&&(o.selector=De.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=ji.matchMedia(n[c]),l&&(Tr.indexOf(o)<0&&Tr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(va):l.addEventListener("change",va),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Kl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return u0(i)})},timeline:function(t){return new In(t)},getTweensOf:function(t,e){return Be.getTweensOf(t,e)},getProperty:function(t,e,n,i){ln(t)&&(t=Ci(t)[0]);var r=Ws(t||{}).get,o=n?jp:Kp;return n==="native"&&(n=""),t&&(e?o((ii[e]&&ii[e].get||r)(t,e,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ci(t),t.length>1){var i=t.map(function(h){return Nn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var f=r;f--;)i[f](h)}}t=t[0]||{};var o=ii[e],a=Ws(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var f=new o;so._pt=0,f.init(t,n?h+n:h,so,0,[t]),f.render(1,f),so._pt&&gd(1,so)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=Nn.to(t,gi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Be.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=br(t.ease,ma.ease)),Fp(ma,t||{})},config:function(t){return Fp(oi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!mi[a]&&ga(e+" effect requires "+a+" plugin.")}),ku[e]=function(a,l,c){return n(Ci(a),gi(l||{},r),c)},o&&(In.prototype[e]=function(a,l,c){return this.add(ku[e](a,ts(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ce[t]=br(e)},parseEase:function(t,e){return arguments.length?br(t,e):ce},getById:function(t){return Be.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new In(t),i,r;for(n.smoothChildTiming=ri(t.smoothChildTiming),Be.remove(n),n._dp=0,n._time=n._tTime=Be._time,i=Be._first;i;)r=i._next,(e||!(!i._dur&&i instanceof $e&&i.vars.onComplete===i._targets[0]))&&Qi(n,i,i._start-i._delay),i=r;return Qi(Be,n,0),n},context:function(t,e){return t?new x0(t,e):De},matchMedia:function(t){return new J3(t)},matchMediaRefresh:function(){return Tr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||va()},addEventListener:function(t,e){var n=Wl[t]||(Wl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Wl[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:E3,wrapYoyo:w3,distribute:r0,random:a0,snap:o0,normalize:T3,getUnit:Tn,clamp:L3,splitColor:d0,toArray:Ci,selector:$u,mapRange:c0,pipe:S3,unitize:b3,interpolate:A3,shuffle:s0},install:qp,effects:ku,ticker:si,updateRoot:In.updateRoot,plugins:ii,globalTimeline:Be,core:{PropTween:Wn,globals:Zp,Tween:$e,Timeline:In,Animation:ya,getCache:Ws,_removeLinkedListItem:tc,reverting:function(){return bn},context:function(t){return t&&De&&(De.data.push(t),t._ctx=De),De},suppressOverwrites:function(t){return Qu=t}}};Vn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Kl[s]=$e[s]});si.add(In.updateRoot);so=Kl.to({},{duration:0});$3=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},K3=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=$3(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Wu=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(ln(r)&&(l={},Vn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}K3(a,r)}}}},Nn=Kl.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)bn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Wu("roundProps",Ku),Wu("modifiers"),Wu("snap",o0))||Kl;$e.version=In.version=Nn.version="3.15.1";Yp=1;td()&&lo();j3=ce.Power0,Q3=ce.Power1,t1=ce.Power2,e1=ce.Power3,n1=ce.Power4,i1=ce.Linear,s1=ce.Quad,r1=ce.Cubic,o1=ce.Quart,a1=ce.Quint,l1=ce.Strong,c1=ce.Elastic,h1=ce.Back,u1=ce.SteppedEase,d1=ce.Bounce,f1=ce.Sine,p1=ce.Expo,m1=ce.Circ});var y0,qs,uo,bd,Ir,g1,v0,Td,_1,ys,Pr,fo,ho,L0,Ed,x1,y1,es,vd,v1,L1,M1,S1,R0,C0,b1,T1,E1,w1,A1,R1,ke,ai,C1,P0,P1,I0,D0,Ld,_i,M0,po,Md,S0,b0,N0,O0,Js,Zs,T0,I1,$s,xs,D1,E0,N1,O1,sc,Sa,U0,F0,w0,wd,Sd,ba,rc,yd,U1,Rr,Ma,Cr,B0,F1,B1,A0,k1,Ad,k0=ni(()=>{xd();_1=function(){return typeof window<"u"},ys={},Pr=180/Math.PI,fo=Math.PI/180,ho=Math.atan2,L0=1e8,Ed=/([A-Z])/g,x1=/(left|right|width|margin|padding|x)/i,y1=/[\s,\(]\S/,es={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},vd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},v1=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},L1=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},M1=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},S1=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},R0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},C0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},b1=function(t,e,n){return t.style[e]=n},T1=function(t,e,n){return t.style.setProperty(e,n)},E1=function(t,e,n){return t._gsap[e]=n},w1=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},A1=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},R1=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},ke="transform",ai=ke+"Origin",C1=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in ys&&r){if(this.tfm=this.tfm||{},t!=="transform")t=es[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=xs(i,a)}):this.tfm[t]=o.x?o[t]:xs(i,t),t===ai&&(this.tfm.zOrigin=o.zOrigin);else return es.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(ke)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,e,"")),t=ke}(r||e)&&this.props.push(t,e,r[t])},P0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},P1=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Ed,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Td(),(!r||!r.isStart)&&!n[ke]&&(P0(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},I0=function(t,e){var n={target:t,props:[],revert:P1,save:C1};return t._gsap||Nn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Ld=function(t,e){var n=qs.createElementNS?qs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):qs.createElement(t);return n&&n.style?n:qs.createElement(t)},_i=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Ed,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,po(e)||e,1)||""},M0="O,Moz,ms,Ms,Webkit".split(","),po=function(t,e,n){var i=e||Ir,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(M0[o]+t in r););return o<0?null:(o===3?"ms":o>=0?M0[o]:"")+t},Md=function(){_1()&&window.document&&(y0=window,qs=y0.document,uo=qs.documentElement,Ir=Ld("div")||{style:{}},g1=Ld("div"),ke=po(ke),ai=ke+"Origin",Ir.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",D0=!!po("perspective"),Td=Nn.core.reverting,bd=1)},S0=function(t){var e=t.ownerSVGElement,n=Ld("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),uo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),uo.removeChild(n),r},b0=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},N0=function(t){var e,n;try{e=t.getBBox()}catch{e=S0(t),n=1}return e&&(e.width||e.height)||n||(e=S0(t)),e&&!e.width&&!e.x&&!e.y?{x:+b0(t,["x","cx","x1"])||0,y:+b0(t,["y","cy","y1"])||0,width:0,height:0}:e},O0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&N0(t))},Js=function(t,e){if(e){var n=t.style,i;e in ys&&e!==ai&&(e=ke),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Ed,"-$1").toLowerCase())):n.removeAttribute(e)}},Zs=function(t,e,n,i,r,o){var a=new Wn(t._pt,e,n,0,1,o?C0:R0);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},T0={deg:1,rad:1,turn:1},I1={grid:1,flex:1},$s=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Ir.style,l=x1.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",m,g,p,_;if(i===o||!r||T0[i]||T0[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),_=t.getCTM&&O0(t),(u||o==="%")&&(ys[e]||~e.indexOf("adius")))return m=_?t.getBBox()[l?"width":"height"]:t[h],We(u?r/m*f:r/100*m);if(a[l?"width":"height"]=f+(d?o:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===qs||!g.appendChild)&&(g=qs.body),p=g._gsap,p&&u&&p.width&&l&&p.time===si.time&&!p.uncache)return We(r/p.width*f);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=f+i,m=t[h],y?t.style[e]=y:Js(t,e)}else(u||o==="%")&&!I1[_i(g,"display")]&&(a.position=_i(t,"position")),g===t&&(a.position="static"),g.appendChild(Ir),m=Ir[h],g.removeChild(Ir),a.position="absolute";return l&&u&&(p=Ws(g),p.time=si.time,p.width=g[h]),We(d?m*r/f:m&&r?f/m*r:0)},xs=function(t,e,n,i){var r;return bd||Md(),e in es&&e!=="transform"&&(e=es[e],~e.indexOf(",")&&(e=e.split(",")[0])),ys[e]&&e!=="transform"?(r=ba(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:rc(_i(t,ai))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=sc[e]&&sc[e](t,e,n)||_i(t,e)||ad(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?$s(t,e,r,n)+n:r},D1=function(t,e,n,i){if(!n||n==="none"){var r=po(e,t,1),o=r&&_i(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=_i(t,"borderTopColor"))}var a=new Wn(this._pt,t.style,e,0,1,md),l=0,c=0,h,f,d,u,m,g,p,_,y,T,v,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=_i(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=_i(t,e)||i,g?t.style[e]=g:Js(t,e)),h=[n,i],cd(h),n=h[0],i=h[1],d=n.match(Er)||[],b=i.match(Er)||[],b.length){for(;f=Er.exec(i);)p=f[0],y=i.substring(l,f.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),p!==(g=d[c++]||"")&&(u=parseFloat(g)||0,v=g.substr((u+"").length),p.charAt(1)==="="&&(p=wr(u,p)+v),_=parseFloat(p),T=p.substr((_+"").length),l=Er.lastIndex-T.length,T||(T=T||oi.units[e]||v,l===i.length&&(i+=T,a.e+=T)),v!==T&&(u=$s(t,e,g,T)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:_-u,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?C0:R0;return nd.test(i)&&(a.e=0),this._pt=a,a},E0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},N1=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=E0[n]||n,e[1]=E0[i]||i,e.join(" ")},O1=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],ys[a]&&(l=1,a=a==="transformOrigin"?ai:ke),Js(n,a);l&&(Js(n,ke),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ba(n,1),o.uncache=1,P0(i)))}},sc={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Wn(t._pt,e,n,0,0,O1);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Sa=[1,0,0,1,0,0],U0={},F0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},w0=function(t){var e=_i(t,ke);return F0(e)?Sa:e.substr(7).match(ed).map(We)},wd=function(t,e){var n=t._gsap||Ws(t),i=t.style,r=w0(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Sa:r):(r===Sa&&!t.offsetParent&&t!==uo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,uo.appendChild(t)),r=w0(t),l?i.display=l:Js(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):uo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Sd=function(t,e,n,i,r,o){var a=t._gsap,l=r||wd(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],m=l[1],g=l[2],p=l[3],_=l[4],y=l[5],T=e.split(" "),v=parseFloat(T[0])||0,b=parseFloat(T[1])||0,E,x,M,C;n?l!==Sa&&(x=u*p-m*g)&&(M=v*(p/x)+b*(-g/x)+(g*y-p*_)/x,C=v*(-m/x)+b*(u/x)-(u*y-m*_)/x,v=M,b=C):(E=N0(t),v=E.x+(~T[0].indexOf("%")?v/100*E.width:v),b=E.y+(~(T[1]||T[0]).indexOf("%")?b/100*E.height:b)),i||i!==!1&&a.smooth?(_=v-c,y=b-h,a.xOffset=f+(_*u+y*g)-_,a.yOffset=d+(_*m+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=b,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ai]="0px 0px",o&&(Zs(o,a,"xOrigin",c,v),Zs(o,a,"yOrigin",h,b),Zs(o,a,"xOffset",f,a.xOffset),Zs(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+b)},ba=function(t,e){var n=t._gsap||new hd(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=_i(t,ai)||"0",h,f,d,u,m,g,p,_,y,T,v,b,E,x,M,C,w,N,D,H,P,G,F,O,K,k,R,$,rt,Rt,q,lt;return h=f=d=g=p=_=y=T=v=0,u=m=1,n.svg=!!(t.getCTM&&O0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ke]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ke]!=="none"?l[ke]:"")),i.scale=i.rotate=i.translate="none"),x=wd(t,n.svg),n.svg&&(n.uncache?(K=t.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),Sd(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,E=n.yOrigin||0,x!==Sa&&(N=x[0],D=x[1],H=x[2],P=x[3],h=G=x[4],f=F=x[5],x.length===6?(u=Math.sqrt(N*N+D*D),m=Math.sqrt(P*P+H*H),g=N||D?ho(D,N)*Pr:0,y=H||P?ho(H,P)*Pr+g:0,y&&(m*=Math.abs(Math.cos(y*fo))),n.svg&&(h-=b-(b*N+E*H),f-=E-(b*D+E*P))):(lt=x[6],Rt=x[7],R=x[8],$=x[9],rt=x[10],q=x[11],h=x[12],f=x[13],d=x[14],M=ho(lt,rt),p=M*Pr,M&&(C=Math.cos(-M),w=Math.sin(-M),O=G*C+R*w,K=F*C+$*w,k=lt*C+rt*w,R=G*-w+R*C,$=F*-w+$*C,rt=lt*-w+rt*C,q=Rt*-w+q*C,G=O,F=K,lt=k),M=ho(-H,rt),_=M*Pr,M&&(C=Math.cos(-M),w=Math.sin(-M),O=N*C-R*w,K=D*C-$*w,k=H*C-rt*w,q=P*w+q*C,N=O,D=K,H=k),M=ho(D,N),g=M*Pr,M&&(C=Math.cos(M),w=Math.sin(M),O=N*C+D*w,K=G*C+F*w,D=D*C-N*w,F=F*C-G*w,N=O,G=K),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,_=180-_),u=We(Math.sqrt(N*N+D*D+H*H)),m=We(Math.sqrt(F*F+lt*lt)),M=ho(G,F),y=Math.abs(M)>2e-4?M*Pr:0,v=q?1/(q<0?-q:q):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!F0(_i(t,ke)),O&&t.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(u*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=We(u),n.scaleY=We(m),n.rotation=We(g)+a,n.rotationX=We(p)+a,n.rotationY=We(_)+a,n.skewX=y+a,n.skewY=T+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ai]=rc(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?F1:D0?B0:U1,n.uncache=0,n},rc=function(t){return(t=t.split(" "))[0]+" "+t[1]},yd=function(t,e,n){var i=Tn(e);return We(parseFloat(e)+parseFloat($s(t,"x",n+"px",i)))+i},U1=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,B0(t,e)},Rr="0deg",Ma="0px",Cr=") ",B0=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,m=n.scaleX,g=n.scaleY,p=n.transformPerspective,_=n.force3D,y=n.target,T=n.zOrigin,v="",b=_==="auto"&&t&&t!==1||_===!0;if(T&&(f!==Rr||h!==Rr)){var E=parseFloat(h)*fo,x=Math.sin(E),M=Math.cos(E),C;E=parseFloat(f)*fo,C=Math.cos(E),o=yd(y,o,x*C*-T),a=yd(y,a,-Math.sin(E)*-T),l=yd(y,l,M*C*-T+T)}p!==Ma&&(v+="perspective("+p+Cr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(b||o!==Ma||a!==Ma||l!==Ma)&&(v+=l!==Ma||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Cr),c!==Rr&&(v+="rotate("+c+Cr),h!==Rr&&(v+="rotateY("+h+Cr),f!==Rr&&(v+="rotateX("+f+Cr),(d!==Rr||u!==Rr)&&(v+="skew("+d+", "+u+Cr),(m!==1||g!==1)&&(v+="scale("+m+", "+g+Cr),y.style[ke]=v||"translate(0, 0)"},F1=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,m=n.xOrigin,g=n.yOrigin,p=n.xOffset,_=n.yOffset,y=n.forceCSS,T=parseFloat(o),v=parseFloat(a),b,E,x,M,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=fo,c*=fo,b=Math.cos(l)*f,E=Math.sin(l)*f,x=Math.sin(l-c)*-d,M=Math.cos(l-c)*d,c&&(h*=fo,C=Math.tan(c-h),C=Math.sqrt(1+C*C),x*=C,M*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),b*=C,E*=C)),b=We(b),E=We(E),x=We(x),M=We(M)):(b=f,M=d,E=x=0),(T&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(T=$s(u,"x",o,"px"),v=$s(u,"y",a,"px")),(m||g||p||_)&&(T=We(T+m-(m*b+g*x)+p),v=We(v+g-(m*E+g*M)+_)),(i||r)&&(C=u.getBBox(),T=We(T+i/100*C.width),v=We(v+r/100*C.height)),C="matrix("+b+","+E+","+x+","+M+","+T+","+v+")",u.setAttribute("transform",C),y&&(u.style[ke]=C)},B1=function(t,e,n,i,r){var o=360,a=ln(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Pr:1),c=l-i,h=i+c+"deg",f,d;return a&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*L0)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*L0)%o-~~(c/o)*o)),t._pt=d=new Wn(t._pt,e,n,i,c,v1),d.e=h,d.u="deg",t._props.push(n),d},A0=function(t,e){for(var n in e)t[n]=e[n];return t},k1=function(t,e,n){var i=A0({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,f,d,u,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[ke]=e,a=ba(n,1),Js(n,ke),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ke],o[ke]=e,a=ba(n,1),o[ke]=c);for(l in ys)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=Tn(c),m=Tn(h),f=u!==m?$s(n,l,c,m):parseFloat(c),d=parseFloat(h),t._pt=new Wn(t._pt,a,l,f,d-f,vd),t._pt.u=m||0,t._props.push(l));A0(a,i)};Vn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});sc[t>1?"border"+s:s]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(m){return xs(a,m,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(m,g){return u[m]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,u,f)}});Ad={name:"css",register:Md,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,f,d,u,m,g,p,_,y,T,v,b,E,x,M,C;bd||Md(),this.styles=this.styles||I0(t),M=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(ii[g]&&dd(g,e,n,i,t,r)))){if(u=typeof h,m=sc[g],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=co(h)),m)m(this,t,g,h,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",gs.lastIndex=0,gs.test(c)||(p=Tn(c),_=Tn(h),_?p!==_&&(c=$s(t,g,c,_)+_):p&&(h+=p)),this.add(a,"setProperty",c,h,i,r,0,0,g),o.push(g),M.push(g,0,a[g]);else if(u!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,r):l[g],ln(c)&&~c.indexOf("random(")&&(c=co(c)),Tn(c+"")||c==="auto"||(c+=oi.units[g]||Tn(xs(t,g))||""),(c+"").charAt(1)==="="&&(c=xs(t,g))):c=xs(t,g),d=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),f=parseFloat(h),g in es&&(g==="autoAlpha"&&(d===1&&xs(t,"visibility")==="hidden"&&f&&(d=0),M.push("visibility",0,a.visibility),Zs(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=es[g],~g.indexOf(",")&&(g=g.split(",")[0]))),T=g in ys,T){if(this.styles.save(g),C=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=_i(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=h,h=_i(t,"perspective"),w?t.style.perspective=w:Js(t,"perspective")}f=parseFloat(h)}if(v||(b=t._gsap,b.renderTransform&&!e.parseTransform||ba(t,e.parseTransform),E=e.smoothOrigin!==!1&&b.smooth,v=this._pt=new Wn(this._pt,a,ke,0,1,b.renderTransform,b,0,-1),v.dep=1),g==="scale")this._pt=new Wn(this._pt,b,"scaleY",b.scaleY,(y?wr(b.scaleY,y+f):f)-b.scaleY||0,vd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(ai,0,a[ai]),h=N1(h),b.svg?Sd(t,h,0,E,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==b.zOrigin&&Zs(this,b,"zOrigin",b.zOrigin,_),Zs(this,a,g,rc(c),rc(h)));continue}else if(g==="svgOrigin"){Sd(t,h,1,E,0,this);continue}else if(g in U0){B1(this,b,g,d,y?wr(d,y+h):h);continue}else if(g==="smoothOrigin"){Zs(this,b,"smooth",b.smooth,h);continue}else if(g==="force3D"){b[g]=h;continue}else if(g==="transform"){k1(this,h,t);continue}}else g in a||(g=po(g)||g);if(T||(f||f===0)&&(d||d===0)&&!y1.test(h)&&g in a)p=(c+"").substr((d+"").length),f||(f=0),_=Tn(h)||(g in oi.units?oi.units[g]:p),p!==_&&(d=$s(t,g,c,_)),this._pt=new Wn(this._pt,T?b:a,g,d,(y?wr(d,y+f):f)-d,!T&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?S1:vd),this._pt.u=_||0,T&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=M1):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=L1);else if(g in a)D1.call(this,t,g,c,y?y+h:h);else if(g in t)this.add(t,g,c||t[g],y?y+h:h,i,r);else if(g!=="parseTransform"){Ql(g,h);continue}T||(g in a?M.push(g,0,a[g]):typeof t[g]=="function"?M.push(g,2,t[g]()):M.push(g,1,c||t[g])),o.push(g)}}x&&_d(this)},render:function(t,e){if(e.tween._time||!Td())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:xs,aliases:es,getSetter:function(t,e,n){var i=es[e];return i&&i.indexOf(",")<0&&(e=i),e in ys&&e!==ai&&(t._gsap.x||xs(t,"x"))?n&&v0===n?e==="scale"?w1:E1:(v0=n||{})&&(e==="scale"?A1:R1):t.style&&!jl(t.style[e])?b1:~e.indexOf("-")?T1:ic(t,e)},core:{_removeProperty:Js,_getMatrix:wd}};Nn.utils.checkPrefix=po;Nn.core.getStyleSaver=I0;(function(s,t,e,n){var i=Vn(s+","+t+","+e,function(r){ys[r]=1});Vn(t,function(r){oi.units[r]="deg",U0[r]=1}),es[i[13]]=s+","+t,Vn(n,function(r){var o=r.split(":");es[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){oi.units[s]="px"});Nn.registerPlugin(Ad)});var Xe,vb,oc=ni(()=>{xd();k0();Xe=Nn.registerPlugin(Ad)||Nn,vb=Xe.core.Tween});function z0(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function z1(s,t,e){return t&&z0(s.prototype,t),e&&z0(s,e),s}var En,cc,G1,li,Ks,js,go,H0,Dr,_o,V0,vs,Gi,W0,X0,Y0,mo,jt,Hi,Ea,Rd,H1,Ms,wa,Yn,Xn,ac,lc,Cd,hc,On,en,qn,V1,Ls,uc,Ta,G0,q0,Z0,Ye,J0=ni(()=>{X0=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},Y0=1,mo=[],jt=[],Hi=[],Ea=Date.now,Rd=function(t,e){return e},H1=function(){var t=_o.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,jt),i.push.apply(i,Hi),jt=n,Hi=i,Rd=function(o,a){return e[o](a)}},Ms=function(t,e){return~Hi.indexOf(t)&&Hi[Hi.indexOf(t)+1][e]},wa=function(t){return!!~V0.indexOf(t)},Yn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},Xn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},ac="scrollLeft",lc="scrollTop",Cd=function(){return vs&&vs.isPressed||jt.cache++},hc=function(t,e){var n=function i(r){if(r||r===0){Y0&&li.history.scrollRestoration!=="manual"&&(li.history.scrollRestoration="manual");var o=vs&&vs.isPressed;r=i.v=Math.round(r)||(vs&&vs.iOS?1:0),t(r),i.cacheID=jt.cache,o&&Rd("ss",r)}else(e||jt.cache!==i.cacheID||Rd("ref"))&&(i.cacheID=jt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},On={s:ac,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:hc(function(s){return arguments.length?li.scrollTo(s,en.sc()):li.pageXOffset||Ks[ac]||js[ac]||go[ac]||0})},en={s:lc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:hc(function(s){return arguments.length?li.scrollTo(On.sc(),s):li.pageYOffset||Ks[lc]||js[lc]||go[lc]||0})},qn=function(t,e){return(e&&e._ctx&&e._ctx.selector||En.utils.toArray)(t)[0]||(typeof t=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},V1=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Ls=function(t,e){var n=e.s,i=e.sc;wa(t)&&(t=Ks.scrollingElement||js);var r=jt.indexOf(t),o=i===en.sc?1:2;!~r&&(r=jt.push(t)-1),jt[r+o]||Yn(t,"scroll",Cd);var a=jt[r+o],l=a||(jt[r+o]=hc(Ms(t,n),!0)||(wa(t)?i:hc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=En.getProperty(t,"scrollBehavior")==="smooth"),l},uc=function(t,e,n){var i=t,r=t,o=Ea(),a=o,l=e||50,c=Math.max(500,l*3),h=function(m,g){var p=Ea();g||p-o>l?(r=i,i=m,a=o,o=p):n?i+=m:i=r+(m-r)/(p-a)*(o-a)},f=function(){r=i=n?0:i,a=o=0},d=function(m){var g=a,p=r,_=Ea();return(m||m===0)&&m!==i&&h(m),o===a||_-a>c?0:(i+(n?p:-p))/((n?_:o)-g)*1e3};return{update:h,reset:f,getVelocity:d}},Ta=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},G0=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},q0=function(){_o=En.core.globals().ScrollTrigger,_o&&_o.core&&H1()},Z0=function(t){return En=t||X0(),!cc&&En&&typeof document<"u"&&document.body&&(li=window,Ks=document,js=Ks.documentElement,go=Ks.body,V0=[li,Ks,js,go],G1=En.utils.clamp,W0=En.core.context||function(){},Dr="onpointerenter"in go?"pointer":"mouse",H0=Ye.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gi=Ye.eventTypes=("ontouchstart"in js?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in js?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Y0=0},500),cc=1),_o||q0(),cc};On.op=en;jt.cache=0;Ye=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){cc||Z0(En)||console.warn("Please gsap.registerPlugin(Observer)"),_o||q0();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,m=n.wheelSpeed,g=n.event,p=n.onDragStart,_=n.onDragEnd,y=n.onDrag,T=n.onPress,v=n.onRelease,b=n.onRight,E=n.onLeft,x=n.onUp,M=n.onDown,C=n.onChangeX,w=n.onChangeY,N=n.onChange,D=n.onToggleX,H=n.onToggleY,P=n.onHover,G=n.onHoverEnd,F=n.onMove,O=n.ignoreCheck,K=n.isNormalizer,k=n.onGestureStart,R=n.onGestureEnd,$=n.onWheel,rt=n.onEnable,Rt=n.onDisable,q=n.onClick,lt=n.scrollSpeed,xt=n.capture,bt=n.allowClicks,ot=n.lockAxis,Dt=n.onLockAxis;this.target=a=qn(a)||js,this.vars=n,u&&(u=En.utils.toArray(u)),i=i||1e-9,r=r||0,m=m||1,lt=lt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(li.getComputedStyle(go).lineHeight)||22);var he,Ct,Mt,St,Tt,Kt,Vt,Z=this,ie=0,Ke=0,be=n.passive||!h&&n.passive!==!1,le=Ls(a,On),ze=Ls(a,en),Je=le(),B=ze(),pe=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gi[0]==="pointerdown",ue=wa(a),Wt=a.ownerDocument||Ks,ft=[0,0,0],fe=[0,0,0],Ut=0,zt=function(){return Ut=Ea()},A=function(gt,st){return(Z.event=gt)&&u&&V1(gt.target,u)||st&&pe&&gt.pointerType!=="touch"||O&&O(gt,st)},L=function(){Z._vx.reset(),Z._vy.reset(),Ct.pause(),f&&f(Z)},W=function(){var gt=Z.deltaX=G0(ft),st=Z.deltaY=G0(fe),et=Math.abs(gt)>=i,yt=Math.abs(st)>=i;N&&(et||yt)&&N(Z,gt,st,ft,fe),et&&(b&&Z.deltaX>0&&b(Z),E&&Z.deltaX<0&&E(Z),C&&C(Z),D&&Z.deltaX<0!=ie<0&&D(Z),ie=Z.deltaX,ft[0]=ft[1]=ft[2]=0),yt&&(M&&Z.deltaY>0&&M(Z),x&&Z.deltaY<0&&x(Z),w&&w(Z),H&&Z.deltaY<0!=Ke<0&&H(Z),Ke=Z.deltaY,fe[0]=fe[1]=fe[2]=0),(St||Mt)&&(F&&F(Z),Mt&&(p&&Mt===1&&p(Z),y&&y(Z),Mt=0),St=!1),Kt&&!(Kt=!1)&&Dt&&Dt(Z),Tt&&($(Z),Tt=!1),he=0},at=function(gt,st,et){ft[et]+=gt,fe[et]+=st,Z._vx.update(gt),Z._vy.update(st),c?he||(he=requestAnimationFrame(W)):W()},it=function(gt,st){ot&&!Vt&&(Z.axis=Vt=Math.abs(gt)>Math.abs(st)?"x":"y",Kt=!0),Vt!=="y"&&(ft[2]+=gt,Z._vx.update(gt,!0)),Vt!=="x"&&(fe[2]+=st,Z._vy.update(st,!0)),c?he||(he=requestAnimationFrame(W)):W()},dt=function(gt){if(!A(gt,1)){gt=Ta(gt,h);var st=gt.clientX,et=gt.clientY,yt=st-Z.x,nt=et-Z.y,wt=Z.isDragging;Z.x=st,Z.y=et,(wt||(yt||nt)&&(Math.abs(Z.startX-st)>=r||Math.abs(Z.startY-et)>=r))&&(Mt||(Mt=wt?2:1),wt||(Z.isDragging=!0),it(yt,nt))}},_t=Z.onPress=function(ct){A(ct,1)||ct&&ct.button||(Z.axis=Vt=null,Ct.pause(),Z.isPressed=!0,ct=Ta(ct),ie=Ke=0,Z.startX=Z.x=ct.clientX,Z.startY=Z.y=ct.clientY,Z._vx.reset(),Z._vy.reset(),Yn(K?a:Wt,Gi[1],dt,be,!0),Z.deltaX=Z.deltaY=0,T&&T(Z))},X=Z.onRelease=function(ct){if(!A(ct,1)){Xn(K?a:Wt,Gi[1],dt,!0);var gt=!isNaN(Z.y-Z.startY),st=Z.isDragging,et=st&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),yt=Ta(ct);!et&&gt&&(Z._vx.reset(),Z._vy.reset(),h&&bt&&En.delayedCall(.08,function(){if(Ea()-Ut>300&&!ct.defaultPrevented){if(ct.target.click)ct.target.click();else if(Wt.createEvent){var nt=Wt.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,li,1,yt.screenX,yt.screenY,yt.clientX,yt.clientY,!1,!1,!1,!1,0,null),ct.target.dispatchEvent(nt)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,f&&st&&!K&&Ct.restart(!0),Mt&&W(),_&&st&&_(Z),v&&v(Z,et)}},tt=function(gt){return gt.touches&&gt.touches.length>1&&(Z.isGesturing=!0)&&k(gt,Z.isDragging)},ut=function(){return(Z.isGesturing=!1)||R(Z)},I=function(gt){if(!A(gt)){var st=le(),et=ze();at((st-Je)*lt,(et-B)*lt,1),Je=st,B=et,f&&Ct.restart(!0)}},Q=function(gt){if(!A(gt)){gt=Ta(gt,h),$&&(Tt=!0);var st=(gt.deltaMode===1?l:gt.deltaMode===2?li.innerHeight:1)*m;at(gt.deltaX*st,gt.deltaY*st,0),f&&!K&&Ct.restart(!0)}},j=function(gt){if(!A(gt)){var st=gt.clientX,et=gt.clientY,yt=st-Z.x,nt=et-Z.y;Z.x=st,Z.y=et,St=!0,f&&Ct.restart(!0),(yt||nt)&&it(yt,nt)}},pt=function(gt){Z.event=gt,P(Z)},ht=function(gt){Z.event=gt,G(Z)},mt=function(gt){return A(gt)||Ta(gt,h)&&q(Z)};Ct=Z._dc=En.delayedCall(d||.25,L).pause(),Z.deltaX=Z.deltaY=0,Z._vx=uc(0,50,!0),Z._vy=uc(0,50,!0),Z.scrollX=le,Z.scrollY=ze,Z.isDragging=Z.isGesturing=Z.isPressed=!1,W0(this),Z.enable=function(ct){return Z.isEnabled||(Yn(ue?Wt:a,"scroll",Cd),o.indexOf("scroll")>=0&&Yn(ue?Wt:a,"scroll",I,be,xt),o.indexOf("wheel")>=0&&Yn(a,"wheel",Q,be,xt),(o.indexOf("touch")>=0&&H0||o.indexOf("pointer")>=0)&&(Yn(a,Gi[0],_t,be,xt),Yn(Wt,Gi[2],X),Yn(Wt,Gi[3],X),bt&&Yn(a,"click",zt,!0,!0),q&&Yn(a,"click",mt),k&&Yn(Wt,"gesturestart",tt),R&&Yn(Wt,"gestureend",ut),P&&Yn(a,Dr+"enter",pt),G&&Yn(a,Dr+"leave",ht),F&&Yn(a,Dr+"move",j)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=St=Mt=!1,Z._vx.reset(),Z._vy.reset(),Je=le(),B=ze(),ct&&ct.type&&_t(ct),rt&&rt(Z)),Z},Z.disable=function(){Z.isEnabled&&(mo.filter(function(ct){return ct!==Z&&wa(ct.target)}).length||Xn(ue?Wt:a,"scroll",Cd),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),Xn(K?a:Wt,Gi[1],dt,!0)),Xn(ue?Wt:a,"scroll",I,xt),Xn(a,"wheel",Q,xt),Xn(a,Gi[0],_t,xt),Xn(Wt,Gi[2],X),Xn(Wt,Gi[3],X),Xn(a,"click",zt,!0),Xn(a,"click",mt),Xn(Wt,"gesturestart",tt),Xn(Wt,"gestureend",ut),Xn(a,Dr+"enter",pt),Xn(a,Dr+"leave",ht),Xn(a,Dr+"move",j),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Rt&&Rt(Z))},Z.kill=Z.revert=function(){Z.disable();var ct=mo.indexOf(Z);ct>=0&&mo.splice(ct,1),vs===Z&&(vs=0)},mo.push(Z),K&&wa(a)&&(vs=Z),Z.enable(g)},z1(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Ye.version="3.15.1";Ye.create=function(s){return new Ye(s)};Ye.register=Z0;Ye.getAll=function(){return mo.slice()};Ye.getById=function(s){return mo.filter(function(t){return t.vars.id===s})[0]};X0()&&En.registerPlugin(Ye)});var Pt,Lo,ee,Me,vi,ye,Wd,wc,za,Na,Ra,dc,Un,Cc,Fd,Jn,$0,K0,Mo,fm,Pd,pm,Zn,Bd,mm,gm,Qs,kd,Xd,So,Yd,tr,zd,Id,fc,Fn,Dd,Di,Ca,j0,Q0,W1,tm,em,ns,Pa,_m,xm,kr,ym,vm,X1,Y1,is,pc,yi,Bn,Ia,Nr,Aa,xo,yo,Lm,Mm,qd,Zd,Ur,Fr,Oa,Ua,Fa,Ba,nn,Pi,To,Jd,cn,Ii,q1,nm,Ss,Ac,Sm,Z1,$d,J1,mc,xn,_n,gc,im,_c,Rc,Mc,xc,Sc,te,Gd,Ga,sm,vo,Nd,Da,zr,$1,bm,Gr,xi,Tm,Em,Kd,wm,$n,Br,rm,K1,Am,om,Or,Hd,bc,ka,bs,Vd,Tc,j1,Od,Q1,bo,yc,tx,Ec,am,ex,lm,Rm,vc,cm,Jt,hm,Ud,Lc,nx,Cm,ix,um,dm,sx,Pm=ni(()=>{J0();fc=1,Fn=Date.now,Dd=Fn(),Di=0,Ca=0,j0=function(t,e,n){var i=yi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Q0=function(t,e){return e&&(!yi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},W1=function s(){return Ca&&requestAnimationFrame(s)},tm=function(){return Cc=1},em=function(){return Cc=0},ns=function(t){return t},Pa=function(t){return Math.round(t*1e5)/1e5||0},_m=function(){return typeof window<"u"},xm=function(){return Pt||_m()&&(Pt=window.gsap)&&Pt.registerPlugin&&Pt},kr=function(t){return!!~Wd.indexOf(t)},ym=function(t){return(t==="Height"?Yd:ee["inner"+t])||vi["client"+t]||ye["client"+t]},vm=function(t){return Ms(t,"getBoundingClientRect")||(kr(t)?function(){return Ec.width=ee.innerWidth,Ec.height=Yd,Ec}:function(){return Ss(t)})},X1=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Ms(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?ym(r):t["client"+r])||0}},Y1=function(t,e){return!e||~Hi.indexOf(t)?vm(t):function(){return Ec}},is=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Ms(t,n))?o()-vm(t)()[r]:kr(t)?(vi[n]||ye[n])-ym(i):t[n]-t["offset"+i])},pc=function(t,e){for(var n=0;n<Mo.length;n+=3)(!e||~e.indexOf(Mo[n+1]))&&t(Mo[n],Mo[n+1],Mo[n+2])},yi=function(t){return typeof t=="string"},Bn=function(t){return typeof t=="function"},Ia=function(t){return typeof t=="number"},Nr=function(t){return typeof t=="object"},Aa=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},xo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},yo=Math.abs,Lm="left",Mm="top",qd="right",Zd="bottom",Ur="width",Fr="height",Oa="Right",Ua="Left",Fa="Top",Ba="Bottom",nn="padding",Pi="margin",To="Width",Jd="Height",cn="px",Ii=function(t){return ee.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},q1=function(t){var e=Ii(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},nm=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ss=function(t,e){var n=e&&Ii(t)[Fd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Pt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ac=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Sm=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},Z1=function(t){return function(e){return Pt.utils.snap(Sm(t),e)}},$d=function(t){var e=Pt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},J1=function(t){return function(e,n){return $d(Sm(t))(e,n.direction)}},mc=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},xn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},_n=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},gc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},im={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},_c={toggleActions:"play",anticipatePin:0},Rc={top:0,left:0,center:.5,bottom:1,right:1},Mc=function(t,e){if(yi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Rc?Rc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},xc=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,f=r.fontSize,d=r.indent,u=r.fontWeight,m=Me.createElement("div"),g=kr(n)||Ms(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,_=g?ye:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,T=y?c:h,v="border-color:"+T+";font-size:"+f+";color:"+T+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(v+=(i===en?qd:Zd)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=y,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=v,m.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],Sc(m,0,i,y),m},Sc=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+To]=1,r["border"+a+To]=0,r[n.p]=e+"px",Pt.set(t,r)},te=[],Gd={},sm=function(){return Fn()-Di>34&&(Ga||(Ga=requestAnimationFrame(bs)))},vo=function(){(!Zn||!Zn.isPressed||Zn.startX>ye.clientWidth)&&(jt.cache++,Zn?Ga||(Ga=requestAnimationFrame(bs)):bs(),Di||Gr("scrollStart"),Di=Fn())},Nd=function(){gm=ee.innerWidth,mm=ee.innerHeight},Da=function(t){jt.cache++,(t===!0||!Un&&!pm&&!Me.fullscreenElement&&!Me.webkitFullscreenElement&&(!Bd||gm!==ee.innerWidth||Math.abs(ee.innerHeight-mm)>ee.innerHeight*.25))&&wc.restart(!0)},zr={},$1=[],bm=function s(){return _n(Jt,"scrollEnd",s)||Or(!0)},Gr=function(t){return zr[t]&&zr[t].map(function(e){return e()})||$1},xi=[],Tm=function(t){for(var e=0;e<xi.length;e+=5)(!t||xi[e+4]&&xi[e+4].query===t)&&(xi[e].style.cssText=xi[e+1],xi[e].getBBox&&xi[e].setAttribute("transform",xi[e+2]||""),xi[e+3].uncache=1)},Em=function(){jt.cache++,jt.forEach(function(t){return Bn(t)&&(t.rec=t())})},Kd=function(t,e){var n;for(Jn=0;Jn<te.length;Jn++)n=te[Jn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));tr=!0,e&&Tm(e),e||Gr("revert")},wm=function(t,e){jt.cache++,(e||!$n)&&jt.forEach(function(n){return Bn(n)&&n.cacheID++&&(n.rec=0)}),yi(t)&&(Xd=t,ee.history.scrollRestoration!==t&&(ee.history.scrollRestoration=t))},Br=0,K1=function(){if(rm!==Br){var t=rm=Br;requestAnimationFrame(function(){return t===Br&&Or(!0)})}},Am=function(){ye.appendChild(So),Yd=!Zn&&So.offsetHeight||ee.innerHeight,ye.removeChild(So)},om=function(t){return za(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Or=function(t,e){if(vi=Me.documentElement,ye=Me.body,Wd=[ee,Me,vi,ye],Di&&!t&&!tr){xn(Jt,"scrollEnd",bm);return}Am(),$n=Jt.isRefreshing=!0,tr||Em();var n=Gr("refreshInit");fm&&Jt.sort(),e||Kd(),jt.forEach(function(i){Bn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),te.slice(0).forEach(function(i){return i.refresh()}),tr=!1,te.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),zd=1,om(!0),te.forEach(function(i){var r=is(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),om(!1),zd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),jt.forEach(function(i){Bn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),wm(Xd,1),wc.pause(),Br++,$n=2,bs(2),te.forEach(function(i){return Bn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),$n=Jt.isRefreshing=!1,Gr("refresh")},Hd=0,bc=1,bs=function(t){if(t===2||!$n&&!tr){Jt.isUpdating=!0,ka&&ka.update(0);var e=te.length,n=Fn(),i=n-Dd>=50,r=e&&te[0].scroll();if(bc=Hd>r?-1:1,$n||(Hd=r),i&&(Di&&!Cc&&n-Di>200&&(Di=0,Gr("scrollEnd")),Ra=Dd,Dd=n),bc<0){for(Jn=e;Jn-- >0;)te[Jn]&&te[Jn].update(0,i);bc=1}else for(Jn=0;Jn<e;Jn++)te[Jn]&&te[Jn].update(0,i);Jt.isUpdating=!1}Ga=0},Vd=[Lm,Mm,Zd,qd,Pi+Ba,Pi+Oa,Pi+Fa,Pi+Ua,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Tc=Vd.concat([Ur,Fr,"boxSizing","max"+To,"max"+Jd,"position",Pi,nn,nn+Fa,nn+Oa,nn+Ba,nn+Ua]),j1=function(t,e,n){bo(n);var i=t._gsap;if(i.spacerIsNative)bo(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Od=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=Vd.length,o=e.style,a=t.style,l;r--;)l=Vd[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Zd]=a[qd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ur]=Ac(t,On)+cn,o[Fr]=Ac(t,en)+cn,o[nn]=a[Pi]=a[Mm]=a[Lm]="0",bo(i),a[Ur]=a["max"+To]=n[Ur],a[Fr]=a["max"+Jd]=n[Fr],a[nn]=n[nn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Q1=/([A-Z])/g,bo=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Pt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(Q1,"-$1").toLowerCase())}},yc=function(t){for(var e=Tc.length,n=t.style,i=[],r=0;r<e;r++)i.push(Tc[r],n[Tc[r]]);return i.t=t,i},tx=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Ec={left:0,top:0},am=function(t,e,n,i,r,o,a,l,c,h,f,d,u,m){Bn(t)&&(t=t(l)),yi(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Mc("0"+t.substr(3),n):0));var g=u?u.time():0,p,_,y;if(u&&u.seek(0),isNaN(t)||(t=+t),Ia(t))u&&(t=Pt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),a&&Sc(a,n,i,!0);else{Bn(e)&&(e=e(l));var T=(t||"0").split(" "),v,b,E,x;y=qn(e,l)||ye,v=Ss(y)||{},(!v||!v.left&&!v.top)&&Ii(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Ss(y),x?y.style.display=x:y.style.removeProperty("display")),b=Mc(T[0],v[i.d]),E=Mc(T[1]||"0",n),t=v[i.p]-c[i.p]-h+b+r-E,a&&Sc(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(m&&(l[m]=t||-.001,t<0&&(t=0)),o){var M=t+n,C=o._isStart;p="scroll"+i.d2,Sc(o,M,i,C&&M>20||!C&&(f?Math.max(ye[p],vi[p]):o.parentNode[p])<=M+1),f&&(c=Ss(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+cn))}return u&&y&&(p=Ss(y),u.seek(d),_=Ss(y),u._caScrollDist=p[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(g),u?t:Math.round(t)},ex=/(webkit|moz|length|cssText|inset)/i,lm=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===ye){t._stOrig=r.cssText,a=Ii(t);for(o in a)!+o&&!ex.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Pt.core.getCache(t).uncache=1,e.appendChild(t)}},Rm=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},vc=function(t,e,n){var i={};i[e.p]="+="+n,Pt.set(t,i)},cm=function(t,e){var n=Ls(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,m={};c=c||n();var g=Rm(n,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return g(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){jt.cache++,o.tween&&bs()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Pt.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},xn(t,"wheel",n.wheelHandler),Jt.isTouch&&xn(t,"touchmove",n.wheelHandler),r},Jt=(function(){function s(e,n){Lo||s.register(Pt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),kd(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ca){this.update=this.refresh=this.kill=ns;return}n=nm(yi(n)||Ia(n)||n.nodeType?{trigger:n}:n,_c);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,f=r.scrub,d=r.trigger,u=r.pin,m=r.pinSpacing,g=r.invalidateOnRefresh,p=r.anticipatePin,_=r.onScrubComplete,y=r.onSnapComplete,T=r.once,v=r.snap,b=r.pinReparent,E=r.pinSpacer,x=r.containerAnimation,M=r.fastScrollEnd,C=r.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:en,N=!f&&f!==0,D=qn(n.scroller||ee),H=Pt.core.getCache(D),P=kr(D),G=("pinType"in n?n.pinType:Ms(D,"pinType")||P&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=N&&n.toggleActions.split(" "),K="markers"in n?n.markers:_c.markers,k=P?0:parseFloat(Ii(D)["border"+w.p2+To])||0,R=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(R)},rt=X1(D,P,w),Rt=Y1(D,P),q=0,lt=0,xt=0,bt=Ls(D,w),ot,Dt,he,Ct,Mt,St,Tt,Kt,Vt,Z,ie,Ke,be,le,ze,Je,B,pe,ue,Wt,ft,fe,Ut,zt,A,L,W,at,it,dt,_t,X,tt,ut,I,Q,j,pt,ht;if(R._startClamp=R._endClamp=!1,R._dir=w,p*=45,R.scroller=D,R.scroll=x?x.time.bind(x):bt,Ct=bt(),tr&&bt.rec==null&&(bt.rec=Ct),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(fm=1,n.refreshPriority===-9999&&(ka=R)),H.tweenScroll=H.tweenScroll||{top:cm(D,en),left:cm(D,On)},R.tweenTo=ot=H.tweenScroll[w.p],R.scrubDuration=function(et){tt=Ia(et)&&et,tt?X?X.duration(et):X=Pt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:tt,paused:!0,onComplete:function(){return _&&_(R)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(f),dt=0,l||(l=i.vars.id)),v&&((!Nr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in ye.style&&Pt.set(P?[ye,vi]:D,{scrollBehavior:"auto"}),jt.forEach(function(et){return Bn(et)&&et.target===(P?Me.scrollingElement||vi:D)&&(et.smooth=!1)}),he=Bn(v.snapTo)?v.snapTo:v.snapTo==="labels"?Z1(i):v.snapTo==="labelsDirectional"?J1(i):v.directional!==!1?function(et,yt){return $d(v.snapTo)(et,Fn()-lt<500?0:yt.direction)}:Pt.utils.snap(v.snapTo),ut=v.duration||{min:.1,max:2},ut=Nr(ut)?Na(ut.min,ut.max):Na(ut,ut),I=Pt.delayedCall(v.delay||tt/2||.1,function(){var et=bt(),yt=Fn()-lt<500,nt=ot.tween;if((yt||Math.abs(R.getVelocity())<10)&&!nt&&!Cc&&q!==et){var wt=(et-St)/le,se=i&&!N?i.totalProgress():wt,qt=yt?0:(se-_t)/(Fn()-Ra)*1e3||0,Pe=Pt.utils.clamp(-wt,1-wt,yo(qt/2)*qt/.185),je=wt+(v.inertia===!1?0:Pe),Ie,Te,xe=v,rn=xe.onStart,Ee=xe.onInterrupt,Rn=xe.onComplete;if(Ie=he(je,R),Ia(Ie)||(Ie=je),Te=Math.max(0,Math.round(St+Ie*le)),et<=Tt&&et>=St&&Te!==et){if(nt&&!nt._initted&&nt.data<=yo(Te-et))return;v.inertia===!1&&(Pe=Ie-wt),ot(Te,{duration:ut(yo(Math.max(yo(je-se),yo(Ie-se))*.185/qt/.05||0)),ease:v.ease||"power3",data:yo(Te-et),onInterrupt:function(){return I.restart(!0)&&Ee&&xo(R,Ee)},onComplete:function(){R.update(),q=bt(),i&&!N&&(X?X.resetTo("totalProgress",Ie,i._tTime/i._tDur):i.progress(Ie)),dt=_t=i&&!N?i.totalProgress():R.progress,y&&y(R),Rn&&xo(R,Rn)}},et,Pe*le,Te-et-Pe*le),rn&&xo(R,rn,ot.tween)}}else R.isActive&&q!==et&&I.restart(!0)}).pause()),l&&(Gd[l]=R),d=R.trigger=qn(d||u!==!0&&u),ht=d&&d._gsap&&d._gsap.stRevert,ht&&(ht=ht(R)),u=u===!0?d:qn(u),yi(a)&&(a={targets:d,className:a}),u&&(m===!1||m===Pi||(m=!m&&u.parentNode&&u.parentNode.style&&Ii(u.parentNode).display==="flex"?!1:nn),R.pin=u,Dt=Pt.core.getCache(u),Dt.spacer?ze=Dt.pinState:(E&&(E=qn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Dt.spacerIsNative=!!E,E&&(Dt.spacerState=yc(E))),Dt.spacer=pe=E||Me.createElement("div"),pe.classList.add("pin-spacer"),l&&pe.classList.add("pin-spacer-"+l),Dt.pinState=ze=yc(u)),n.force3D!==!1&&Pt.set(u,{force3D:!0}),R.spacer=pe=Dt.spacer,it=Ii(u),zt=it[m+w.os2],Wt=Pt.getProperty(u),ft=Pt.quickSetter(u,w.a,cn),Od(u,pe,it),B=yc(u)),K){Ke=Nr(K)?nm(K,im):im,Z=xc("scroller-start",l,D,w,Ke,0),ie=xc("scroller-end",l,D,w,Ke,0,Z),ue=Z["offset"+w.op.d2];var mt=qn(Ms(D,"content")||D);Kt=this.markerStart=xc("start",l,mt,w,Ke,ue,0,x),Vt=this.markerEnd=xc("end",l,mt,w,Ke,ue,0,x),x&&(pt=Pt.quickSetter([Kt,Vt],w.a,cn)),!G&&!(Hi.length&&Ms(D,"fixedMarkers")===!0)&&(q1(P?ye:D),Pt.set([Z,ie],{force3D:!0}),L=Pt.quickSetter(Z,w.a,cn),at=Pt.quickSetter(ie,w.a,cn))}if(x){var ct=x.vars.onUpdate,gt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){R.update(0,0,1),ct&&ct.apply(x,gt||[])})}if(R.previous=function(){return te[te.indexOf(R)-1]},R.next=function(){return te[te.indexOf(R)+1]},R.revert=function(et,yt){if(!yt)return R.kill(!0);var nt=et!==!1||!R.enabled,wt=Un;nt!==R.isReverted&&(nt&&(Q=Math.max(bt(),R.scroll.rec||0),xt=R.progress,j=i&&i.progress()),Kt&&[Kt,Vt,Z,ie].forEach(function(se){return se.style.display=nt?"none":"block"}),nt&&(Un=R,R.update(nt)),u&&(!b||!R.isActive)&&(nt?j1(u,pe,ze):Od(u,pe,Ii(u),A)),nt||R.update(nt),Un=wt,R.isReverted=nt)},R.refresh=function(et,yt,nt,wt){if(!((Un||!R.enabled)&&!yt)){if(u&&et&&Di){xn(s,"scrollEnd",bm);return}!$n&&$&&$(R),Un=R,ot.tween&&!nt&&(ot.tween.kill(),ot.tween=0),X&&X.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var se=rt(),qt=Rt(),Pe=x?x.duration():is(D,w),je=le<=.01||!le,Ie=0,Te=wt||0,xe=Nr(nt)?nt.end:n.end,rn=n.endTrigger||d,Ee=Nr(nt)?nt.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),Rn=R.pinnedContainer=n.pinnedContainer&&qn(n.pinnedContainer,R),di=d&&Math.max(0,te.indexOf(R))||0,Ge=di,Qe,on,fi,io,an,He,wi,ca,kl,zs,S,U,J;for(K&&Nr(nt)&&(U=Pt.getProperty(Z,w.p),J=Pt.getProperty(ie,w.p));Ge-- >0;)He=te[Ge],He.end||He.refresh(0,1)||(Un=R),wi=He.pin,wi&&(wi===d||wi===u||wi===Rn)&&!He.isReverted&&(zs||(zs=[]),zs.unshift(He),He.revert(!0,!0)),He!==te[Ge]&&(di--,Ge--);for(Bn(Ee)&&(Ee=Ee(R)),Ee=j0(Ee,"start",R),St=am(Ee,d,se,w,bt(),Kt,Z,R,qt,k,G,Pe,x,R._startClamp&&"_startClamp")||(u?-.001:0),Bn(xe)&&(xe=xe(R)),yi(xe)&&!xe.indexOf("+=")&&(~xe.indexOf(" ")?xe=(yi(Ee)?Ee.split(" ")[0]:"")+xe:(Ie=Mc(xe.substr(2),se),xe=yi(Ee)?Ee:(x?Pt.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,St):St)+Ie,rn=d)),xe=j0(xe,"end",R),Tt=Math.max(St,am(xe||(rn?"100% 0":Pe),rn,se,w,bt()+Ie,Vt,ie,R,qt,k,G,Pe,x,R._endClamp&&"_endClamp"))||-.001,Ie=0,Ge=di;Ge--;)He=te[Ge]||{},wi=He.pin,wi&&He.start-He._pinPush<=St&&!x&&He.end>0&&(Qe=He.end-(R._startClamp?Math.max(0,He.start):He.start),(wi===d&&He.start-He._pinPush<St||wi===Rn)&&isNaN(Ee)&&(Ie+=Qe*(1-He.progress)),wi===u&&(Te+=Qe));if(St+=Ie,Tt+=Ie,R._startClamp&&(R._startClamp+=Ie),R._endClamp&&!$n&&(R._endClamp=Tt||-.001,Tt=Math.min(Tt,is(D,w))),le=Tt-St||(St-=.01)&&.001,je&&(xt=Pt.utils.clamp(0,1,Pt.utils.normalize(St,Tt,Q))),R._pinPush=Te,Kt&&Ie&&(Qe={},Qe[w.a]="+="+Ie,Rn&&(Qe[w.p]="-="+bt()),Pt.set([Kt,Vt],Qe)),u&&!(zd&&R.end>=is(D,w)))Qe=Ii(u),io=w===en,fi=bt(),fe=parseFloat(Wt(w.a))+Te,!Pe&&Tt>1&&(S=(P?Me.scrollingElement||vi:D).style,S={style:S,value:S["overflow"+w.a.toUpperCase()]},P&&Ii(ye)["overflow"+w.a.toUpperCase()]!=="scroll"&&(S.style["overflow"+w.a.toUpperCase()]="scroll")),Od(u,pe,Qe),B=yc(u),on=Ss(u,!0),ca=G&&Ls(D,io?On:en)(),m?(A=[m+w.os2,le+Te+cn],A.t=pe,Ge=m===nn?Ac(u,w)+le+Te:0,Ge&&(A.push(w.d,Ge+cn),pe.style.flexBasis!=="auto"&&(pe.style.flexBasis=Ge+cn)),bo(A),Rn&&te.forEach(function(V){V.pin===Rn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),G&&bt(Q)):(Ge=Ac(u,w),Ge&&pe.style.flexBasis!=="auto"&&(pe.style.flexBasis=Ge+cn)),G&&(an={top:on.top+(io?fi-St:ca)+cn,left:on.left+(io?ca:fi-St)+cn,boxSizing:"border-box",position:"fixed"},an[Ur]=an["max"+To]=Math.ceil(on.width)+cn,an[Fr]=an["max"+Jd]=Math.ceil(on.height)+cn,an[Pi]=an[Pi+Fa]=an[Pi+Oa]=an[Pi+Ba]=an[Pi+Ua]="0",an[nn]=Qe[nn],an[nn+Fa]=Qe[nn+Fa],an[nn+Oa]=Qe[nn+Oa],an[nn+Ba]=Qe[nn+Ba],an[nn+Ua]=Qe[nn+Ua],Je=tx(ze,an,b),$n&&bt(0)),i?(kl=i._initted,Pd(1),i.render(i.duration(),!0,!0),Ut=Wt(w.a)-fe+le+Te,W=Math.abs(le-Ut)>1,G&&W&&Je.splice(Je.length-2,2),i.render(0,!0,!0),kl||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Pd(0)):Ut=le,S&&(S.value?S.style["overflow"+w.a.toUpperCase()]=S.value:S.style.removeProperty("overflow-"+w.a));else if(d&&bt()&&!x)for(on=d.parentNode;on&&on!==ye;)on._pinOffset&&(St-=on._pinOffset,Tt-=on._pinOffset),on=on.parentNode;zs&&zs.forEach(function(V){return V.revert(!1,!0)}),R.start=St,R.end=Tt,Ct=Mt=$n?Q:bt(),!x&&!$n&&!tr&&(Ct<Q&&bt(Q),R.scroll.rec=0),R.revert(!1,!0),lt=Fn(),I&&(q=-1,I.restart(!0)),Un=0,i&&N&&(i._initted||j)&&i.progress()!==j&&i.progress(j||0,!0).render(i.time(),!0,!0),(je||xt!==R.progress||x||g||i&&!i._initted)&&(i&&!N&&(i._initted||xt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&St<-.001&&!xt?Pt.utils.normalize(St,Tt,0):xt,!0),R.progress=je||(Ct-St)/le===xt?0:xt),u&&m&&(pe._pinOffset=Math.round(R.progress*Ut)),X&&X.invalidate(),isNaN(U)||(U-=Pt.getProperty(Z,w.p),J-=Pt.getProperty(ie,w.p),vc(Z,w,U),vc(Kt,w,U-(wt||0)),vc(ie,w,J),vc(Vt,w,J-(wt||0))),je&&!$n&&R.update(),h&&!$n&&!be&&(be=!0,h(R),be=!1)}},R.getVelocity=function(){return(bt()-Mt)/(Fn()-Ra)*1e3||0},R.endAnimation=function(){Aa(R.callbackAnimation),i&&(X?X.progress(1):i.paused()?N||Aa(i,R.direction<0,1):Aa(i,i.reversed()))},R.labelToScroll=function(et){return i&&i.labels&&(St||R.refresh()||St)+i.labels[et]/i.duration()*le||0},R.getTrailing=function(et){var yt=te.indexOf(R),nt=R.direction>0?te.slice(0,yt).reverse():te.slice(yt+1);return(yi(et)?nt.filter(function(wt){return wt.vars.preventOverlaps===et}):nt).filter(function(wt){return R.direction>0?wt.end<=St:wt.start>=Tt})},R.update=function(et,yt,nt){if(!(x&&!nt&&!et)){var wt=$n===!0?Q:R.scroll(),se=et?0:(wt-St)/le,qt=se<0?0:se>1?1:se||0,Pe=R.progress,je,Ie,Te,xe,rn,Ee,Rn,di;if(yt&&(Mt=Ct,Ct=x?bt():wt,v&&(_t=dt,dt=i&&!N?i.totalProgress():qt)),p&&u&&!Un&&!fc&&Di&&(!qt&&St<wt+(wt-Mt)/(Fn()-Ra)*p?qt=1e-4:qt===1&&Tt>wt+(wt-Mt)/(Fn()-Ra)*p&&(qt=.9999)),qt!==Pe&&R.enabled){if(je=R.isActive=!!qt&&qt<1,Ie=!!Pe&&Pe<1,Ee=je!==Ie,rn=Ee||!!qt!=!!Pe,R.direction=qt>Pe?1:-1,R.progress=qt,rn&&!Un&&(Te=qt&&!Pe?0:qt===1?1:Pe===1?2:3,N&&(xe=!Ee&&O[Te+1]!=="none"&&O[Te+1]||O[Te],di=i&&(xe==="complete"||xe==="reset"||xe in i))),C&&(Ee||di)&&(di||f||!i)&&(Bn(C)?C(R):R.getTrailing(C).forEach(function(fi){return fi.endAnimation()})),N||(X&&!Un&&!fc?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",qt,i._tTime/i._tDur):(X.vars.totalProgress=qt,X.invalidate().restart())):i&&i.totalProgress(qt,!!(Un&&(lt||et)))),u){if(et&&m&&(pe.style[m+w.os2]=zt),!G)ft(Pa(fe+Ut*qt));else if(rn){if(Rn=!et&&qt>Pe&&Tt+1>wt&&wt+1>=is(D,w),b)if(!et&&(je||Rn)){var Ge=Ss(u,!0),Qe=wt-St;lm(u,ye,Ge.top+(w===en?Qe:0)+cn,Ge.left+(w===en?0:Qe)+cn)}else lm(u,pe);bo(je||Rn?Je:B),W&&qt<1&&je||ft(fe+(qt===1&&!Rn?Ut:0))}}v&&!ot.tween&&!Un&&!fc&&I.restart(!0),a&&(Ee||T&&qt&&(qt<1||!Id))&&za(a.targets).forEach(function(fi){return fi.classList[je||T?"add":"remove"](a.className)}),o&&!N&&!et&&o(R),rn&&!Un?(N&&(di&&(xe==="complete"?i.pause().totalProgress(1):xe==="reset"?i.restart(!0).pause():xe==="restart"?i.restart(!0):i[xe]()),o&&o(R)),(Ee||!Id)&&(c&&Ee&&xo(R,c),F[Te]&&xo(R,F[Te]),T&&(qt===1?R.kill(!1,1):F[Te]=0),Ee||(Te=qt===1?1:3,F[Te]&&xo(R,F[Te]))),M&&!je&&Math.abs(R.getVelocity())>(Ia(M)?M:2500)&&(Aa(R.callbackAnimation),X?X.progress(1):Aa(i,xe==="reverse"?1:!qt,1))):N&&o&&!Un&&o(R)}if(at){var on=x?wt/x.duration()*(x._caScrollDist||0):wt;L(on+(Z._isFlipped?1:0)),at(on)}pt&&pt(-wt/x.duration()*(x._caScrollDist||0))}},R.enable=function(et,yt){R.enabled||(R.enabled=!0,xn(D,"resize",Da),P||xn(D,"scroll",vo),$&&xn(s,"refreshInit",$),et!==!1&&(R.progress=xt=0,Ct=Mt=q=bt()),yt!==!1&&R.refresh())},R.getTween=function(et){return et&&ot?ot.tween:X},R.setPositions=function(et,yt,nt,wt){if(x){var se=x.scrollTrigger,qt=x.duration(),Pe=se.end-se.start;et=se.start+Pe*et/qt,yt=se.start+Pe*yt/qt}R.refresh(!1,!1,{start:Q0(et,nt&&!!R._startClamp),end:Q0(yt,nt&&!!R._endClamp)},wt),R.update()},R.adjustPinSpacing=function(et){if(A&&et){var yt=A.indexOf(w.d)+1;A[yt]=parseFloat(A[yt])+et+cn,A[1]=parseFloat(A[1])+et+cn,bo(A)}},R.disable=function(et,yt){if(et!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,yt||X&&X.pause(),Q=0,Dt&&(Dt.uncache=1),$&&_n(s,"refreshInit",$),I&&(I.pause(),ot.tween&&ot.tween.kill()&&(ot.tween=0)),!P)){for(var nt=te.length;nt--;)if(te[nt].scroller===D&&te[nt]!==R)return;_n(D,"resize",Da),P||_n(D,"scroll",vo)}},R.kill=function(et,yt){R.disable(et,yt),X&&!yt&&X.kill(),l&&delete Gd[l];var nt=te.indexOf(R);nt>=0&&te.splice(nt,1),nt===Jn&&bc>0&&Jn--,nt=0,te.forEach(function(wt){return wt.scroller===R.scroller&&(nt=1)}),nt||$n||tr||(R.scroll.rec=0),i&&(i.scrollTrigger=null,et&&i.revert({kill:!1}),yt||i.kill()),Kt&&[Kt,Vt,Z,ie].forEach(function(wt){return wt.parentNode&&wt.parentNode.removeChild(wt)}),ka===R&&(ka=0),u&&(Dt&&(Dt.uncache=1),nt=0,te.forEach(function(wt){return wt.pin===u&&nt++}),nt||(Dt.spacer=0)),n.onKill&&n.onKill(R)},te.push(R),R.enable(!1,!1),ht&&ht(R),i&&i.add&&!le){var st=R.update;R.update=function(){R.update=st,jt.cache++,St||Tt||R.refresh()},Pt.delayedCall(.01,R.update),le=.01,St=Tt=0}else R.refresh();u&&K1()},s.register=function(n){return Lo||(Pt=n||xm(),_m()&&window.document&&s.enable(),Lo=Ca),Lo},s.defaults=function(n){if(n)for(var i in n)_c[i]=n[i];return _c},s.disable=function(n,i){Ca=0,te.forEach(function(o){return o[i?"kill":"disable"](n)}),_n(ee,"wheel",vo),_n(Me,"scroll",vo),clearInterval(dc),_n(Me,"touchcancel",ns),_n(ye,"touchstart",ns),mc(_n,Me,"pointerdown,touchstart,mousedown",tm),mc(_n,Me,"pointerup,touchend,mouseup",em),wc.kill(),pc(_n);for(var r=0;r<jt.length;r+=3)gc(_n,jt[r],jt[r+1]),gc(_n,jt[r],jt[r+2])},s.enable=function(){if(ee=window,Me=document,vi=Me.documentElement,ye=Me.body,Pt){if(za=Pt.utils.toArray,Na=Pt.utils.clamp,kd=Pt.core.context||ns,Pd=Pt.core.suppressOverwrites||ns,Xd=ee.history.scrollRestoration||"auto",Hd=ee.pageYOffset||0,Pt.core.globals("ScrollTrigger",s),ye){Ca=1,So=document.createElement("div"),So.style.height="100vh",So.style.position="absolute",Am(),W1(),Ye.register(Pt),s.isTouch=Ye.isTouch,Qs=Ye.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Bd=Ye.isTouch===1,xn(ee,"wheel",vo),Wd=[ee,Me,vi,ye],Pt.matchMedia?(s.matchMedia=function(h){var f=Pt.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},Pt.addEventListener("matchMediaInit",function(){Em(),Kd()}),Pt.addEventListener("matchMediaRevert",function(){return Tm()}),Pt.addEventListener("matchMedia",function(){Or(0,1),Gr("matchMedia")}),Pt.matchMedia().add("(orientation: portrait)",function(){return Nd(),Nd})):console.warn("Requires GSAP 3.11.0 or later"),Nd(),xn(Me,"scroll",vo);var n=ye.hasAttribute("style"),i=ye.style,r=i.borderTopStyle,o=Pt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ss(ye),en.m=Math.round(a.top+en.sc())||0,On.m=Math.round(a.left+On.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(ye.setAttribute("style",""),ye.removeAttribute("style")),dc=setInterval(sm,250),Pt.delayedCall(.5,function(){return fc=0}),xn(Me,"touchcancel",ns),xn(ye,"touchstart",ns),mc(xn,Me,"pointerdown,touchstart,mousedown",tm),mc(xn,Me,"pointerup,touchend,mouseup",em),Fd=Pt.utils.checkPrefix("transform"),Tc.push(Fd),Lo=Fn(),wc=Pt.delayedCall(.2,Or).pause(),Mo=[Me,"visibilitychange",function(){var h=ee.innerWidth,f=ee.innerHeight;Me.hidden?($0=h,K0=f):($0!==h||K0!==f)&&Da()},Me,"DOMContentLoaded",Or,ee,"load",Or,ee,"resize",Da],pc(xn),te.forEach(function(h){return h.enable(0,1)}),l=0;l<jt.length;l+=3)gc(_n,jt[l],jt[l+1]),gc(_n,jt[l],jt[l+2])}else if(Me){var c=function h(){s.enable(),Me.removeEventListener("DOMContentLoaded",h)};Me.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Id=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(dc)||(dc=i)&&setInterval(sm,i),"ignoreMobileResize"in n&&(Bd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(pc(_n)||pc(xn,n.autoRefreshEvents||"none"),pm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=qn(n),o=jt.indexOf(r),a=kr(r);~o&&jt.splice(o,a?6:2),i&&(a?Hi.unshift(ee,i,ye,i,vi,i):Hi.unshift(r,i))},s.clearMatchMedia=function(n){te.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(yi(n)?qn(n):n).getBoundingClientRect(),a=o[r?Ur:Fr]*i||0;return r?o.right-a>0&&o.left+a<ee.innerWidth:o.bottom-a>0&&o.top+a<ee.innerHeight},s.positionInViewport=function(n,i,r){yi(n)&&(n=qn(n));var o=n.getBoundingClientRect(),a=o[r?Ur:Fr],l=i==null?a/2:i in Rc?Rc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ee.innerWidth:(o.top+l)/ee.innerHeight},s.killAll=function(n){if(te.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=zr.killAll||[];zr={},i.forEach(function(r){return r()})}},s})();Jt.version="3.15.1";Jt.saveStyles=function(s){return s?za(s).forEach(function(t){if(t&&t.style){var e=xi.indexOf(t);e>=0&&xi.splice(e,5),xi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Pt.core.getCache(t),kd())}}):xi};Jt.revert=function(s,t){return Kd(!s,t)};Jt.create=function(s,t){return new Jt(s,t)};Jt.refresh=function(s){return s?Da(!0):(Lo||Jt.register())&&Or(!0)};Jt.update=function(s){return++jt.cache&&bs(s===!0?2:0)};Jt.clearScrollMemory=wm;Jt.maxScroll=function(s,t){return is(s,t?On:en)};Jt.getScrollFunc=function(s,t){return Ls(qn(s),t?On:en)};Jt.getById=function(s){return Gd[s]};Jt.getAll=function(){return te.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Jt.isScrolling=function(){return!!Di};Jt.snapDirectional=$d;Jt.addEventListener=function(s,t){var e=zr[s]||(zr[s]=[]);~e.indexOf(t)||e.push(t)};Jt.removeEventListener=function(s,t){var e=zr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Jt.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Pt.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(m){f.length||u.restart(!0),f.push(m.trigger),d.push(m),r<=f.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Bn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Bn(r)&&(r=r(),xn(Jt,"refresh",function(){return r=t.batchMax()})),za(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(Jt.create(c))}),e};hm=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Ud=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ye.isTouch?" pinch-zoom":""):"none",t===vi&&s(ye,e)},Lc={auto:1,scroll:1},nx=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Pt.core.getCache(r),a=Fn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==ye&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Lc[(l=Ii(r)).overflowY]||Lc[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!kr(r)&&(Lc[(l=Ii(r)).overflowY]||Lc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Cm=function(t,e,n,i){return Ye.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&nx,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&xn(Me,Ye.eventTypes[0],dm,!1,!0)},onDisable:function(){return _n(Me,Ye.eventTypes[0],dm,!0)}})},ix=/(input|label|select|textarea)/i,dm=function(t){var e=ix.test(t.target.tagName);(e||um)&&(t._gsapAllow=!0,um=e)},sx=function(t){Nr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=qn(t.target)||vi,h=Pt.core.globals().ScrollSmoother,f=h&&h.get(),d=Qs&&(t.content&&qn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=Ls(c,en),m=Ls(c,On),g=1,p=(Ye.isTouch&&ee.visualViewport?ee.visualViewport.scale*ee.visualViewport.width:ee.outerWidth)/ee.innerWidth,_=0,y=Bn(i)?function(){return i(a)}:function(){return i||2.8},T,v,b=Cm(c,t.type,!0,r),E=function(){return v=!1},x=ns,M=ns,C=function(){l=is(c,en),M=Na(Qs?1:0,l),n&&(x=Na(0,is(c,On))),T=Br},w=function(){d._gsap.y=Pa(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},N=function(){if(v){requestAnimationFrame(E);var K=Pa(a.deltaY/2),k=M(u.v-K);if(d&&k!==u.v+u.offset){u.offset=k-u.v;var R=Pa((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",d._gsap.y=R+"px",u.cacheID=jt.cache,bs()}return!0}u.offset&&w(),v=!0},D,H,P,G,F=function(){C(),D.isActive()&&D.vars.scrollY>l&&(u()>l?D.progress(1)&&u(l):D.resetTo("scrollY",l))};return d&&Pt.set(d,{y:"+=0"}),t.ignoreCheck=function(O){return Qs&&O.type==="touchmove"&&N(O)||g>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},t.onPress=function(){v=!1;var O=g;g=Pa((ee.visualViewport&&ee.visualViewport.scale||1)/p),D.pause(),O!==g&&Ud(c,g>1.01?!0:n?!1:"x"),H=m(),P=u(),C(),T=Br},t.onRelease=t.onGestureStart=function(O,K){if(u.offset&&w(),!K)G.restart(!0);else{jt.cache++;var k=y(),R,$;n&&(R=m(),$=R+k*.05*-O.velocityX/.227,k*=hm(m,R,$,is(c,On)),D.vars.scrollX=x($)),R=u(),$=R+k*.05*-O.velocityY/.227,k*=hm(u,R,$,is(c,en)),D.vars.scrollY=M($),D.invalidate().duration(k).play(.01),(Qs&&D.vars.scrollY>=l||R>=l-1)&&Pt.to({},{onUpdate:F,duration:k})}o&&o(O)},t.onWheel=function(){D._ts&&D.pause(),Fn()-_>1e3&&(T=0,_=Fn())},t.onChange=function(O,K,k,R,$){if(Br!==T&&C(),K&&n&&m(x(R[2]===K?H+(O.startX-O.x):m()+K-R[1])),k){u.offset&&w();var rt=$[2]===k,Rt=rt?P+O.startY-O.y:u()+k-$[1],q=M(Rt);rt&&Rt!==q&&(P+=q-Rt),u(q)}(k||K)&&bs()},t.onEnable=function(){Ud(c,n?!1:"x"),Jt.addEventListener("refresh",F),xn(ee,"resize",F),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=m.smooth=!1),b.enable()},t.onDisable=function(){Ud(c,!0),_n(ee,"resize",F),Jt.removeEventListener("refresh",F),b.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ye(t),a.iOS=Qs,Qs&&!u()&&u(1),Qs&&Pt.ticker.add(ns),G=a._dc,D=Pt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Rm(u,u(),function(){return D.pause()})},onUpdate:bs,onComplete:G.vars.onComplete}),a};Jt.sort=function(s){if(Bn(s))return te.sort(s);var t=ee.pageYOffset||0;return Jt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ee.innerHeight}),te.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Jt.observe=function(s){return new Ye(s)};Jt.normalizeScroll=function(s){if(typeof s>"u")return Zn;if(s===!0&&Zn)return Zn.enable();if(s===!1){Zn&&Zn.kill(),Zn=s;return}var t=s instanceof Ye?s:sx(s);return Zn&&Zn.target===t.target&&Zn.kill(),kr(t.target)&&(Zn=t),t};Jt.core={_getVelocityProp:uc,_inputObserver:Cm,_scrollers:jt,_proxies:Hi,bridge:{ss:function(){Di||Gr("scrollStart"),Di=Fn()},ref:function(){return Un}}};xm()&&Pt.registerPlugin(Jt)});function rx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ox(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xg(){let s=tl("canvas");return s.style.display="block",s}function jf(...s){let t="THREE."+s.shift();Vo?Vo("log",t,...s):console.log(t,...s)}function Yg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Yg(s);let t="THREE."+s.shift();if(Vo)Vo("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=Yg(s);let t="THREE."+s.shift();if(Vo)Vo("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Yr(...s){let t=s.join(" ");t in Im||(Im[t]=!0,Bt(...s))}function qg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function na(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Qf(s,t){return(s%t+t)%t}function ax(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function lx(s,t,e){return s!==t?(e-s)/(t-s):0}function $a(s,t,e){return(1-e)*s+e*t}function cx(s,t,e,n){return $a(s,t,1-Math.exp(-e*n))}function hx(s,t=1){return t-Math.abs(Qf(s,t*2)-t)}function ux(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function dx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function fx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function px(s,t){return s+Math.random()*(t-s)}function mx(s){return s*(.5-Math.random())}function gx(s){s!==void 0&&(Dm=s);let t=Dm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _x(s){return s*Ja}function xx(s){return s*Wo}function yx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function vx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function tp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lx(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*f,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*u,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ep(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(s,t){if(t.constructor===Float32Array)return s;let e=ep(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function $g(s,t){if(t.constructor===Float32Array)return s;let e=ep(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function Mx(){let s={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=zo(i.r),i.g=zo(i.g),i.b=zo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bs?Qa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ja]:{primaries:t,whitePoint:n,transfer:Qa,toXYZ:Om,fromXYZ:Um,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Om,fromXYZ:Um,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}function Cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function tf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ph.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}function sf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function df(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vr.fromArray(s,r);let a=i.x*Math.abs(Vr.x)+i.y*Math.abs(Vr.y)+i.z*Math.abs(Vr.z),l=t.dot(Vr),c=e.dot(Vr),h=n.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Bx(s,t,e,n,i,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===mr,a),l===null)return null;Xc.copy(a),Xc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xc);return c<e.near||c>e.far?null:{distance:c,point:Xc.clone(),object:s}}function Yc(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Gc),s.getVertexPosition(l,Hc),s.getVertexPosition(c,Vc);let h=Bx(s,t,e,n,Gc,Hc,Vc,qm);if(h){let f=new z;or.getBarycoord(qm,Gc,Hc,Vc,f),i&&(h.uv=or.getInterpolatedAttribute(i,a,l,c,f,new kt)),r&&(h.uv1=or.getInterpolatedAttribute(r,a,l,c,f,new kt)),o&&(h.normal=or.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};or.getNormal(Gc,Hc,Vc,d.normal),h.face=d,h.barycoord=f}return h}function $c(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(xh.fromBufferAttribute(a,i),yh.fromBufferAttribute(a,r),e.distanceSqToSegment(xh,yh,xf,jm)>n)return;xf.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(xf);if(!(c<t.near||c>t.far))return{distance:c,point:jm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function ng(s,t,e,n,i,r,o){let a=bf.distanceSqToPoint(s);if(a<e){let l=new z;bf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function eo(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ig(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ig(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Gn(s){let t={};for(let e=0;e<s.length;e++){let n=eo(s[e]);for(let i in n)t[i]=n[i]}return t}function ig(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Gx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ip(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}function Fo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Qg(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Wx(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Xx(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Qg(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Wx(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function sg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function rg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}function ug(s,t){return s.distance-t.distance}function Af(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Af(r[o],t,e,!0)}}function op(s,t,e,n){let i=ty(n);switch(e){case Yf:return s*t;case Wh:return s*t/i.components*i.byteLength;case Xh:return s*t/i.components*i.byteLength;case gr:return s*t*2/i.components*i.byteLength;case Yh:return s*t*2/i.components*i.byteLength;case qf:return s*t*3/i.components*i.byteLength;case Ki:return s*t*4/i.components*i.byteLength;case qh:return s*t*4/i.components*i.byteLength;case bl:case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case El:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jh:case Kh:return Math.max(s,16)*Math.max(t,8)/4;case Zh:case $h:return Math.max(s,8)*Math.max(t,8)/2;case jh:case Qh:case eu:case nu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case tu:case Al:case iu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ou:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case au:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case lu:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case cu:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hu:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case uu:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case du:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pu:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case mu:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _u:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xu:case yu:case vu:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lu:case Mu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Rl:case Su:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ty(s){switch(s){case hi:case Hf:return{byteLength:1,components:1};case ea:case Vf:case $i:return{byteLength:2,components:1};case Hh:case Vh:return{byteLength:2,components:4};case Ji:case Gh:case Fi:return{byteLength:4,components:1};case Wf:case Xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var fr,pr,dg,Cf,fg,Ll,pg,jo,mr,wn,cs,$r,Qo,Ml,Pf,If,mg,Kr,gg,_g,xg,yg,vg,Lg,Mg,Sg,Df,Nf,bg,Tg,Eg,wg,Ag,Rg,Cg,Pg,Ig,sh,rh,oh,Go,ah,lh,ch,hh,Fh,Dg,Ng,hs,Of,Uf,Ff,jr,Bf,kf,zf,Gf,Qr,ta,Bh,kh,uh,rs,dh,Ln,Og,Sl,Kn,zh,Us,hi,Hf,Vf,ea,Gh,Ji,Fi,$i,Hh,Vh,to,Wf,Xf,Yf,qf,Ki,Ps,Fs,Wh,Xh,gr,Yh,qh,bl,Tl,El,wl,Zh,Jh,$h,Kh,jh,Qh,tu,eu,nu,Al,iu,su,ru,ou,au,lu,cu,hu,uu,du,fu,pu,mu,gu,_u,xu,yu,vu,Lu,Mu,Rl,Su,Ka,fh,nh,vf,Lf,Mf,Sf,Ug,Cl,Fg,Bs,hn,ja,Qa,ve,ih,Bg,kg,zg,Gg,Zf,Hg,Vg,Jf,$f,Wg,Kf,Oi,Ho,Im,Vo,Zg,Yi,kn,Dm,Ja,Wo,np,ap,kt,bi,lp,z,jd,Nm,cp,Xt,Qd,Om,Um,ae,Eo,ph,Sx,Xo,bx,ef,jn,hp,Ne,mh,Ti,el,gh,Uh,Le,wo,Vi,Tx,Ex,er,Pc,Li,Fm,Bm,os,Yo,wx,km,Ao,Ts,Ic,Ha,Ax,Rx,zm,Gm,Hm,Vm,Cx,Ro,nf,un,ge,Px,qo,Kg,nr,Dc,Gt,zn,Is,Wi,Es,rf,ws,Co,Po,Wm,of,af,lf,cf,hf,uf,or,Ui,As,Xi,Nc,Io,Do,No,ir,sr,Hr,Va,Oc,Uc,Vr,sn,Fc,Ix,ci,nl,il,qe,Dx,Wa,ff,as,Nx,Ni,pf,Oo,Mi,Xa,yn,Qn,mf,Ox,Ux,Si,Fx,qi,Rs,gf,Bc,kc,Ds,qr,Xm,Wr,zc,Ym,Gc,Hc,Vc,_f,Wc,qm,Xc,$t,sl,rl,Uo,Zm,qc,Jm,kx,Ya,qa,ol,Xr,zx,Zc,ar,$m,_h,al,xh,yh,Km,Za,Jc,xf,jm,vh,Qm,tg,Lh,Zo,eg,bf,Kc,jc,ll,cl,lr,Ns,hl,ul,ti,cr,Zr,Os,jg,Hx,Vx,ls,Mh,Mn,dn,dl,Sh,bh,hr,Th,Eh,wh,Ah,Ei,ur,Rh,Ch,Ph,fl,dr,Ih,Dh,t_,Nh,Jo,yf,og,ag,pl,th,eh,ss,ml,rr,lg,cg,vn,Tf,Zi,gl,Ef,Jr,_l,Bo,ko,$o,Oh,sp,Yx,rp,qx,Zx,Jx,$x,Kx,jx,Qx,wf,Ce,Tb,hg,xl,Ko,up,Rf,yl,vl,dp=ni(()=>{fr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dg=0,Cf=1,fg=2,Ll=1,pg=2,jo=3,mr=0,wn=1,cs=2,$r=0,Qo=1,Ml=2,Pf=3,If=4,mg=5,Kr=100,gg=101,_g=102,xg=103,yg=104,vg=200,Lg=201,Mg=202,Sg=203,Df=204,Nf=205,bg=206,Tg=207,Eg=208,wg=209,Ag=210,Rg=211,Cg=212,Pg=213,Ig=214,sh=0,rh=1,oh=2,Go=3,ah=4,lh=5,ch=6,hh=7,Fh=0,Dg=1,Ng=2,hs=0,Of=1,Uf=2,Ff=3,jr=4,Bf=5,kf=6,zf=7,Gf=300,Qr=301,ta=302,Bh=303,kh=304,uh=1e3,rs=1001,dh=1002,Ln=1003,Og=1004,Sl=1005,Kn=1006,zh=1007,Us=1008,hi=1009,Hf=1010,Vf=1011,ea=1012,Gh=1013,Ji=1014,Fi=1015,$i=1016,Hh=1017,Vh=1018,to=1020,Wf=35902,Xf=35899,Yf=1021,qf=1022,Ki=1023,Ps=1026,Fs=1027,Wh=1028,Xh=1029,gr=1030,Yh=1031,qh=1033,bl=33776,Tl=33777,El=33778,wl=33779,Zh=35840,Jh=35841,$h=35842,Kh=35843,jh=36196,Qh=37492,tu=37496,eu=37488,nu=37489,Al=37490,iu=37491,su=37808,ru=37809,ou=37810,au=37811,lu=37812,cu=37813,hu=37814,uu=37815,du=37816,fu=37817,pu=37818,mu=37819,gu=37820,_u=37821,xu=36492,yu=36494,vu=36495,Lu=36283,Mu=36284,Rl=36285,Su=36286,Ka=2300,fh=2301,nh=2302,vf=2303,Lf=2400,Mf=2401,Sf=2402,Ug=3200,Cl=0,Fg=1,Bs="",hn="srgb",ja="srgb-linear",Qa="linear",ve="srgb",ih=7680,Bg=519,kg=512,zg=513,Gg=514,Zf=515,Hg=516,Vg=517,Jf=518,$f=519,Wg=35044,Kf="300 es",Oi=2e3,Ho=2001;Im={},Vo=null;Zg={[sh]:sh,[oh]:ch,[ah]:ah,[Go]:lh,[rh]:rh,[ch]:oh,[hh]:hh,[lh]:Go},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dm=1234567,Ja=Math.PI/180,Wo=180/Math.PI;np={DEG2RAD:Ja,RAD2DEG:Wo,generateUUID:na,clamp:ne,euclideanModulo:Qf,mapLinear:ax,inverseLerp:lx,lerp:$a,damp:cx,pingpong:hx,smoothstep:ux,smootherstep:dx,randInt:fx,randFloat:px,randFloatSpread:mx,seededRandom:gx,degToRad:_x,radToDeg:xx,isPowerOfTwo:yx,ceilPowerOfTwo:vx,floorPowerOfTwo:tp,setQuaternionFromProperEuler:Lx,normalize:$g,denormalize:Jg},ap=class ap{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ap.prototype.isVector2=!0;kt=ap,bi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],u=r[o+1],m=r[o+2],g=r[o+3];if(f!==g||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*g;p<0&&(d=-d,u=-u,m=-m,g=-g,p=-p);let _=1-a;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);_=Math.sin(_*y)/T,a=Math.sin(a*y)/T,l=l*_+d*a,c=c*_+u*a,h=h*_+m*a,f=f*_+g*a}else{l=l*_+d*a,c=c*_+u*a,h=h*_+m*a,f=f*_+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),d=l(n/2),u=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lp=class lp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jd.copy(this).projectOnVector(t),this.sub(jd)}reflect(t){return this.sub(jd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lp.prototype.isVector3=!0;z=lp,jd=new z,Nm=new bi,cp=class cp{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],g=i[0],p=i[3],_=i[6],y=i[1],T=i[4],v=i[7],b=i[2],E=i[5],x=i[8];return r[0]=o*g+a*y+l*b,r[3]=o*p+a*T+l*E,r[6]=o*_+a*v+l*x,r[1]=c*g+h*y+f*b,r[4]=c*p+h*T+f*E,r[7]=c*_+h*v+f*x,r[2]=d*g+u*y+m*b,r[5]=d*p+u*T+m*E,r[8]=d*_+u*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qd.makeScale(t,e)),this}rotate(t){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qd.makeRotation(-t)),this}translate(t,e){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cp.prototype.isMatrix3=!0;Xt=cp,Qd=new Xt,Om=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Um=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae=Mx();ph=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Eo===void 0&&(Eo=tl("canvas")),Eo.width=t.width,Eo.height=t.height;let i=Eo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Eo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sx=0,Xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(tf(i[o].image)):r.push(tf(i[o]))}else r=tf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};bx=0,ef=new z,jn=class s extends Yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=rs,i=rs,r=Kn,o=Us,a=Ki,l=hi,c=s.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=na(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ef).x}get height(){return this.source.getSize(ef).y}get depth(){return this.source.getSize(ef).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uh:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uh:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gf;jn.DEFAULT_ANISOTROPY=1;hp=class hp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(u+1)/2,b=(_+1)/2,E=(h+d)/4,x=(f+g)/4,M=(m+p)/4;return T>v&&T>b?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=E/n,r=x/n):v>b?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hp.prototype.isVector4=!0;Ne=hp,mh=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends mh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},el=class extends jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},gh=class extends jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Uh=class Uh{constructor(t,e,n,i,r,o,a,l,c,h,f,d,u,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,d,u,m,g,p)}set(t,e,n,i,r,o,a,l,c,h,f,d,u,m,g,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/wo.setFromMatrixColumn(t,0).length(),r=1/wo.setFromMatrixColumn(t,1).length(),o=1/wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,g=c*f;e[0]=d+g*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,g=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+g,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tx,t,Ex)}lookAt(t,e,n){let i=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),er.crossVectors(n,Li),er.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),er.crossVectors(n,Li)),er.normalize(),Pc.crossVectors(Li,er),i[0]=er.x,i[4]=Pc.x,i[8]=Li.x,i[1]=er.y,i[5]=Pc.y,i[9]=Li.y,i[2]=er.z,i[6]=Pc.z,i[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],g=n[6],p=n[10],_=n[14],y=n[3],T=n[7],v=n[11],b=n[15],E=i[0],x=i[4],M=i[8],C=i[12],w=i[1],N=i[5],D=i[9],H=i[13],P=i[2],G=i[6],F=i[10],O=i[14],K=i[3],k=i[7],R=i[11],$=i[15];return r[0]=o*E+a*w+l*P+c*K,r[4]=o*x+a*N+l*G+c*k,r[8]=o*M+a*D+l*F+c*R,r[12]=o*C+a*H+l*O+c*$,r[1]=h*E+f*w+d*P+u*K,r[5]=h*x+f*N+d*G+u*k,r[9]=h*M+f*D+d*F+u*R,r[13]=h*C+f*H+d*O+u*$,r[2]=m*E+g*w+p*P+_*K,r[6]=m*x+g*N+p*G+_*k,r[10]=m*M+g*D+p*F+_*R,r[14]=m*C+g*H+p*O+_*$,r[3]=y*E+T*w+v*P+b*K,r[7]=y*x+T*N+v*G+b*k,r[11]=y*M+T*D+v*F+b*R,r[15]=y*C+T*H+v*O+b*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],g=t[7],p=t[11],_=t[15],y=l*u-c*d,T=a*u-c*f,v=a*d-l*f,b=o*u-c*h,E=o*d-l*h,x=o*f-a*h;return e*(g*y-p*T+_*v)-n*(m*y-p*b+_*E)+i*(m*T-g*b+_*x)-r*(m*v-g*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],g=t[13],p=t[14],_=t[15],y=e*a-n*o,T=e*l-i*o,v=e*c-r*o,b=n*l-i*a,E=n*c-r*a,x=i*c-r*l,M=h*g-f*m,C=h*p-d*m,w=h*_-u*m,N=f*p-d*g,D=f*_-u*g,H=d*_-u*p,P=y*H-T*D+v*N+b*w-E*C+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return t[0]=(a*H-l*D+c*N)*G,t[1]=(i*D-n*H-r*N)*G,t[2]=(g*x-p*E+_*b)*G,t[3]=(d*E-f*x-u*b)*G,t[4]=(l*w-o*H-c*C)*G,t[5]=(e*H-i*w+r*C)*G,t[6]=(p*v-m*x-_*T)*G,t[7]=(h*x-d*v+u*T)*G,t[8]=(o*D-a*w+c*M)*G,t[9]=(n*w-e*D-r*M)*G,t[10]=(m*E-g*v+_*y)*G,t[11]=(f*v-h*E-u*y)*G,t[12]=(a*C-o*N-l*M)*G,t[13]=(e*N-n*C+i*M)*G,t[14]=(g*T-m*b-p*y)*G,t[15]=(h*b-f*T+d*y)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,g=o*h,p=o*f,_=a*f,y=l*c,T=l*h,v=l*f,b=n.x,E=n.y,x=n.z;return i[0]=(1-(g+_))*b,i[1]=(u+v)*b,i[2]=(m-T)*b,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(d+_))*E,i[6]=(p+y)*E,i[7]=0,i[8]=(m+T)*x,i[9]=(p-y)*x,i[10]=(1-(d+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wo.set(i[0],i[1],i[2]).length(),a=wo.set(i[4],i[5],i[6]).length(),l=wo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/a,f=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=f,Vi.elements[9]*=f,Vi.elements[10]*=f,e.setFromRotationMatrix(Vi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Oi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,g;if(l)m=r/(o-r),g=o*r/(o-r);else if(a===Oi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Oi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,g;if(l)m=1/(o-r),g=o/(o-r);else if(a===Oi)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ho)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Uh.prototype.isMatrix4=!0;Le=Uh,wo=new z,Vi=new Le,Tx=new z(0,0,0),Ex=new z(1,1,1),er=new z,Pc=new z,Li=new z,Fm=new Le,Bm=new bi,os=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bm.setFromEuler(this),this.setFromQuaternion(Bm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wx=0,km=new z,Ao=new bi,Ts=new Le,Ic=new z,Ha=new z,Ax=new z,Rx=new bi,zm=new z(1,0,0),Gm=new z(0,1,0),Hm=new z(0,0,1),Vm={type:"added"},Cx={type:"removed"},Ro={type:"childadded",child:null},nf={type:"childremoved",child:null},un=class s extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new os,n=new bi,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Xt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis(zm,t)}rotateY(t){return this.rotateOnAxis(Gm,t)}rotateZ(t){return this.rotateOnAxis(Hm,t)}translateOnAxis(t,e){return km.copy(t).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zm,t)}translateY(t){return this.translateOnAxis(Gm,t)}translateZ(t){return this.translateOnAxis(Hm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ic.copy(t):Ic.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ts.lookAt(Ha,Ic,this.up):Ts.lookAt(Ic,Ha,this.up),this.quaternion.setFromRotationMatrix(Ts),i&&(Ts.extractRotation(i.matrixWorld),Ao.setFromRotationMatrix(Ts),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vm),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cx),nf.child=t,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vm),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,t,Ax),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,Rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new z(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ge=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Dc={h:0,s:0,l:0};Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Qf(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sf(o,r,t+1/3),this.g=sf(o,r,t),this.b=sf(o,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Kg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ae.workingToColorSpace(zn.copy(this),t),Math.round(ne(zn.r*255,0,255))*65536+Math.round(ne(zn.g*255,0,255))*256+Math.round(ne(zn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(zn.copy(this),e);let n=zn.r,i=zn.g,r=zn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=hn){ae.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,i=zn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(nr),this.setHSL(nr.h+t,nr.s+e,nr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(nr),t.getHSL(Dc);let n=$a(nr.h,Dc.h,e),i=$a(nr.s,Dc.s,e),r=$a(nr.l,Dc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Gt;Gt.NAMES=Kg;Is=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new z,Es=new z,rf=new z,ws=new z,Co=new z,Po=new z,Wm=new z,of=new z,af=new z,lf=new z,cf=new Ne,hf=new Ne,uf=new Ne,or=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wi.subVectors(t,e),i.cross(Wi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Wi.subVectors(i,e),Es.subVectors(n,e),rf.subVectors(t,e);let o=Wi.dot(Wi),a=Wi.dot(Es),l=Wi.dot(rf),c=Es.dot(Es),h=Es.dot(rf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return cf.setScalar(0),hf.setScalar(0),uf.setScalar(0),cf.fromBufferAttribute(t,e),hf.fromBufferAttribute(t,n),uf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(cf,r.x),o.addScaledVector(hf,r.y),o.addScaledVector(uf,r.z),o}static isFrontFacing(t,e,n,i){return Wi.subVectors(n,e),Es.subVectors(t,e),Wi.cross(Es).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Wi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Co.subVectors(i,n),Po.subVectors(r,n),of.subVectors(t,n);let l=Co.dot(of),c=Po.dot(of);if(l<=0&&c<=0)return e.copy(n);af.subVectors(t,i);let h=Co.dot(af),f=Po.dot(af);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Co,o);lf.subVectors(t,r);let u=Co.dot(lf),m=Po.dot(lf);if(m>=0&&u<=m)return e.copy(r);let g=u*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Po,a);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return Wm.subVectors(r,i),a=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Wm,a);let _=1/(p+g+d);return o=g*_,a=d*_,e.copy(n).addScaledVector(Co,o).addScaledVector(Po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(t.matrixWorld),this.union(Nc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Va),Oc.subVectors(this.max,Va),Io.subVectors(t.a,Va),Do.subVectors(t.b,Va),No.subVectors(t.c,Va),ir.subVectors(Do,Io),sr.subVectors(No,Do),Hr.subVectors(Io,No);let e=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Hr.z,Hr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Hr.z,0,-Hr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Hr.y,Hr.x,0];return!df(e,Io,Do,No,Oc)||(e=[1,0,0,0,1,0,0,0,1],!df(e,Io,Do,No,Oc))?!1:(Uc.crossVectors(ir,sr),e=[Uc.x,Uc.y,Uc.z],df(e,Io,Do,No,Oc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new z,new z,new z,new z,new z,new z,new z,new z],Xi=new z,Nc=new Ui,Io=new z,Do=new z,No=new z,ir=new z,sr=new z,Hr=new z,Va=new z,Oc=new z,Uc=new z,Vr=new z;sn=new z,Fc=new kt,Ix=0,ci=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wg,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?ep(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fc.fromBufferAttribute(this,e),Fc.applyMatrix3(t),this.setXY(e,Fc.x,Fc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$g(t,this.array)}},nl=class extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}},il=class extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}},qe=class extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dx=new Ui,Wa=new z,ff=new z,as=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wa.subVectors(t,this.center);let e=Wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ff.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wa.copy(t.center).add(ff)),this.expandByPoint(Wa.copy(t.center).sub(ff))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nx=0,Ni=new Le,pf=new un,Oo=new z,Mi=new Ui,Xa=new Ui,yn=new z,Qn=class s extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rx(t)?il:nl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,n){return Ni.makeTranslation(t,e,n),this.applyMatrix4(Ni),this}scale(t,e,n){return Ni.makeScale(t,e,n),this.applyMatrix4(Ni),this}lookAt(t){return pf.lookAt(t),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xa.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Mi.min,Xa.min),Mi.expandByPoint(yn),yn.addVectors(Mi.max,Xa.max),Mi.expandByPoint(yn)):(Mi.expandByPoint(Xa.min),Mi.expandByPoint(Xa.max))}Mi.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(Oo.fromBufferAttribute(t,c),yn.add(Oo)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let h=new z,f=new z,d=new z,u=new kt,m=new kt,g=new kt,p=new z,_=new z;function y(C,w,N){c[C]=c[w]=c[N]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,N),f.sub(h),d.sub(h),m.sub(u),g.sub(u);let D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(D),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(D),a[C].add(p),a[w].add(p),a[N].add(p),l[C].add(_),l[w].add(_),l[N].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,w=T.length;C<w;++C){let N=T[C],D=N.start,H=N.count;for(let P=D,G=D+H;P<G;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new z,b=new z,E=new z,x=new z;function M(C){E.fromBufferAttribute(i,C),x.copy(E);let w=a[C];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),b.crossVectors(x,w);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,w=n.count;C<w;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let _=0;_<h;_++)d[m++]=c[u++]}return new ci(d,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new z,Ox=new z,Ux=new Xt,Si=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=mf.subVectors(n,e).cross(Ox.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(mf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ux.getNormalMatrix(t),i=this.coplanarPoint(mf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fx=0,qi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=na(),this.name="",this.type="Material",this.blending=Qo,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=Nf,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ih,this.stencilZFail=ih,this.stencilZPass=ih,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rs=new z,gf=new z,Bc=new z,kc=new z,Ds=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gf.copy(t).add(e).multiplyScalar(.5),Bc.copy(e).sub(t).normalize(),kc.copy(this.origin).sub(gf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bc),a=kc.dot(this.direction),l=-kc.dot(Bc),c=kc.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let g=1/h;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(gf).addScaledVector(Bc,d),u}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let n=Rs.dot(this.direction),i=Rs.dot(Rs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,g=e.y-o.y,p=e.z-o.z,_=n.x-o.x,y=n.y-o.y,T=n.z-o.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),x,M,C,w,N,D,H,P,G,F,O,K;if(v>=b&&v>=E?(C=l,D=f,G=m,K=_,l>=0?(x=c,M=h,w=d,N=u,H=g,P=p,F=y,O=T):(x=h,M=c,w=u,N=d,H=p,P=g,F=T,O=y)):b>=E?(C=c,D=d,G=g,K=y,c>=0?(x=h,M=l,w=u,N=f,H=p,P=m,F=T,O=_):(x=l,M=h,w=f,N=u,H=m,P=p,F=_,O=T)):(C=h,D=u,G=p,K=T,h>=0?(x=l,M=c,w=f,N=d,H=m,P=g,F=_,O=y):(x=c,M=l,w=d,N=f,H=g,P=m,F=y,O=_)),C===0)return null;let k=x/C,R=M/C,$=1/C,rt=w-k*D,Rt=N-R*D,q=H-k*G,lt=P-R*G,xt=F-k*K,bt=O-R*K,ot=xt*lt-bt*q,Dt=rt*bt-Rt*xt,he=q*Rt-lt*rt;if(i){if(ot<0||Dt<0||he<0)return null}else if((ot<0||Dt<0||he<0)&&(ot>0||Dt>0||he>0))return null;let Ct=ot+Dt+he;if(Ct===0)return null;let Mt=$*(ot*D+Dt*G+he*K);return(Ct>0?Mt<0:Mt>0)?null:this.at(Mt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xm=new Le,Wr=new Ds,zc=new as,Ym=new z,Gc=new z,Hc=new z,Vc=new z,_f=new z,Wc=new z,qm=new z,Xc=new z,$t=class extends un{constructor(t=new Qn,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Wc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(_f.fromBufferAttribute(f,t),o?Wc.addScaledVector(_f,h):Wc.addScaledVector(_f.sub(e),h))}e.add(Wc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),Wr.copy(t.ray).recast(t.near),!(zc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(zc,Ym)===null||Wr.origin.distanceToSquared(Ym)>(t.far-t.near)**2))&&(Xm.copy(r).invert(),Wr.copy(t.ray).applyMatrix4(Xm),!(n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],_=o[p.materialIndex],y=Math.max(p.start,u.start),T=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,b=T;v<b;v+=3){let E=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);i=Yc(this,_,t,n,c,h,f,E,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=m,_=g;p<_;p+=3){let y=a.getX(p),T=a.getX(p+1),v=a.getX(p+2);i=Yc(this,o,t,n,c,h,f,y,T,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],_=o[p.materialIndex],y=Math.max(p.start,u.start),T=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,b=T;v<b;v+=3){let E=v,x=v+1,M=v+2;i=Yc(this,_,t,n,c,h,f,E,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let p=m,_=g;p<_;p+=3){let y=p,T=p+1,v=p+2;i=Yc(this,o,t,n,c,h,f,y,T,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};sl=class extends jn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ln,h=Ln,f,d){super(null,o,a,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rl=class extends ci{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new Le,Zm=new Le,qc=[],Jm=new Ui,kx=new Le,Ya=new $t,qa=new as,ol=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Jm.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Jm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),qa.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(qa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(n),t.ray.intersectsSphere(qa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Uo),Zm.multiplyMatrices(n,Uo),Ya.matrixWorld=Zm,Ya.raycast(t,qc);for(let o=0,a=qc.length;o<a;o++){let l=qc[o];l.instanceId=r,l.object=this,e.push(l)}qc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(i*this.count),i,this.count,Wh,Fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xr=new as,zx=new kt(.5,.5),Zc=new z,ar=class{constructor(t=new Si,e=new Si,n=new Si,i=new Si,r=new Si,o=new Si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],g=r[9],p=r[10],_=r[11],y=r[12],T=r[13],v=r[14],b=r[15];if(i[0].setComponents(c-o,u-h,_-m,b-y).normalize(),i[1].setComponents(c+o,u+h,_+m,b+y).normalize(),i[2].setComponents(c+a,u+f,_+g,b+T).normalize(),i[3].setComponents(c-a,u-f,_-g,b-T).normalize(),n)i[4].setComponents(l,d,p,v).normalize(),i[5].setComponents(c-l,u-d,_-p,b-v).normalize();else if(i[4].setComponents(c-l,u-d,_-p,b-v).normalize(),e===Oi)i[5].setComponents(c+l,u+d,_+p,b+v).normalize();else if(e===Ho)i[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(t){Xr.center.set(0,0,0);let e=zx.distanceTo(t.center);return Xr.radius=.7071067811865476+e,Xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Zc.x=i.normal.x>0?t.max.x:t.min.x,Zc.y=i.normal.y>0?t.max.y:t.min.y,Zc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$m=new Le,_h=class s{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];$m.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ar),n[i].setFromProjectionMatrix($m,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ar),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}},al=class extends qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xh=new z,yh=new z,Km=new Le,Za=new Ds,Jc=new as,xf=new z,jm=new z,vh=class extends un{constructor(t=new Qn,e=new al){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)xh.fromBufferAttribute(e,i-1),yh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xh.distanceTo(yh);t.setAttribute("lineDistance",new qe(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(i),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;Km.copy(i).invert(),Za.copy(t.ray).applyMatrix4(Km);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=u,p=m-1;g<p;g+=c){let _=h.getX(g),y=h.getX(g+1),T=$c(this,t,Za,l,_,y,g);T&&e.push(T)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(u),_=$c(this,t,Za,l,g,p,m-1);_&&e.push(_)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=u,p=m-1;g<p;g+=c){let _=$c(this,t,Za,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=$c(this,t,Za,l,m-1,u,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Qm=new z,tg=new z,Lh=class extends vh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Qm.fromBufferAttribute(e,i),tg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qm.distanceTo(tg);t.setAttribute("lineDistance",new qe(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eg=new Le,bf=new Ds,Kc=new as,jc=new z,ll=class extends un{constructor(t=new Qn,e=new Zo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(i),Kc.radius+=r,t.ray.intersectsSphere(Kc)===!1)return;eg.copy(i).invert(),bf.copy(t.ray).applyMatrix4(eg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,g=u;m<g;m++){let p=c.getX(m);jc.fromBufferAttribute(f,p),ng(jc,p,l,i,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,g=u;m<g;m++)jc.fromBufferAttribute(f,m),ng(jc,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};cl=class extends jn{constructor(t=[],e=Qr,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lr=class extends jn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends jn{constructor(t,e,n=Ji,i,r,o,a=Ln,l=Ln,c,h=Ps,f=1){if(h!==Ps&&h!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hl=class extends Ns{constructor(t,e=Ji,n=Qr,i,r,o=Ln,a=Ln,l,c=Ps){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ul=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class s extends Qn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function m(g,p,_,y,T,v,b,E,x,M,C){let w=v/x,N=b/M,D=v/2,H=b/2,P=E/2,G=x+1,F=M+1,O=0,K=0,k=new z;for(let R=0;R<F;R++){let $=R*N-H;for(let rt=0;rt<G;rt++){let Rt=rt*w-D;k[g]=Rt*y,k[p]=$*T,k[_]=P,c.push(k.x,k.y,k.z),k[g]=0,k[p]=0,k[_]=E>0?1:-1,h.push(k.x,k.y,k.z),f.push(rt/x),f.push(1-R/M),O+=1}}for(let R=0;R<M;R++)for(let $=0;$<x;$++){let rt=d+$+G*R,Rt=d+$+G*(R+1),q=d+($+1)+G*(R+1),lt=d+($+1)+G*R;l.push(rt,Rt,lt),l.push(Rt,q,lt),K+=6}a.addGroup(u,K,C),u+=K,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cr=class s extends Qn{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,g=[],p=n/2,_=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(u,2));function y(){let v=new z,b=new z,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let C=[],w=M/r,N=w*(e-t)+t;for(let D=0;D<=i;D++){let H=D/i,P=H*l+a,G=Math.sin(P),F=Math.cos(P);b.x=N*G,b.y=-w*n+p,b.z=N*F,f.push(b.x,b.y,b.z),v.set(G,x,F).normalize(),d.push(v.x,v.y,v.z),u.push(H,1-w),C.push(m++)}g.push(C)}for(let M=0;M<i;M++)for(let C=0;C<r;C++){let w=g[C][M],N=g[C+1][M],D=g[C+1][M+1],H=g[C][M+1];(t>0||C!==0)&&(h.push(w,N,H),E+=3),(e>0||C!==r-1)&&(h.push(N,D,H),E+=3)}c.addGroup(_,E,0),_+=E}function T(v){let b=m,E=new kt,x=new z,M=0,C=v===!0?t:e,w=v===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,p*w,0),d.push(0,w,0),u.push(.5,.5),m++;let N=m;for(let D=0;D<=i;D++){let P=D/i*l+a,G=Math.cos(P),F=Math.sin(P);x.x=C*F,x.y=p*w,x.z=C*G,f.push(x.x,x.y,x.z),d.push(0,w,0),E.x=G*.5+.5,E.y=F*.5*w+.5,u.push(E.x,E.y),m++}for(let D=0;D<i;D++){let H=b+D,P=N+D;v===!0?h.push(P,P+1,H):h.push(P+1,P,H),M+=3}c.addGroup(_,M,v===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class s extends Qn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],g=[],p=[];for(let _=0;_<h;_++){let y=_*d-o;for(let T=0;T<c;T++){let v=T*f-r;m.push(v,-y,0),g.push(0,0,1),p.push(T/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let T=y+c*_,v=y+c*(_+1),b=y+1+c*(_+1),E=y+1+c*_;u.push(T,v,E),u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Os=class s extends Qn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new z,u=new z,m=new z;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let _=0;_<=i;_++){let y=_/i*r;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(_/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=i;p++){let _=(i+1)*g+p-1,y=(i+1)*(g-1)+p-1,T=(i+1)*(g-1)+p,v=(i+1)*g+p;l.push(_,y,v),l.push(y,T,v)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};jg={clone:eo,merge:Gn},Hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ls=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=Gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mh=class extends ls{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mn=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dn=class extends Mn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},dl=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sh=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};hr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Th=class extends hr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mf:r=t,a=2*e-n;break;case Sf:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mf:o=t,l=2*n-e;break;case Sf:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),g=m*m,p=g*m,_=-d*p+2*d*g-d*m,y=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*m+1,T=(-1-u)*p+(1.5+u)*g+.5*m,v=u*p-u*g;for(let b=0;b!==a;++b)r[b]=_*o[h+b]+y*o[c+b]+T*o[l+b]+v*o[f+b];return r}},Eh=class extends hr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},wh=class extends hr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ah=class extends hr{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),g=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let g=o[c+m],p=o[l+m],_=u*d+m*2,y=f[_],T=f[_+1],v=t*d+m*2,b=h[v],E=h[v+1],x=Xx(n,e,y,b,i);r[m]=Qg(x,g,T,E,p)}return r}};Ei=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Qc(t.settings)&&(n.settings={inTangents:Fo(t.settings.inTangents,Array),outTangents:Fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ah(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case fh:e=this.InterpolantFactoryMethodLinear;break;case nh:e=this.InterpolantFactoryMethodSmooth;break;case vf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return fh;case this.InterpolantFactoryMethodSmooth:return nh;case this.InterpolantFactoryMethodBezier:return vf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Qc(this.settings)&&(sg(this.settings.inTangents,t),sg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Qc(this.settings)&&(rg(this.settings.inTangents,t),rg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ox(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[d+m]||g!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Qc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=fh;ur=class extends Ei{constructor(t,e,n){super(t,e,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ka;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;Rh=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}};Rh.prototype.ValueTypeName="color";Ch=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}};Ch.prototype.ValueTypeName="number";Ph=class extends hr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},fl=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ph(this.times,this.values,this.getValueSize(),t)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;dr=class extends Ei{constructor(t,e,n){super(t,e,n)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Ka;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;Ih=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}};Ih.prototype.ValueTypeName="vector";Dh=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},t_=new Dh,Nh=class{constructor(t){this.manager=t!==void 0?t:t_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";Jo=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yf=new Le,og=new z,ag=new z,pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;og.setFromMatrixPosition(t.matrixWorld),e.position.copy(og),ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ag),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){yf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ho||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(yf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},th=new z,eh=new bi,ss=new z,ml=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(th,eh,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,eh,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(th,eh,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,eh,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rr=new z,lg=new kt,cg=new kt,vn=class extends ml{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,lg,cg),e.subVectors(cg,lg)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tf=class extends pl{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},Zi=class extends Jo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},gl=class extends ml{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ef=class extends pl{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_l=class extends Jo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Bo=-90,ko=1,$o=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vn(Bo,ko,t,e);i.layers=this.layers,this.add(i);let r=new vn(Bo,ko,t,e);r.layers=this.layers,this.add(r);let o=new vn(Bo,ko,t,e);o.layers=this.layers,this.add(o);let a=new vn(Bo,ko,t,e);a.layers=this.layers,this.add(a);let l=new vn(Bo,ko,t,e);l.layers=this.layers,this.add(l);let c=new vn(Bo,ko,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Oh=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},sp="\\[\\]\\.:\\/",Yx=new RegExp("["+sp+"]","g"),rp="[^"+sp+"]",qx="[^"+sp.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",rp),Jx=/(WCOD+)?/.source.replace("WCOD",qx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rp),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rp),jx=new RegExp("^"+Zx+Jx+$x+Kx+"$"),Qx=["material","materials","bones","map"],wf=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(t){let e=jx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=wf;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Tb=new Float32Array(1),hg=new Le,xl=class{constructor(t,e,n=0,i=1/0){this.ray=new Ds(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hg),this}intersectObject(t,e=!0,n=[]){return Af(t,this,n,e),n.sort(ug),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Af(t[i],this,n,e);return n.sort(ug),n}};Ko=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},up=class up{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};up.prototype.isMatrix2=!0;Rf=up,yl=class extends Lh{constructor(t=10,e=10,n=4473924,i=8947848){n=new Gt(n),i=new Gt(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,u=0,m=-a;d<=e;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let g=d===r?n:i;g.toArray(c,u),u+=3,g.toArray(c,u),u+=3,g.toArray(c,u),u+=3,g.toArray(c,u),u+=3}let h=new Qn;h.setAttribute("position",new qe(l,3)),h.setAttribute("color",new qe(c,3));let f=new al({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},vl=class extends Yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function M_(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ny(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],g=f[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let g=f[u];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function FL(s,t,e,n,i,r){let o=new Gt(0),a=i===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let v=y.backgroundBlurriness>0;T=t.get(T,v)}return T}function m(y){let T=!1,v=u(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),T=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,T){let v=u(T);v&&v.isCubeTexture?(c===void 0&&(c=new $t(new ti(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:eo(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(UL.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(S_),c.material.toneMapped=ae.getTransfer(v.colorSpace)!==ve,(h!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new Zr(2,2),new ls({name:"BackgroundMaterial",uniforms:eo(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ae.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,T){y.getRGB(bu,ip(s)),e.buffers.color.setClear(bu.r,bu.g,bu.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:g,dispose:_}}function BL(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(N,D,H,P,G){let F=!1,O=f(N,P,H,D);r!==O&&(r=O,c(r.object)),F=u(N,P,H,G),F&&m(N,P,H,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(N,D,H,P),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function f(N,D,H,P){let G=P.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let O=N.isInstancedMesh===!0?N.id:0,K=F[O];K===void 0&&(K={},F[O]=K);let k=K[H.id];k===void 0&&(k={},K[H.id]=k);let R=k[G];return R===void 0&&(R=d(l()),k[G]=R),R}function d(N){let D=[],H=[],P=[];for(let G=0;G<e;G++)D[G]=0,H[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:P,object:N,attributes:{},index:null}}function u(N,D,H,P){let G=r.attributes,F=D.attributes,O=0,K=H.getAttributes();for(let k in K)if(K[k].location>=0){let $=G[k],rt=F[k];if(rt===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor)),$===void 0||$.attribute!==rt||rt&&$.data!==rt.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function m(N,D,H,P){let G={},F=D.attributes,O=0,K=H.getAttributes();for(let k in K)if(K[k].location>=0){let $=F[k];$===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let rt={};rt.attribute=$,$&&$.data&&(rt.data=$.data),G[k]=rt,O++}r.attributes=G,r.attributesNum=O,r.index=P}function g(){let N=r.newAttributes;for(let D=0,H=N.length;D<H;D++)N[D]=0}function p(N){_(N,0)}function _(N,D){let H=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;H[N]=1,P[N]===0&&(s.enableVertexAttribArray(N),P[N]=1),G[N]!==D&&(s.vertexAttribDivisor(N,D),G[N]=D)}function y(){let N=r.newAttributes,D=r.enabledAttributes;for(let H=0,P=D.length;H<P;H++)D[H]!==N[H]&&(s.disableVertexAttribArray(H),D[H]=0)}function T(N,D,H,P,G,F,O){O===!0?s.vertexAttribIPointer(N,D,H,G,F):s.vertexAttribPointer(N,D,H,P,G,F)}function v(N,D,H,P){g();let G=P.attributes,F=H.getAttributes(),O=D.defaultAttributeValues;for(let K in F){let k=F[K];if(k.location>=0){let R=G[K];if(R===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(R=N.instanceColor)),R!==void 0){let $=R.normalized,rt=R.itemSize,Rt=t.get(R);if(Rt===void 0)continue;let q=Rt.buffer,lt=Rt.type,xt=Rt.bytesPerElement,bt=lt===s.INT||lt===s.UNSIGNED_INT||R.gpuType===Gh;if(R.isInterleavedBufferAttribute){let ot=R.data,Dt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,he=R.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ct=0;Ct<k.locationSize;Ct++)_(k.location+Ct,ot.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)p(k.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ct=0;Ct<k.locationSize;Ct++)T(k.location+Ct,rt/k.locationSize,lt,$,Dt*xt,(he+rt/k.locationSize*Ct)*xt,bt)}else{if(R.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)_(k.location+ot,R.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ot=0;ot<k.locationSize;ot++)T(k.location+ot,rt/k.locationSize,lt,$,rt*xt,rt/k.locationSize*ot*xt,bt)}}else if(O!==void 0){let $=O[K];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(k.location,$);break;case 3:s.vertexAttrib3fv(k.location,$);break;case 4:s.vertexAttrib4fv(k.location,$);break;default:s.vertexAttrib1fv(k.location,$)}}}}y()}function b(){C();for(let N in n){let D=n[N];for(let H in D){let P=D[H];for(let G in P){let F=P[G];for(let O in F)h(F[O].object),delete F[O];delete P[G]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let H in D){let P=D[H];for(let G in P){let F=P[G];for(let O in F)h(F[O].object),delete F[O];delete P[G]}}delete n[N.id]}function x(N){for(let D in n){let H=n[D];for(let P in H){let G=H[P];if(G[N.id]===void 0)continue;let F=G[N.id];for(let O in F)h(F[O].object),delete F[O];delete G[N.id]}}}function M(N){for(let D in n){let H=n[D],P=N.isInstancedMesh===!0?N.id:0,G=H[P];if(G!==void 0){for(let F in G){let O=G[F];for(let K in O)h(O[K].object),delete O[K];delete G[F]}delete H[P],Object.keys(H).length===0&&delete n[D]}}}function C(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function kL(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zL(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Ki&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hi&&x!==Fi&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:b,samples:E}}function GL(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Si,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,_=s.get(f);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,T=y*4,v=_.clippingState||null;l.value=v,v=h(m,d,T,u);for(let b=0;b!==T;++b)v[b]=e[b];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let _=u+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<_)&&(p=new Float32Array(_));for(let T=0,v=u;T!==g;++T,v+=4)o.copy(f[T]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function n_(s,t,e){return new Dl(s,{minFilter:Us,generateMipmaps:t,type:$i,colorSpace:ja,depthBuffer:e})}function Nl(s,t,e){return new ls({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:wn,blending:$r,depthTest:!1,depthWrite:!1})}function qL(){return Nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b_}u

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
	`)}function ZL(){return Nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T_}},`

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
	`)}function JL(){return Nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VL}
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
	`)}function i_(){return Nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s_(){return Nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $L(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Bh||u===kh)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let g=new Dl(m.height);return g.fromEquirectangularTexture(s,d),t.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Bh||u===kh,g=u===Qr||u===ta;if(m||g){let p=e.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new _r(s)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new _r(s)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===Bh?d.mapping=Qr:u===kh&&(d.mapping=ta),d}function l(d){let u=0,m=6;for(let g=0;g<m;g++)d[g]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function KL(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Yr("WebGLRenderer: "+n+" extension not supported."),i}}}function jL(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)t.update(g[p],s.ARRAY_BUFFER)}function f(m){let g=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let y=g!==null?g.array.length:p.array.length/3-1,T=p.count>=65535?il:nl,v=new T(Math.ceil(y/3)*6,1),b=v.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,C=0;M<y;M+=3){let w=x[M+0],N=x[M+1],D=x[M+2];b[C++]=w,b[C++]=N,b[C++]=N,b[C++]=D,b[C++]=D,b[C++]=w}}else{_=p.version;for(let x=0,M=0;x<y;x+=3){let C=x+0,w=x+1,N=x+2;b[M++]=C,b[M++]=w,b[M++]=w,b[M++]=N,b[M++]=N,b[M++]=C}}v.version=_;let E=r.get(m);E&&t.remove(E),r.set(m,v)}function d(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in i){let g=i[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function QL(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let g=0;for(let p=0;p<u;p++)g+=d[p];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function eM(s,t,e){let n=new WeakMap,i=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;u===!0&&(T=1),m===!0&&(T=2),g===!0&&(T=3);let v=a.attributes.position.count*T,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*f),x=new el(E,v,b,f);x.type=Fi,x.needsUpdate=!0;let M=T*4;for(let w=0;w<f;w++){let N=p[w],D=_[w],H=y[w],P=v*b*4*w;for(let G=0;G<N.count;G++){let F=G*M;u===!0&&(i.fromBufferAttribute(N,G),E[P+F+0]=i.x,E[P+F+1]=i.y,E[P+F+2]=i.z,E[P+F+3]=0),m===!0&&(i.fromBufferAttribute(D,G),E[P+F+4]=i.x,E[P+F+5]=i.y,E[P+F+6]=i.z,E[P+F+7]=0),g===!0&&(i.fromBufferAttribute(H,G),E[P+F+8]=i.x,E[P+F+9]=i.y,E[P+F+10]=i.z,E[P+F+11]=H.itemSize===4?i.w:1)}}d={count:f,texture:x,size:new kt(v,b)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function nM(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function sM(s,t,e,n,i,r){let o=new Ti(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qn;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let f=new Mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(h,f),u=new gl(-1,1,1,-1,0,1),m=null,g=null,p=!1,_,y=null,T=[],v=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let x=0;x<T.length;x++){let M=T[x];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){T=b,v=T.length>0&&T[0].isRenderPass===!0;let E=o.width,x=o.height;T.length>0&&a===null&&(a=new Ti(E,x,{type:$i,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(E,x,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&T.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ns(E,x),r===!0&&(c.format=Fs,c.type=to)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<T.length;C++){let w=T[C];w.setSize&&w.setSize(E,x),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===hs&&T.length===0)return!1;if(y=E,E!==null){let x=E.width,M=E.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=hs,!0},this.hasRenderPass=function(){return v},this.end=function(b,E){b.toneMapping=_,p=!0;let x=o,M=a;for(let C=0;C<T.length;C++){let w=T[C];w.enabled!==!1&&(w.render(b,M,x,E),w.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,f.defines={},ae.getTransfer(m)===ve&&(f.defines.SRGB_TRANSFER="");let C=iM[g];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(d,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function ra(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=r_[i];if(r===void 0&&(r=new Float32Array(i),r_[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function fn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function pn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Eu(s,t){let e=o_[t];e===void 0&&(e=new Int32Array(t),o_[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function oM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2fv(this.addr,t),pn(e,t)}}function aM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;s.uniform3fv(this.addr,t),pn(e,t)}}function lM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4fv(this.addr,t),pn(e,t)}}function cM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;c_.set(n),s.uniformMatrix2fv(this.addr,!1,c_),pn(e,n)}}function hM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;l_.set(n),s.uniformMatrix3fv(this.addr,!1,l_),pn(e,n)}}function uM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;a_.set(n),s.uniformMatrix4fv(this.addr,!1,a_),pn(e,n)}}function dM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2iv(this.addr,t),pn(e,t)}}function pM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3iv(this.addr,t),pn(e,t)}}function mM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4iv(this.addr,t),pn(e,t)}}function gM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2uiv(this.addr,t),pn(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3uiv(this.addr,t),pn(e,t)}}function yM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4uiv(this.addr,t),pn(e,t)}}function wu(s){return s.version===0&&(s.compareFunction=$f,s.needsUpdate=!0),s}function vM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wu(w_):r=E_,e.setTexture2D(t||r,i)}function LM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||C_,i)}function MM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wu(A_):r=P_,e.setTextureCube(t||r,i)}function SM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||R_,i)}function bM(s){switch(s){case 5126:return rM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return _M;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function TM(s,t){s.uniform1fv(this.addr,t)}function EM(s,t){let e=ra(t,this.size,2);s.uniform2fv(this.addr,e)}function wM(s,t){let e=ra(t,this.size,3);s.uniform3fv(this.addr,e)}function AM(s,t){let e=ra(t,this.size,4);s.uniform4fv(this.addr,e)}function RM(s,t){let e=ra(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function CM(s,t){let e=ra(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function PM(s,t){let e=ra(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function IM(s,t){s.uniform1iv(this.addr,t)}function DM(s,t){s.uniform2iv(this.addr,t)}function NM(s,t){s.uniform3iv(this.addr,t)}function OM(s,t){s.uniform4iv(this.addr,t)}function UM(s,t){s.uniform1uiv(this.addr,t)}function FM(s,t){s.uniform2uiv(this.addr,t)}function BM(s,t){s.uniform3uiv(this.addr,t)}function kM(s,t){s.uniform4uiv(this.addr,t)}function zM(s,t,e){let n=this.cache,i=t.length,r=Eu(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=wu(w_):o=E_;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function GM(s,t,e){let n=this.cache,i=t.length,r=Eu(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||C_,r[o])}function HM(s,t,e){let n=this.cache,i=t.length,r=Eu(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=wu(A_):o=P_;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function VM(s,t,e){let n=this.cache,i=t.length,r=Eu(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||R_,r[o])}function WM(s){switch(s){case 5126:return TM;case 35664:return EM;case 35665:return wM;case 35666:return AM;case 35674:return RM;case 35675:return CM;case 35676:return PM;case 5124:case 35670:return IM;case 35667:case 35671:return DM;case 35668:case 35672:return NM;case 35669:case 35673:return OM;case 5125:return UM;case 36294:return FM;case 36295:return BM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return VM}}function h_(s,t){s.seq.push(t),s.map[t.id]=t}function XM(s,t,e){let n=s.name,i=n.length;for(fp.lastIndex=0;;){let r=fp.exec(n),o=fp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){h_(e,c===void 0?new mp(a,s,t):new gp(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new _p(a),h_(e,f)),e=f}}}function u_(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function ZM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function JM(s){ae._getMatrix(d_,ae.workingColorSpace,s);let t=`mat3( ${d_.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Qa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function f_(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ZM(s.getShaderSource(t),a)}else return r}function $M(s,t){let e=JM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function jM(s,t){let e=KM[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function QM(){ae.getLuminanceCoefficients(Tu);let s=Tu.x.toFixed(4),t=Tu.y.toFixed(4),e=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function eS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Il(s){return s!==""}function p_(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function xp(s){return s.replace(iS,sS)}function sS(s,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xp(e)}function g_(s){return s.replace(rS,oS)}function oS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function __(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lS(s){return aS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function hS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function dS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uS[s.combine]||"ENVMAP_BLENDING_NONE"}function fS(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hS(e),f=dS(e),d=tS(e),u=eS(r),m=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Il).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Il).join(`
`),p.length>0&&(p+=`
`)):(g=[__(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),p=[__(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Qt.tonemapping_pars_fragment:"",e.toneMapping!==hs?jM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,$M("linearToOutputTexel",e.outputColorSpace),QM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Il).join(`
`)),o=xp(o),o=p_(o,e),o=m_(o,e),a=xp(a),a=p_(a,e),a=m_(a,e),o=g_(o),a=g_(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,T=_+p+a,v=u_(i,i.VERTEX_SHADER,y),b=u_(i,i.FRAGMENT_SHADER,T);i.attachShader(m,v),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(w){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(v)||"",H=i.getShaderInfoLog(b)||"",P=N.trim(),G=D.trim(),F=H.trim(),O=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,v,b);else{let k=f_(i,v,"vertex"),R=f_(i,b,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+k+`
`+R)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(G===""||F==="")&&(K=!1);K&&(w.diagnostics={runnable:O,programLog:P,vertexShader:{log:G,prefix:g},fragmentShader:{log:F,prefix:p}})}i.deleteShader(v),i.deleteShader(b),x=new ia(i,m),M=nS(i,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,YM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}function mS(s){return s===gr||s===Al||s===Rl}function gS(s,t,e,n,i,r){let o=new Yo,a=new yp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,C,w,N,D){let H=w.fog,P=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||G,F),K=d[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let R=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=R!==void 0?R.length:0,rt=0;P.morphAttributes.position!==void 0&&(rt=1),P.morphAttributes.normal!==void 0&&(rt=2),P.morphAttributes.color!==void 0&&(rt=3);let Rt,q,lt,xt;if(K){let nt=ds[K];Rt=nt.vertexShader,q=nt.fragmentShader}else{Rt=x.vertexShader,q=x.fragmentShader;let nt=a.getVertexShaderStage(x),wt=a.getFragmentShaderStage(x);a.update(x,nt,wt),lt=nt.id,xt=wt.id}let bt=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,Ct=!!x.map,Mt=!!x.matcap,St=!!O,Tt=St&&O.isPMREMTexture===!0,Kt=!!x.aoMap,Vt=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,ie=!!x.normalMap,Ke=!!x.displacementMap,be=!!x.emissiveMap,le=!!x.metalnessMap,ze=!!x.roughnessMap,Je=x.anisotropy>0,B=x.clearcoat>0,pe=x.diffuseRoughness>0,ue=x.dispersion>0,Wt=x.retroreflectivity>0,ft=x.iridescence>0,fe=x.sheen>0,Ut=x.transmission>0,zt=Je&&!!x.anisotropyMap,A=B&&!!x.clearcoatMap,L=B&&!!x.clearcoatNormalMap,W=B&&!!x.clearcoatRoughnessMap,at=pe&&!!x.diffuseRoughnessMap,it=ft&&!!x.iridescenceMap,dt=ft&&!!x.iridescenceThicknessMap,_t=fe&&!!x.sheenColorMap,X=fe&&!!x.sheenRoughnessMap,tt=!!x.specularMap,ut=!!x.specularColorMap,I=!!x.specularIntensityMap,Q=Ut&&!!x.transmissionMap,j=Ut&&!!x.thicknessMap,pt=!!x.gradientMap,ht=!!x.alphaMap,mt=x.alphaTest>0,ct=!!x.alphaHash,gt=!!x.extensions,st=hs;x.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(st=s.toneMapping);let et=Tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,yt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:q,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Mt,envMap:St,envMapMode:St&&O.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?et.length-1:null,envMapSize:Tt?et[0].width:null,aoMap:Kt,lightMap:Vt,bumpMap:Z,normalMap:ie,displacementMap:Ke,emissiveMap:be,normalMapObjectSpace:ie&&x.normalMapType===Fg,normalMapTangentSpace:ie&&x.normalMapType===Cl,packedNormalMap:ie&&x.normalMapType===Cl&&mS(x.normalMap.format),metalnessMap:le,roughnessMap:ze,anisotropy:Je,anisotropyMap:zt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:L,clearcoatRoughnessMap:W,diffuseRoughness:pe,diffuseRoughnessMap:at,dispersion:ue,retroreflection:Wt,iridescence:ft,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:fe,sheenColorMap:_t,sheenRoughnessMap:X,specularMap:tt,specularColorMap:ut,specularIntensityMap:I,transmission:Ut,transmissionMap:Q,thicknessMap:j,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Qo&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:ct,combine:x.combine,mapUv:Ct&&u(x.map.channel),aoMapUv:Kt&&u(x.aoMap.channel),lightMapUv:Vt&&u(x.lightMap.channel),bumpMapUv:Z&&u(x.bumpMap.channel),normalMapUv:ie&&u(x.normalMap.channel),displacementMapUv:Ke&&u(x.displacementMap.channel),emissiveMapUv:be&&u(x.emissiveMap.channel),metalnessMapUv:le&&u(x.metalnessMap.channel),roughnessMapUv:ze&&u(x.roughnessMap.channel),anisotropyMapUv:zt&&u(x.anisotropyMap.channel),clearcoatMapUv:A&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:L&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&u(x.sheenRoughnessMap.channel),specularMapUv:tt&&u(x.specularMap.channel),specularColorMapUv:ut&&u(x.specularColorMap.channel),specularIntensityMapUv:I&&u(x.specularIntensityMap.channel),transmissionMapUv:Q&&u(x.transmissionMap.channel),thicknessMapUv:j&&u(x.thicknessMap.channel),alphaMapUv:ht&&u(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ie||Je),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ct||ht),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:be&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cs,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&x.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(M,x),_(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=d[x.type],C;if(M){let w=ds[M];C=jg.clone(w.uniforms)}else C=x.uniforms;return C}function T(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new fS(s,M,x,i),c.push(C),h.set(M,C)),C}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function _S(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function xS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function x_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function y_(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,g,p,_){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:p,group:_},s[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=m,y.materialVariant=o(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=p,y.group=_),t++,y}function l(d,u,m,g,p,_,y){y.reversedDepth===!0&&(p=-p);let T=a(d,u,m,g,p,_);m.transmission>0?n.push(T):m.transparent===!0?i.push(T):e.push(T)}function c(d,u,m,g,p,_){let y=a(d,u,m,g,p,_);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||xS),n.length>1&&n.sort(u||x_),i.length>1&&i.sort(u||x_)}function f(){for(let d=t,u=s.length;d<u;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function yS(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new y_,s.set(n,[o])):i>=r.length?(o=new y_,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function vS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Gt};break;case"SpotLight":e={position:new z,direction:new z,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function LS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function SS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bS(s){let t=new vS,e=LS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,r=new Le,o=new Le;function a(c){let h=0,f=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,m=0,g=0,p=0,_=0,y=0,T=0,v=0,b=0,E=0,x=0,M=0,C=0,w=0;c.sort(SS);for(let D=0,H=c.length;D<H;D++){let P=c[D],G=P.color,F=P.intensity,O=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gr?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*F,f+=G.g*F,d+=G.b*F;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],F);w++}else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let R=P.shadow,$=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=K;let rt=R.getViewportCount();for(let Rt=0;Rt<rt;Rt++)n.sunShadowMatrix[g+Rt]=R.getMatrix(Rt),n.sunShadowCascade[g+Rt]=R._cascadeData[Rt];g+=rt,m++}n.sun[u]=k,u++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let R=P.shadow,$=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=k,p++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(G).multiplyScalar(F),k.distance=O,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[y]=k;let R=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,R.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=R.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=K,x++}y++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(G).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=k,T++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let R=P.shadow,$=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,$.shadowCameraNear=R.camera.near,$.shadowCameraFar=R.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=P.shadow.matrix,E++}n.point[_]=k,_++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[v]=k,v++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let N=n.hash;(N.sunLength!==u||N.directionalLength!==p||N.pointLength!==_||N.spotLength!==y||N.rectAreaLength!==T||N.hemiLength!==v||N.numSunShadows!==m||N.numDirectionalShadows!==b||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==M||N.numLightProbes!==w)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=_,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,N.sunLength=u,N.directionalLength=p,N.pointLength=_,N.spotLength=y,N.rectAreaLength=T,N.hemiLength=v,N.numSunShadows=m,N.numDirectionalShadows=b,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=w,n.version=MS++)}function l(c,h){let f=0,d=0,u=0,m=0,g=0,p=0,_=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let v=c[y];if(v.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),f++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),d++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),m++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),o.identity(),r.copy(v.matrixWorld),r.premultiply(_),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function v_(s){let t=new bS(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function TS(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new v_(s),t.set(i,[a])):r>=o.length?(a=new v_(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function CS(s,t,e){let n=new ar,i=new kt,r=new kt,o=new Ne,a=new Sh,l=new bh,c={},h=e.maxTextureSize,f={[mr]:wn,[wn]:mr,[cs]:cs},d=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:ES,fragmentShader:wS}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Qn;m.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $t(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let _=this.type;this.render=function(E,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===pg&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ll);let C=s.getRenderTarget(),w=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),D=s.state;D.setBlending($r),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let H=_!==this.type;H&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){let F=E[P],O=F.shadow;if(O===void 0){Bt("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let K=O.getFrameExtents();i.multiply(K),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,O.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===jo){if(F.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ti(i.x,i.y,{format:gr,type:$i,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new Ns(i.x,i.y,Fi),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=Ps,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ln,O.map.depthTexture.magFilter=Ln}else F.isPointLight?(O.map=new Dl(i.x),O.map.depthTexture=new hl(i.x,Ji)):(O.map=new Ti(i.x,i.y),O.map.depthTexture=new Ns(i.x,i.y,Ji)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=Ps,this.type===Ll?(O.map.depthTexture.compareFunction=k?Jf:Zf,O.map.depthTexture.minFilter=Kn,O.map.depthTexture.magFilter=Kn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ln,O.map.depthTexture.magFilter=Ln);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let R=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,M);let $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let rt=0;rt<R;rt++){let Rt=O.getCamera(rt);if(F.isPointLight){let q=O.camera,lt=O.matrix,xt=F.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),Pl.setFromMatrixPosition(F.matrixWorld),q.position.copy(Pl),pp.copy(q.position),pp.add(AS[rt]),q.up.copy(RS[rt]),q.lookAt(pp),q.updateMatrixWorld(),lt.makeTranslation(-Pl.x,-Pl.y,-Pl.z),L_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(L_,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,rt),s.clear();else{rt===0&&(s.setRenderTarget(O.map),s.clear());let q=O.getViewport(rt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(o)}n=O.getFrustum(rt),v(x,M,Rt,F,$,this.type)}O.isPointLightShadow!==!0&&this.type===jo&&y(O,M),O.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(C,w,N)};function y(E,x){let M=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ti(i.x,i.y,{format:gr,type:$i}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,M,d,g,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,M,u,g,null)}function T(E,x,M,C){let w=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)w=N;else if(w=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=w.uuid,H=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let G=P[H];G===void 0&&(G=w.clone(),P[H]=G,x.addEventListener("dispose",b)),w=G}if(w.visible=x.visible,w.wireframe=x.wireframe,C===jo?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=M}return w}function v(E,x,M,C,w,N){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===jo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=t.update(E),G=E.material;if(Array.isArray(G)){let F=P.groups;for(let O=0,K=F.length;O<K;O++){let k=F[O],R=G[k.materialIndex];if(R&&R.visible){let $=T(E,R,C,N);E.onBeforeShadow(s,E,x,M,P,$,k),s.renderBufferDirect(M,null,P,$,E,k),E.onAfterShadow(s,E,x,M,P,$,k)}}}else if(G.visible){let F=T(E,G,C,N);E.onBeforeShadow(s,E,x,M,P,F,null),s.renderBufferDirect(M,null,P,F,E,null),E.onAfterShadow(s,E,x,M,P,F,null)}}let H=E.children;for(let P=0,G=H.length;P<G;P++)v(H[P],x,M,C,w,N)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],w=E.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function PS(s,t){function e(){let I=!1,Q=new Ne,j=null,pt=new Ne(0,0,0,0);return{setMask:function(ht){j!==ht&&!I&&(s.colorMask(ht,ht,ht,ht),j=ht)},setLocked:function(ht){I=ht},setClear:function(ht,mt,ct,gt,st){st===!0&&(ht*=gt,mt*=gt,ct*=gt),Q.set(ht,mt,ct,gt),pt.equals(Q)===!1&&(s.clearColor(ht,mt,ct,gt),pt.copy(Q))},reset:function(){I=!1,j=null,pt.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,j=null,pt=null,ht=null;return{setReversed:function(mt){if(Q!==mt){let ct=t.get("EXT_clip_control");mt?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),Q=mt;let gt=ht;ht=null,this.setClear(gt)}},getReversed:function(){return Q},setTest:function(mt){mt?ot(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(mt){j!==mt&&!I&&(s.depthMask(mt),j=mt)},setFunc:function(mt){if(Q&&(mt=Zg[mt]),pt!==mt){switch(mt){case sh:s.depthFunc(s.NEVER);break;case rh:s.depthFunc(s.ALWAYS);break;case oh:s.depthFunc(s.LESS);break;case Go:s.depthFunc(s.LEQUAL);break;case ah:s.depthFunc(s.EQUAL);break;case lh:s.depthFunc(s.GEQUAL);break;case ch:s.depthFunc(s.GREATER);break;case hh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=mt}},setLocked:function(mt){I=mt},setClear:function(mt){ht!==mt&&(ht=mt,Q&&(mt=1-mt),s.clearDepth(mt))},reset:function(){I=!1,j=null,pt=null,ht=null,Q=!1}}}function i(){let I=!1,Q=null,j=null,pt=null,ht=null,mt=null,ct=null,gt=null,st=null;return{setTest:function(et){I||(et?ot(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(et){Q!==et&&!I&&(s.stencilMask(et),Q=et)},setFunc:function(et,yt,nt){(j!==et||pt!==yt||ht!==nt)&&(s.stencilFunc(et,yt,nt),j=et,pt=yt,ht=nt)},setOp:function(et,yt,nt){(mt!==et||ct!==yt||gt!==nt)&&(s.stencilOp(et,yt,nt),mt=et,ct=yt,gt=nt)},setLocked:function(et){I=et},setClear:function(et){st!==et&&(s.clearStencil(et),st=et)},reset:function(){I=!1,Q=null,j=null,pt=null,ht=null,mt=null,ct=null,gt=null,st=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],g=null,p=!1,_=null,y=null,T=null,v=null,b=null,E=null,x=null,M=new Gt(0,0,0),C=0,w=!1,N=null,D=null,H=null,P=null,G=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=K>=2);let R=null,$={},rt=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),q=new Ne().fromArray(rt),lt=new Ne().fromArray(Rt);function xt(I,Q,j,pt){let ht=new Uint8Array(4),mt=s.createTexture();s.bindTexture(I,mt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<j;ct++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(Q+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return mt}let bt={};bt[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),o.setFunc(Go),Z(!1),ie(Cf),ot(s.CULL_FACE),Kt($r);function ot(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Dt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function he(I,Q){return d[I]!==Q?(s.bindFramebuffer(I,Q),d[I]=Q,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ct(I,Q){let j=m,pt=!1;if(I){j=u.get(Q),j===void 0&&(j=[],u.set(Q,j));let ht=I.textures;if(j.length!==ht.length||j[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,ct=ht.length;mt<ct;mt++)j[mt]=s.COLOR_ATTACHMENT0+mt;j.length=ht.length,pt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,pt=!0);pt&&s.drawBuffers(j)}function Mt(I){return g!==I?(s.useProgram(I),g=I,!0):!1}let St={[Kr]:s.FUNC_ADD,[gg]:s.FUNC_SUBTRACT,[_g]:s.FUNC_REVERSE_SUBTRACT};St[xg]=s.MIN,St[yg]=s.MAX;let Tt={[vg]:s.ZERO,[Lg]:s.ONE,[Mg]:s.SRC_COLOR,[Df]:s.SRC_ALPHA,[Ag]:s.SRC_ALPHA_SATURATE,[Eg]:s.DST_COLOR,[bg]:s.DST_ALPHA,[Sg]:s.ONE_MINUS_SRC_COLOR,[Nf]:s.ONE_MINUS_SRC_ALPHA,[wg]:s.ONE_MINUS_DST_COLOR,[Tg]:s.ONE_MINUS_DST_ALPHA,[Rg]:s.CONSTANT_COLOR,[Cg]:s.ONE_MINUS_CONSTANT_COLOR,[Pg]:s.CONSTANT_ALPHA,[Ig]:s.ONE_MINUS_CONSTANT_ALPHA};function Kt(I,Q,j,pt,ht,mt,ct,gt,st,et){if(I===$r){p===!0&&(Dt(s.BLEND),p=!1);return}if(p===!1&&(ot(s.BLEND),p=!0),I!==mg){if(I!==_||et!==w){if((y!==Kr||b!==Kr)&&(s.blendEquation(s.FUNC_ADD),y=Kr,b=Kr),et)switch(I){case Qo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ml:s.blendFunc(s.ONE,s.ONE);break;case Pf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case If:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Qo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ml:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pf:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case If:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}T=null,v=null,E=null,x=null,M.set(0,0,0),C=0,_=I,w=et}return}ht=ht||Q,mt=mt||j,ct=ct||pt,(Q!==y||ht!==b)&&(s.blendEquationSeparate(St[Q],St[ht]),y=Q,b=ht),(j!==T||pt!==v||mt!==E||ct!==x)&&(s.blendFuncSeparate(Tt[j],Tt[pt],Tt[mt],Tt[ct]),T=j,v=pt,E=mt,x=ct),(gt.equals(M)===!1||st!==C)&&(s.blendColor(gt.r,gt.g,gt.b,st),M.copy(gt),C=st),_=I,w=!1}function Vt(I,Q){I.side===cs?Dt(s.CULL_FACE):ot(s.CULL_FACE);let j=I.side===wn;Q&&(j=!j),Z(j),I.blending===Qo&&I.transparent===!1?Kt($r):Kt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;a.setTest(pt),pt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function ie(I){I!==dg?(ot(s.CULL_FACE),I!==D&&(I===Cf?s.cullFace(s.BACK):I===fg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),D=I}function Ke(I){I!==H&&(O&&s.lineWidth(I),H=I)}function be(I,Q,j){I?(ot(s.POLYGON_OFFSET_FILL),(P!==Q||G!==j)&&(P=Q,G=j,o.getReversed()&&(Q=-Q,j=-j),s.polygonOffset(Q,j))):Dt(s.POLYGON_OFFSET_FILL)}function le(I){I?ot(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function ze(I){I===void 0&&(I=s.TEXTURE0+F-1),R!==I&&(s.activeTexture(I),R=I)}function Je(I,Q,j){j===void 0&&(R===null?j=s.TEXTURE0+F-1:j=R);let pt=$[j];pt===void 0&&(pt={type:void 0,texture:void 0},$[j]=pt),(pt.type!==I||pt.texture!==Q)&&(R!==j&&(s.activeTexture(j),R=j),s.bindTexture(I,Q||bt[I]),pt.type=I,pt.texture=Q)}function B(){let I=$[R];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Wt(){try{s.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ft(){try{s.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function fe(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function zt(){try{s.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function L(){try{s.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function W(){try{s.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function at(I){return f[I]!==void 0?f[I]:s.getParameter(I)}function it(I,Q){f[I]!==Q&&(s.pixelStorei(I,Q),f[I]=Q)}function dt(I){q.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function _t(I){lt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function X(I,Q){let j=c.get(Q);j===void 0&&(j=new WeakMap,c.set(Q,j));let pt=j.get(I);pt===void 0&&(pt=s.getUniformBlockIndex(Q,I.name),s.uniformBlockBinding(Q,pt,pt),j.set(I,pt))}function tt(I,Q,j){let ht=c.get(Q).get(I);l[ht]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,j),l[ht]=j)}function ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},R=null,$={},d={},l={},u=new WeakMap,m=[],g=null,p=!1,_=null,y=null,T=null,v=null,b=null,E=null,x=null,M=new Gt(0,0,0),C=0,w=!1,N=null,D=null,H=null,P=null,G=null,q.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Dt,bindFramebuffer:he,drawBuffers:Ct,useProgram:Mt,setBlending:Kt,setMaterial:Vt,setFlipSided:Z,setCullFace:ie,setLineWidth:Ke,setPolygonOffset:be,setScissorTest:le,activeTexture:ze,bindTexture:Je,unbindTexture:B,compressedTexImage2D:pe,compressedTexImage3D:ue,texImage2D:L,texImage3D:W,pixelStorei:it,getParameter:at,updateUBOMapping:X,uniformBlockBinding:tt,texStorage2D:zt,texStorage3D:A,texSubImage2D:Wt,texSubImage3D:ft,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ut,scissor:dt,viewport:_t,reset:ut}}function IS(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,g=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,L){return p?new OffscreenCanvas(A,L):tl("canvas")}function y(A,L,W){let at=1,it=zt(A);if((it.width>W||it.height>W)&&(at=W/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(at*it.width),_t=Math.floor(at*it.height);d===void 0&&(d=_(dt,_t));let X=L?_(dt,_t):d;return X.width=dt,X.height=_t,X.getContext("2d").drawImage(A,0,0,dt,_t),Bt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+_t+")."),X}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function T(A){return A.generateMipmaps}function v(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,L,W,at,it,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let _t;at&&(_t=t.get("EXT_texture_norm16"),_t||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=L;if(L===s.RED&&(W===s.FLOAT&&(X=s.R32F),W===s.HALF_FLOAT&&(X=s.R16F),W===s.UNSIGNED_BYTE&&(X=s.R8),W===s.UNSIGNED_SHORT&&_t&&(X=_t.R16_EXT),W===s.SHORT&&_t&&(X=_t.R16_SNORM_EXT)),L===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.R8UI),W===s.UNSIGNED_SHORT&&(X=s.R16UI),W===s.UNSIGNED_INT&&(X=s.R32UI),W===s.BYTE&&(X=s.R8I),W===s.SHORT&&(X=s.R16I),W===s.INT&&(X=s.R32I)),L===s.RG&&(W===s.FLOAT&&(X=s.RG32F),W===s.HALF_FLOAT&&(X=s.RG16F),W===s.UNSIGNED_BYTE&&(X=s.RG8),W===s.UNSIGNED_SHORT&&_t&&(X=_t.RG16_EXT),W===s.SHORT&&_t&&(X=_t.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RG8UI),W===s.UNSIGNED_SHORT&&(X=s.RG16UI),W===s.UNSIGNED_INT&&(X=s.RG32UI),W===s.BYTE&&(X=s.RG8I),W===s.SHORT&&(X=s.RG16I),W===s.INT&&(X=s.RG32I)),L===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGB8UI),W===s.UNSIGNED_SHORT&&(X=s.RGB16UI),W===s.UNSIGNED_INT&&(X=s.RGB32UI),W===s.BYTE&&(X=s.RGB8I),W===s.SHORT&&(X=s.RGB16I),W===s.INT&&(X=s.RGB32I)),L===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),W===s.UNSIGNED_INT&&(X=s.RGBA32UI),W===s.BYTE&&(X=s.RGBA8I),W===s.SHORT&&(X=s.RGBA16I),W===s.INT&&(X=s.RGBA32I)),L===s.RGB&&(W===s.UNSIGNED_SHORT&&_t&&(X=_t.RGB16_EXT),W===s.SHORT&&_t&&(X=_t.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),L===s.RGBA){let tt=dt?Qa:ae.getTransfer(it);W===s.FLOAT&&(X=s.RGBA32F),W===s.HALF_FLOAT&&(X=s.RGBA16F),W===s.UNSIGNED_BYTE&&(X=tt===ve?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&_t&&(X=_t.RGBA16_EXT),W===s.SHORT&&_t&&(X=_t.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(A,L){let W;return A?L===null||L===Ji||L===to?W=s.DEPTH24_STENCIL8:L===Fi?W=s.DEPTH32F_STENCIL8:L===ea&&(W=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ji||L===to?W=s.DEPTH_COMPONENT24:L===Fi?W=s.DEPTH_COMPONENT32F:L===ea&&(W=s.DEPTH_COMPONENT16),W}function M(A,L){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ln&&A.minFilter!==Kn?Math.log2(Math.max(L.width,L.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?L.mipmaps.length:1}function C(A){let L=new WeakRef(A);n.get(A).__ref=L,m.add(L),g.register(A,L,L)}function w(A){let L=n.get(A).__ref;L!==void 0&&(m.delete(L),g.unregister(L))}function N(A){H(A.target)}function D(A){P(A.target)}function H(A){A.removeEventListener("dispose",N),w(A),F(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function P(A){A.removeEventListener("dispose",D),w(A),K(A)}function G(){for(let A of m){let L=A.deref();L!==void 0&&(L.isRenderTarget===!0?P(L):H(L))}m.clear(),f.clear()}function F(A){let L=n.get(A);if(L.__webglInit===void 0)return;let W=A.source,at=u.get(W);if(at){let it=at[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&O(A),Object.keys(at).length===0&&u.delete(W)}n.remove(A)}function O(A){let L=n.get(A);s.deleteTexture(L.__webglTexture);let W=A.source,at=u.get(W);delete at[L.__cacheKey],o.memory.textures--}function K(A){let L=n.get(A);L.__depthDisposeCallback&&L.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&H(W),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(L.__webglFramebuffer[it]))for(let dt=0;dt<L.__webglFramebuffer[it].length;dt++)s.deleteFramebuffer(L.__webglFramebuffer[it][dt]);else s.deleteFramebuffer(L.__webglFramebuffer[it]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[it])}else{if(Array.isArray(L.__webglFramebuffer))for(let it=0;it<L.__webglFramebuffer.length;it++)s.deleteFramebuffer(L.__webglFramebuffer[it]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let it=0;it<L.__webglColorRenderbuffer.length;it++)L.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[it]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let at=A.textures;for(let it=0,dt=at.length;it<dt;it++){let _t=n.get(at[it]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(at[it])}n.remove(A)}let k=0;function R(){k=0}function $(){return k}function rt(A){k=A}function Rt(){let A=k;return A>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,A}function q(A){let L=[];return L.push(A.wrapS),L.push(A.wrapT),L.push(A.wrapR||0),L.push(A.magFilter),L.push(A.minFilter),L.push(A.anisotropy),L.push(A.internalFormat),L.push(A.format),L.push(A.type),L.push(A.generateMipmaps),L.push(A.mipmapsAutoUpdate),L.push(A.premultiplyAlpha),L.push(A.flipY),L.push(A.unpackAlignment),L.push(A.colorSpace),L.join()}function lt(A,L){let W=n.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let at=A.image;if(at===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(W,A,L);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+L)}function xt(A,L){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Vt(W,A,L);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+L)}function bt(A,L){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Vt(W,A,L);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+L)}function ot(A,L){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Z(W,A,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+L)}let Dt={[uh]:s.REPEAT,[rs]:s.CLAMP_TO_EDGE,[dh]:s.MIRRORED_REPEAT},he={[Ln]:s.NEAREST,[Og]:s.NEAREST_MIPMAP_NEAREST,[Sl]:s.NEAREST_MIPMAP_LINEAR,[Kn]:s.LINEAR,[zh]:s.LINEAR_MIPMAP_NEAREST,[Us]:s.LINEAR_MIPMAP_LINEAR},Ct={[kg]:s.NEVER,[$f]:s.ALWAYS,[zg]:s.LESS,[Zf]:s.LEQUAL,[Gg]:s.EQUAL,[Jf]:s.GEQUAL,[Hg]:s.GREATER,[Vg]:s.NOTEQUAL};function Mt(A,L){if(L.type===Fi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Kn||L.magFilter===zh||L.magFilter===Sl||L.magFilter===Us||L.minFilter===Kn||L.minFilter===zh||L.minFilter===Sl||L.minFilter===Us)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Dt[L.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Dt[L.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Dt[L.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,he[L.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,he[L.minFilter]),L.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ct[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ln||L.minFilter!==Sl&&L.minFilter!==Us||L.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function St(A,L){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,L.addEventListener("dispose",N),C(L));let at=L.source,it=u.get(at);it===void 0&&(it={},u.set(at,it));let dt=q(L);if(dt!==A.__cacheKey){it[dt]===void 0&&(it[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[dt].usedTimes++;let _t=it[A.__cacheKey];_t!==void 0&&(it[A.__cacheKey].usedTimes--,_t.usedTimes===0&&O(L)),A.__cacheKey=dt,A.__webglTexture=it[dt].texture}return W}function Tt(A,L,W){return Math.floor(Math.floor(A/W)/L)}function Kt(A,L,W,at){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,W,at,L.data);else{dt.sort((I,Q)=>I.start-Q.start);let _t=0;for(let I=1;I<dt.length;I++){let Q=dt[_t],j=dt[I],pt=Q.start+Q.count,ht=Tt(j.start,L.width,4),mt=Tt(Q.start,L.width,4);j.start<=pt+1&&ht===mt&&Tt(j.start+j.count-1,L.width,4)===ht?Q.count=Math.max(Q.count,j.start+j.count-Q.start):(++_t,dt[_t]=j)}dt.length=_t+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let I=0,Q=dt.length;I<Q;I++){let j=dt[I],pt=Math.floor(j.start/4),ht=Math.ceil(j.count/4),mt=pt%L.width,ct=Math.floor(pt/L.width),gt=ht,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(s.TEXTURE_2D,0,mt,ct,gt,st,W,at,L.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function Vt(A,L,W){let at=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(at=s.TEXTURE_3D);let it=St(A,L),dt=L.source;e.bindTexture(at,A.__webglTexture,s.TEXTURE0+W);let _t=n.get(dt);if(dt.version!==_t.__version||it===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let st=ae.getPrimaries(ae.workingColorSpace),et=L.colorSpace===Bs?null:ae.getPrimaries(L.colorSpace),yt=L.colorSpace===Bs||st===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let tt=y(L.image,!1,i.maxTextureSize);tt=Ut(L,tt);let ut=r.convert(L.format,L.colorSpace),I=r.convert(L.type),Q=E(L.internalFormat,ut,I,L.normalized,L.colorSpace,L.isVideoTexture);Mt(at,L);let j,pt=L.mipmaps,ht=L.isVideoTexture!==!0,mt=_t.__version===void 0||it===!0,ct=dt.dataReady,gt=M(L,tt);if(L.isDepthTexture)Q=x(L.format===Fs,L.type),mt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,Q,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Q,tt.width,tt.height,0,ut,I,null));else if(L.isDataTexture)if(pt.length>0){ht&&mt&&e.texStorage2D(s.TEXTURE_2D,gt,Q,pt[0].width,pt[0].height);for(let st=0,et=pt.length;st<et;st++)j=pt[st],ht?ct&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,j.width,j.height,ut,I,j.data):e.texImage2D(s.TEXTURE_2D,st,Q,j.width,j.height,0,ut,I,j.data);L.generateMipmaps=!1}else ht?(mt&&e.texStorage2D(s.TEXTURE_2D,gt,Q,tt.width,tt.height),ct&&Kt(L,tt,ut,I)):e.texImage2D(s.TEXTURE_2D,0,Q,tt.width,tt.height,0,ut,I,tt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ht&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Q,pt[0].width,pt[0].height,tt.depth);for(let st=0,et=pt.length;st<et;st++)if(j=pt[st],L.format!==Ki)if(ut!==null)if(ht){if(ct)if(L.layerUpdates.size>0){let yt=op(j.width,j.height,L.format,L.type);for(let nt of L.layerUpdates){let wt=j.data.subarray(nt*yt/j.data.BYTES_PER_ELEMENT,(nt+1)*yt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,nt,j.width,j.height,1,ut,wt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,tt.depth,ut,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Q,j.width,j.height,tt.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,tt.depth,ut,I,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Q,j.width,j.height,tt.depth,0,ut,I,j.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{ht&&mt&&e.texStorage2D(s.TEXTURE_2D,gt,Q,pt[0].width,pt[0].height);for(let st=0,et=pt.length;st<et;st++)j=pt[st],L.format!==Ki?ut!==null?ht?ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,j.width,j.height,ut,j.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Q,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?ct&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,j.width,j.height,ut,I,j.data):e.texImage2D(s.TEXTURE_2D,st,Q,j.width,j.height,0,ut,I,j.data)}else if(L.isDataArrayTexture)if(ht){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Q,tt.width,tt.height,tt.depth),ct)if(L.layerUpdates.size>0){let st=op(tt.width,tt.height,L.format,L.type);for(let et of L.layerUpdates){let yt=tt.data.subarray(et*st/tt.data.BYTES_PER_ELEMENT,(et+1)*st/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,tt.width,tt.height,1,ut,I,yt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,I,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,tt.width,tt.height,tt.depth,0,ut,I,tt.data);else if(L.isData3DTexture)ht?(mt&&e.texStorage3D(s.TEXTURE_3D,gt,Q,tt.width,tt.height,tt.depth),ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,I,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Q,tt.width,tt.height,tt.depth,0,ut,I,tt.data);else if(L.isFramebufferTexture){if(mt)if(ht)e.texStorage2D(s.TEXTURE_2D,gt,Q,tt.width,tt.height);else{let st=tt.width,et=tt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(s.TEXTURE_2D,yt,Q,st,et,0,ut,I,null),st>>=1,et>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),tt.parentNode!==st){st.appendChild(tt),f.add(L),st.onpaint=et=>{let yt=et.changedElements;for(let nt of f)yt.includes(nt.image)&&(nt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let yt=s.RGBA,nt=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,yt,nt,wt,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&mt){let st=zt(pt[0]);e.texStorage2D(s.TEXTURE_2D,gt,Q,st.width,st.height)}for(let st=0,et=pt.length;st<et;st++)j=pt[st],ht?ct&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ut,I,j):e.texImage2D(s.TEXTURE_2D,st,Q,ut,I,j);L.generateMipmaps=!1}else if(ht){if(mt){let st=zt(tt);e.texStorage2D(s.TEXTURE_2D,gt,Q,st.width,st.height)}ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,I,tt)}else e.texImage2D(s.TEXTURE_2D,0,Q,ut,I,tt);T(L)&&L.mipmapsAutoUpdate===!0&&v(at),_t.__version=dt.version,L.onUpdate&&L.onUpdate(L)}A.__version=L.version}function Z(A,L,W){if(L.image.length!==6)return;let at=St(A,L),it=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+W);let dt=n.get(it);if(it.version!==dt.__version||at===!0){e.activeTexture(s.TEXTURE0+W);let _t=ae.getPrimaries(ae.workingColorSpace),X=L.colorSpace===Bs?null:ae.getPrimaries(L.colorSpace),tt=L.colorSpace===Bs||_t===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ut=L.isCompressedTexture||L.image[0].isCompressedTexture,I=L.image[0]&&L.image[0].isDataTexture,Q=[];for(let nt=0;nt<6;nt++)!ut&&!I?Q[nt]=y(L.image[nt],!0,i.maxCubemapSize):Q[nt]=I?L.image[nt].image:L.image[nt],Q[nt]=Ut(L,Q[nt]);let j=Q[0],pt=r.convert(L.format,L.colorSpace),ht=r.convert(L.type),mt=E(L.internalFormat,pt,ht,L.normalized,L.colorSpace),ct=L.isVideoTexture!==!0,gt=dt.__version===void 0||at===!0,st=it.dataReady,et=M(L,j);Mt(s.TEXTURE_CUBE_MAP,L);let yt;if(L.isDepthTexture){if(mt=x(L.format===Fs,L.type),gt)if(ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let nt=0;nt<6;nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,mt,j.width,j.height,0,pt,ht,null)}else if(ut){ct&&gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,et,mt,j.width,j.height);for(let nt=0;nt<6;nt++){yt=Q[nt].mipmaps;for(let wt=0;wt<yt.length;wt++){let se=yt[wt];L.format!==Ki?pt!==null?ct?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,se.width,se.height,pt,se.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,mt,se.width,se.height,0,se.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,se.width,se.height,pt,ht,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,mt,se.width,se.height,0,pt,ht,se.data)}}}else{if(yt=L.mipmaps,ct&&gt){yt.length>0&&et++;let nt=zt(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,et,mt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(I){ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Q[nt].width,Q[nt].height,pt,ht,Q[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,mt,Q[nt].width,Q[nt].height,0,pt,ht,Q[nt].data);for(let wt=0;wt<yt.length;wt++){let qt=yt[wt].image[nt].image;ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,qt.width,qt.height,pt,ht,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,mt,qt.width,qt.height,0,pt,ht,qt.data)}}else{ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,pt,ht,Q[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,mt,pt,ht,Q[nt]);for(let wt=0;wt<yt.length;wt++){let se=yt[wt];ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,pt,ht,se.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,mt,pt,ht,se.image[nt])}}}T(L)&&L.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),dt.__version=it.version,L.onUpdate&&L.onUpdate(L)}A.__version=L.version}function ie(A,L,W,at,it,dt){let _t=r.convert(W.format,W.colorSpace),X=r.convert(W.type),tt=E(W.internalFormat,_t,X,W.normalized,W.colorSpace),ut=n.get(L),I=n.get(W);if(I.__renderTarget=L,!ut.__hasExternalTextures){let Q=Math.max(1,L.width>>dt),j=Math.max(1,L.height>>dt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,dt,tt,Q,j,L.depth,0,_t,X,null):e.texImage2D(it,dt,tt,Q,j,0,_t,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ft(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,it,I.__webglTexture,0,Wt(L)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,it,I.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(A,L,W){if(s.bindRenderbuffer(s.RENDERBUFFER,A),L.depthBuffer){let at=L.depthTexture,it=at&&at.isDepthTexture?at.type:null,dt=x(L.stencilBuffer,it),_t=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt(L),dt,L.width,L.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt(L),dt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,dt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,A)}else{let at=L.textures;for(let it=0;it<at.length;it++){let dt=at[it],_t=r.convert(dt.format,dt.colorSpace),X=r.convert(dt.type),tt=E(dt.internalFormat,_t,X,dt.normalized,dt.colorSpace);ft(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt(L),tt,L.width,L.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt(L),tt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,tt,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(A,L,W){let at=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(L.depthTexture);it.__renderTarget=L;let dt=at?L.depthTexture.image[0]:L.depthTexture.image;(!it.__webglTexture||dt.width!==L.width||dt.height!==L.height)&&(dt.width=L.width,dt.height=L.height,L.depthTexture.needsUpdate=!0),at?ot(L.depthTexture,0):lt(L.depthTexture,0);let _t=it.__webglTexture,X=Wt(L),tt=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ut=L.depthTexture.format===Fs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ps)ft(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,tt,_t,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ut,tt,_t,0);else if(L.depthTexture.format===Fs)ft(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,tt,_t,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ut,tt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(A){let L=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),at){let it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=at}if(A.depthTexture&&!L.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)be(L.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?be(L.__webglFramebuffer[0],A,0):be(L.__webglFramebuffer,A,0);else if(W){L.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[at]),L.__webglDepthbuffer[at]===void 0)L.__webglDepthbuffer[at]=s.createRenderbuffer(),Ke(L.__webglDepthbuffer[at],A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),Ke(L.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(A,L,W){let at=n.get(A);L!==void 0&&ie(at.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&le(A)}function Je(A){let L=A.texture,W=n.get(A),at=n.get(L);A.addEventListener("dispose",D),C(A);let it=A.textures,dt=A.isWebGLCubeRenderTarget===!0,_t=it.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=L.version,o.memory.textures++),dt){W.__webglFramebuffer=[];for(let X=0;X<6;X++)if(L.mipmaps.length>0){W.__webglFramebuffer[X]=[];for(let tt=0;tt<L.mipmaps.length;tt++)W.__webglFramebuffer[X][tt]=s.createFramebuffer()}else W.__webglFramebuffer[X]=s.createFramebuffer()}else{if(L.mipmaps.length>0){W.__webglFramebuffer=[];for(let X=0;X<L.mipmaps.length;X++)W.__webglFramebuffer[X]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(_t)for(let X=0,tt=it.length;X<tt;X++){let ut=n.get(it[X]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ft(A)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let X=0;X<it.length;X++){let tt=it[X];W.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[X]);let ut=r.convert(tt.format,tt.colorSpace),I=r.convert(tt.type),Q=E(tt.internalFormat,ut,I,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),j=Wt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,Q,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,W.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,L);for(let X=0;X<6;X++)if(L.mipmaps.length>0)for(let tt=0;tt<L.mipmaps.length;tt++)ie(W.__webglFramebuffer[X][tt],A,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,tt);else ie(W.__webglFramebuffer[X],A,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);T(L)?v(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let X=0,tt=it.length;X<tt;X++){let ut=it[X],I=n.get(ut),Q=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,I.__webglTexture),Mt(Q,ut),ie(W.__webglFramebuffer,A,ut,s.COLOR_ATTACHMENT0+X,Q,0),T(ut)&&v(Q)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,at.__webglTexture),Mt(X,L),L.mipmaps.length>0)for(let tt=0;tt<L.mipmaps.length;tt++)ie(W.__webglFramebuffer[tt],A,L,s.COLOR_ATTACHMENT0,X,tt);else ie(W.__webglFramebuffer,A,L,s.COLOR_ATTACHMENT0,X,0);T(L)?v(X):L.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&le(A)}function B(A){let L=A.textures;for(let W=0,at=L.length;W<at;W++){let it=L[W];if(T(it)&&it.mipmapsAutoUpdate===!0){let dt=b(A),_t=n.get(it).__webglTexture;e.bindTexture(dt,_t),v(dt),e.unbindTexture()}}}let pe=[];function ue(A){if(A.samples>0){if(ft(A)===!1){let L=A.textures,W=A.width,at=A.height,it=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(A),X=L.length>1;if(X)for(let ut=0;ut<L.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ut=0;ut<L.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[ut]);let I=n.get(L[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,W,at,0,0,W,at,it,s.NEAREST),l===!0&&(pe.length=0,pe.push(s.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&pe.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let ut=0;ut<L.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,_t.__webglColorRenderbuffer[ut]);let I=n.get(L[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let L=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function Wt(A){return Math.min(i.maxSamples,A.samples)}function ft(A){let L=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function fe(A){let L=o.render.frame;h.get(A)!==L&&(h.set(A,L),A.update())}function Ut(A,L){let W=A.colorSpace,at=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==ja&&W!==Bs&&(ae.getTransfer(W)===ve?(at!==Ki||it!==hi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",W)),L}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=R,this.getTextureUnits=$,this.setTextureUnits=rt,this.setTexture2D=lt,this.setTexture2DArray=xt,this.setTexture3D=bt,this.setTextureCube=ot,this.rebindTextures=ze,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ft,this.dispose=G}function DS(s,t){function e(n,i=Bs){let r,o=ae.getTransfer(i);if(n===hi)return s.UNSIGNED_BYTE;if(n===Hh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hf)return s.BYTE;if(n===Vf)return s.SHORT;if(n===ea)return s.UNSIGNED_SHORT;if(n===Gh)return s.INT;if(n===Ji)return s.UNSIGNED_INT;if(n===Fi)return s.FLOAT;if(n===$i)return s.HALF_FLOAT;if(n===Yf)return s.ALPHA;if(n===qf)return s.RGB;if(n===Ki)return s.RGBA;if(n===Ps)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===Wh)return s.RED;if(n===Xh)return s.RED_INTEGER;if(n===gr)return s.RG;if(n===Yh)return s.RG_INTEGER;if(n===qh)return s.RGBA_INTEGER;if(n===bl||n===Tl||n===El||n===wl)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zh||n===Jh||n===$h||n===Kh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jh||n===Qh||n===tu||n===eu||n===nu||n===Al||n===iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jh||n===Qh)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eu)return r.COMPRESSED_R11_EAC;if(n===nu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Al)return r.COMPRESSED_RG11_EAC;if(n===iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===hu||n===uu||n===du||n===fu||n===pu||n===mu||n===gu||n===_u)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===su)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ou)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===au)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===du)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===yu||n===vu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xu)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lu||n===Mu||n===Rl||n===Su)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function FS(s,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,ip(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,y,T,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),f(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),d(p,_),_.isMeshPhysicalMaterial&&u(p,_,v)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),g(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,y,T):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===wn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===wn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let y=t.get(_),T=y.envMap,v=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(US.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(I_),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,y,T){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*y,p.scale.value=T*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function u(p,_,y){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===wn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let y=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function BS(s,t,e,n){let i={},r={};function o(y,T){let v=T.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,T){let v=i[y.id];v===void 0&&(m(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",p));let b=T.program;n.updateUBOMapping(y,b);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let T=s.createBuffer(),v=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){let T=i[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let E=0,x=v.length;E<x;E++){let M=v[E];if(Array.isArray(M))for(let C=0,w=M.length;C<w;C++)h(M[C],E,C,b);else h(M,E,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,T,v,b){if(d(y,T,v,b)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let w=x[C],N=g(w,!0);f(w,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function f(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function d(y,T,v,b){let E=y.value,x=T+"_"+v;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let w=0;w<E.length;w++)u(E[w],M,w)===!0&&(C=!0);return C}return u(E,b,x)}function u(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let b=T[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let T=y.uniforms,v=0,b=16;for(let x=0,M=T.length;x<M;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let w=0,N=C.length;w<N;w++){let D=C[w],H=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(T[x])||Array.isArray(D.value),G=v;for(let O=0,K=H.length;O<K;O++){let k=H[O],R=g(k,P),$=v%b,rt=$%R.boundary,Rt=$+rt;v+=rt,Rt!==0&&b-Rt<R.storage&&(v+=b-Rt),O===0&&(G=v),v+=R.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((v-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function g(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let T=y.target;T.removeEventListener("dispose",p),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function _(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:_}}function zS(){return us===null&&(us=new sl(kS,16,16,gr,$i),us.name="DFG_LUT",us.minFilter=Kn,us.magFilter=Kn,us.wrapS=rs,us.wrapT=rs,us.generateMipmaps=!1,us.needsUpdate=!0),us}var iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,_y,xy,yy,vy,Ly,My,Sy,by,Ty,Ey,wy,Ay,Ry,Cy,Py,Iy,Dy,Ny,Oy,Uy,Fy,By,ky,zy,Gy,Hy,Vy,Wy,Xy,Yy,qy,Zy,Jy,$y,Ky,jy,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,_v,xv,yv,vv,Lv,Mv,Sv,bv,Tv,Ev,wv,Av,Rv,Cv,Pv,Iv,Dv,Nv,Ov,Uv,Fv,Bv,kv,zv,Gv,Hv,Vv,Wv,Xv,Yv,qv,Zv,Jv,$v,Kv,jv,Qv,tL,eL,nL,iL,sL,rL,oL,aL,lL,cL,hL,uL,dL,fL,pL,mL,gL,_L,xL,yL,vL,LL,ML,SL,bL,TL,EL,wL,AL,RL,CL,PL,IL,DL,NL,OL,Qt,Et,ds,bu,UL,S_,Dl,e_,HL,VL,b_,T_,WL,XL,YL,_r,iM,E_,w_,A_,R_,C_,P_,r_,o_,a_,l_,c_,mp,gp,_p,fp,ia,YM,qM,d_,KM,Tu,iS,rS,aS,cS,uS,pS,yp,vp,MS,ES,wS,AS,RS,L_,Pl,pp,NS,OS,Lp,Mp,US,I_,kS,us,sa,oa=ni(()=>{dp();dp();iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sy=`#ifdef USE_ALPHAHASH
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
#endif`,ry=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ay=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cy=`#ifdef USE_AOMAP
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
#endif`,hy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uy=`#ifdef USE_BATCHING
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
#endif`,dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,py=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,my=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gy=`#ifdef USE_IRIDESCENCE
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
#endif`,_y=`#ifdef USE_BUMPMAP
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,My=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ey=`#define PI 3.141592653589793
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
} // validated`,wy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vy=`#ifdef USE_GRADIENTMAP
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
}`,Wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zy=`#ifdef USE_ENVMAP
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
#endif`,Jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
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
#endif`,tv=`uniform sampler2D dfgLUT;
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
}`,ev=`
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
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
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,Yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iL=`uniform sampler2D t2D;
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
}`,sL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rL=`uniform float backgroundBlurriness;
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
}`,oL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lL=`#include <common>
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
}`,cL=`#if DEPTH_PACKING == 3200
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
}`,hL=`#define DISTANCE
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
}`,uL=`#define DISTANCE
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
}`,dL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pL=`uniform float scale;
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
}`,mL=`uniform vec3 diffuse;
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
}`,gL=`#include <common>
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
}`,_L=`uniform vec3 diffuse;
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
}`,xL=`#define LAMBERT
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
}`,yL=`#define LAMBERT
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
}`,vL=`#define MATCAP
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
}`,LL=`#define MATCAP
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
}`,ML=`#define NORMAL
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
}`,SL=`#define NORMAL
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
}`,bL=`#define PHONG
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
}`,TL=`#define PHONG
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
}`,EL=`#define STANDARD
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
}`,wL=`#define STANDARD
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
}`,AL=`#define TOON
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
}`,RL=`#define TOON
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
}`,CL=`uniform float size;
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
}`,PL=`uniform vec3 diffuse;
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
}`,IL=`#include <common>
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
}`,DL=`uniform vec3 color;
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
}`,NL=`uniform float rotation;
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
}`,OL=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:iy,alphahash_pars_fragment:sy,alphamap_fragment:ry,alphamap_pars_fragment:oy,alphatest_fragment:ay,alphatest_pars_fragment:ly,aomap_fragment:cy,aomap_pars_fragment:hy,batching_pars_vertex:uy,batching_vertex:dy,begin_vertex:fy,beginnormal_vertex:py,bsdfs:my,iridescence_fragment:gy,bumpmap_pars_fragment:_y,clipping_planes_fragment:xy,clipping_planes_pars_fragment:yy,clipping_planes_pars_vertex:vy,clipping_planes_vertex:Ly,color_fragment:My,color_pars_fragment:Sy,color_pars_vertex:by,color_vertex:Ty,common:Ey,defaultnormal_vertex:wy,displacementmap_pars_vertex:Ay,displacementmap_vertex:Ry,emissivemap_fragment:Cy,emissivemap_pars_fragment:Py,colorspace_fragment:Iy,colorspace_pars_fragment:Dy,envmap_fragment:Ny,envmap_common_pars_fragment:Oy,envmap_pars_fragment:Uy,envmap_pars_vertex:Fy,envmap_physical_pars_fragment:Zy,envmap_vertex:By,fog_vertex:ky,fog_pars_vertex:zy,fog_fragment:Gy,fog_pars_fragment:Hy,gradientmap_pars_fragment:Vy,lightmap_pars_fragment:Wy,lights_lambert_fragment:Xy,lights_lambert_pars_fragment:Yy,lights_pars_begin:qy,lights_toon_fragment:Jy,lights_toon_pars_fragment:$y,lights_phong_fragment:Ky,lights_phong_pars_fragment:jy,lights_physical_fragment:Qy,lights_physical_pars_fragment:tv,lights_fragment_begin:ev,lights_fragment_maps:nv,lights_fragment_end:iv,lightprobes_pars_fragment:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:lv,map_fragment:cv,map_pars_fragment:hv,map_particle_fragment:uv,map_particle_pars_fragment:dv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:pv,morphinstance_vertex:mv,morphcolor_vertex:gv,morphnormal_vertex:_v,morphtarget_pars_vertex:xv,morphtarget_vertex:yv,normal_fragment_begin:vv,normal_fragment_maps:Lv,normal_pars_fragment:Mv,normal_pars_vertex:Sv,normal_vertex:bv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Dv,dithering_fragment:Nv,dithering_pars_fragment:Ov,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Bv,shadowmap_pars_vertex:kv,shadowmap_vertex:zv,shadowmask_pars_fragment:Gv,skinbase_vertex:Hv,skinning_pars_vertex:Vv,skinning_vertex:Wv,skinnormal_vertex:Xv,specularmap_fragment:Yv,specularmap_pars_fragment:qv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:$v,transmission_pars_fragment:Kv,uv_pars_fragment:jv,uv_pars_vertex:Qv,uv_vertex:tL,worldpos_vertex:eL,background_vert:nL,background_frag:iL,backgroundCube_vert:sL,backgroundCube_frag:rL,cube_vert:oL,cube_frag:aL,depth_vert:lL,depth_frag:cL,distance_vert:hL,distance_frag:uL,equirect_vert:dL,equirect_frag:fL,linedashed_vert:pL,linedashed_frag:mL,meshbasic_vert:gL,meshbasic_frag:_L,meshlambert_vert:xL,meshlambert_frag:yL,meshmatcap_vert:vL,meshmatcap_frag:LL,meshnormal_vert:ML,meshnormal_frag:SL,meshphong_vert:bL,meshphong_frag:TL,meshphysical_vert:EL,meshphysical_frag:wL,meshtoon_vert:AL,meshtoon_frag:RL,points_vert:CL,points_frag:PL,shadow_vert:IL,shadow_frag:DL,sprite_vert:NL,sprite_frag:OL},Et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ds={basic:{uniforms:Gn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Gn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Gn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Gn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Gn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Gn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Gn([Et.points,Et.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Gn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Gn([Et.common,Et.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Gn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Gn([Et.sprite,Et.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Gn([Et.common,Et.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Gn([Et.lights,Et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ds.physical={uniforms:Gn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};bu={r:0,b:0,g:0},UL=new Le,S_=new Xt;S_.set(-1,0,0,0,1,0,0,0,1);Dl=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new cl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),r=new ls({name:"CubemapFromEquirect",uniforms:eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:$r});r.uniforms.tEquirect.value=e;let o=new $t(i,r),a=e.minFilter;return e.minFilter===Us&&(e.minFilter=Kn),new $o(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},e_=256,HL=3,VL=20,b_=256,T_=16,WL=3,XL=new z,YL=new Gt,_r=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $o(1,10,null),this._boxMesh=new $t(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=XL}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(YL));let p=new $o(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(e_,tp(t))}_fromTexture(t,e){t.mapping===Qr||t.mapping===ta?this._setSize(t.image.length===0?e_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=n_(t,!1,!1),n=Math.log2(t)-HL;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=n_(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qr||t.mapping===ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=s_()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i_()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qL(),this._integrationMaterial=ZL());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/T_);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-WL)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(b_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=JL());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};iM={[Of]:"LINEAR_TONE_MAPPING",[Uf]:"REINHARD_TONE_MAPPING",[Ff]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[kf]:"AGX_TONE_MAPPING",[zf]:"NEUTRAL_TONE_MAPPING",[Bf]:"CUSTOM_TONE_MAPPING"};E_=new jn,w_=new Ns(1,1),A_=new hl(1),R_=new el,C_=new gh,P_=new cl,r_=[],o_=[],a_=new Float32Array(16),l_=new Float32Array(9),c_=new Float32Array(4);mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bM(e.type)}},gp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=WM(e.type)}},_p=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},fp=/(\w+)(\])?(\[|\.)?/g;ia=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);XM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};YM=37297,qM=0;d_=new Xt;KM={[Of]:"Linear",[Uf]:"Reinhard",[Ff]:"Cineon",[jr]:"ACESFilmic",[kf]:"AgX",[zf]:"Neutral",[Bf]:"Custom"};Tu=new z;iS=/^[ \t]*#include +<([\w\d./]+)>/gm;rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;aS={[Ll]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};cS={[ta]:"ENVMAP_MODE_REFRACTION"};uS={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[Dg]:"ENVMAP_BLENDING_MIX",[Ng]:"ENVMAP_BLENDING_ADD"};pS=0,yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vp(t),e.set(t,n)),n}},vp=class{constructor(t){this.id=pS++,this.code=t,this.usedTimes=0}};MS=0;ES=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wS=`uniform sampler2D shadow_pass;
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
}`,AS=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],RS=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],L_=new Le,Pl=new z,pp=new z;NS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OS=`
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

}`,Lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ul(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ls({vertexShader:NS,fragmentShader:OS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends Yi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,g=typeof XRWebGLBinding<"u",p=new Lp,_={},y=e.getContextAttributes(),T=null,v=null,b=[],E=[],x=new kt,M=null,C=null,w=new vn;w.viewport=new Ne;let N=new vn;N.viewport=new Ne;let D=[w,N],H=new Oh,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let lt=b[q];return lt===void 0&&(lt=new qo,b[q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(q){let lt=b[q];return lt===void 0&&(lt=new qo,b[q]=lt),lt.getGripSpace()},this.getHand=function(q){let lt=b[q];return lt===void 0&&(lt=new qo,b[q]=lt),lt.getHandSpace()};function F(q){let lt=E.indexOf(q.inputSource);if(lt===-1)return;let xt=b[lt];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",K);for(let q=0;q<b.length;q++){let lt=E[q];lt!==null&&(E[q]=null,b[q].disconnect(lt))}P=null,G=null,p.reset();for(let q in _)delete _[q];if(t.setRenderTarget(T),u=null,d=null,f=null,i=null,v=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,bt=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Fs:Ps,bt=y.stencil?to:Ji);let Dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ti(d.textureWidth,d.textureHeight,{format:Ki,type:hi,depthTexture:new Ns(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Ti(u.framebufferWidth,u.framebufferHeight,{format:Ki,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(q){for(let lt=0;lt<q.removed.length;lt++){let xt=q.removed[lt],bt=E.indexOf(xt);bt>=0&&(E[bt]=null,b[bt].disconnect(xt))}for(let lt=0;lt<q.added.length;lt++){let xt=q.added[lt],bt=E.indexOf(xt);if(bt===-1){for(let Dt=0;Dt<b.length;Dt++)if(Dt>=E.length){E.push(xt),bt=Dt;break}else if(E[Dt]===null){E[Dt]=xt,bt=Dt;break}if(bt===-1)break}let ot=b[bt];ot&&ot.connect(xt)}}function k(q,lt){lt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(lt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let lt=q.near,xt=q.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),H.near=N.near=w.near=lt,H.far=N.far=w.far=xt,(P!==H.near||G!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,G=H.far),H.layers.mask=q.layers.mask|6,w.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let bt=q.parent,ot=H.cameras;k(H,bt);for(let Dt=0;Dt<ot.length;Dt++)k(ot[Dt],bt);H.projectionMatrix.copy(w.projectionMatrix),H.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),R(q,H,bt)};function R(q,lt,xt){xt===null?q.matrix.copy(lt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(lt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(lt.projectionMatrix),q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(q){return _[q]};let $=null;function rt(q,lt){if(h=lt.getViewerPose(c||o),m=lt,h!==null){let xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let bt=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,bt=!0);for(let Ct=0;Ct<xt.length;Ct++){let Mt=xt[Ct],St=null;if(u!==null)St=u.getViewport(Mt);else{let Kt=f.getViewSubImage(d,Mt);St=Kt.viewport,Ct===0&&(t.setRenderTargetTextures(v,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(v))}let Tt=D[Ct];Tt===void 0&&(Tt=new vn,Tt.layers.enable(Ct),Tt.viewport=new Ne,D[Ct]=Tt),Tt.matrix.fromArray(Mt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Mt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(St.x,St.y,St.width,St.height),Ct===0&&(H.matrix.copy(Tt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),bt===!0&&H.cameras.push(Tt)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Ct=f.getDepthInformation(xt[0]);Ct&&Ct.isValid&&Ct.texture&&p.init(Ct,i.renderState)}if(ot&&ot.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Ct=0;Ct<xt.length;Ct++){let Mt=xt[Ct].camera;if(Mt){let St=_[Mt];St||(St=new ul,_[Mt]=St);let Tt=f.getCameraImage(Mt);St.sourceTexture=Tt}}}}for(let xt=0;xt<b.length;xt++){let bt=E[xt],ot=b[xt];bt!==null&&ot!==void 0&&ot.update(bt,lt,c||o)}$&&$(q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let Rt=new M_;Rt.setAnimationLoop(rt),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},US=new Le,I_=new Xt;I_.set(-1,0,0,0,1,0,0,0,1);kS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;sa=class{constructor(t={}){let{canvas:e=Xg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=hi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=u,p=new Set([qh,Yh,Xh]),_=new Set([hi,Ji,ea,to,Hh,Vh]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,E=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,D=null,H=null,P=null,G=null;this._outputColorSpace=hn;let F=0,O=0,K=null,k=-1,R=null,$=new Ne,rt=new Ne,Rt=null,q=new Gt(0),lt=0,xt=e.width,bt=e.height,ot=1,Dt=null,he=null,Ct=new Ne(0,0,xt,bt),Mt=new Ne(0,0,xt,bt),St=!1,Tt=new ar,Kt=new _h,Vt=!1,Z=!1,ie=new Le,Ke=new z,be=new Ne,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Je(){return K===null?ot:1}let B=n;function pe(S,U){return e.getContext(S,U)}let ue,Wt,ft,fe,Ut,zt,A,L,W,at,it,dt,_t,X,tt,ut,I,Q,j,pt,ht,mt,ct;try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),B===null){let U="webgl2";if(B=pe(U,S),B===null)throw pe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(S){throw e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Ht("WebGLRenderer: "+S.message),S}function gt(){ue=new KL(B),ue.init(),ht=new DS(B,ue),Wt=new zL(B,ue,t,ht),ft=new PS(B,ue),Wt.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),H=B.createFramebuffer(),P=B.createFramebuffer(),G=B.createFramebuffer(),fe=new tM(B),Ut=new _S,zt=new IS(B,ue,ft,Ut,Wt,ht,fe),A=new $L(w),L=new ny(B),mt=new BL(B,L),W=new jL(B,L,fe,mt),at=new nM(B,W,L,mt,fe),Q=new eM(B,Wt,zt),tt=new GL(Ut),it=new gS(w,A,ue,Wt,mt,tt),dt=new FS(w,Ut),_t=new yS,X=new TS(ue),I=new FL(w,A,ft,at,m,l),ut=new CS(w,at,Wt),ct=new BS(B,fe,Wt,ft),j=new kL(B,ue,fe),pt=new QL(B,ue,fe),fe.programs=it.programs,w.capabilities=Wt,w.extensions=ue,w.properties=Ut,w.renderLists=_t,w.shadowMap=ut,w.state=ft,w.info=fe}g!==hi&&(C=new sM(g,e.width,e.height,a,i,r));let st=new Mp(w,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S!==void 0&&(ot=S,this.setSize(xt,bt,!1))},this.getSize=function(S){return S.set(xt,bt)},this.setSize=function(S,U,J=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=S,bt=U,e.width=Math.floor(S*ot),e.height=Math.floor(U*ot),J===!0&&(e.style.width=S+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(xt*ot,bt*ot).floor()},this.setDrawingBufferSize=function(S,U,J){xt=S,bt=U,ot=J,e.width=Math.floor(S*J),e.height=Math.floor(U*J),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(g===hi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy($)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,U,J,V){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,U,J,V),ft.viewport($.copy(Ct).multiplyScalar(Je()).round())},this.getScissor=function(S){return S.copy(Mt)},this.setScissor=function(S,U,J,V){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,U,J,V),ft.scissor(rt.copy(Mt).multiplyScalar(Je()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(S){ft.setScissorTest(St=S)},this.setOpaqueSort=function(S){Dt=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,J=!0){let V=0;if(S){let Y=!1;if(K!==null){let Lt=K.texture.format;Y=p.has(Lt)}if(Y){let Lt=K.texture.type,It=_.has(Lt),vt=I.getClearColor(),At=I.getClearAlpha(),Ft=vt.r,Zt=vt.g,re=vt.b;It?(y[0]=Ft,y[1]=Zt,y[2]=re,y[3]=At,B.clearBufferuiv(B.COLOR,0,y)):(T[0]=Ft,T[1]=Zt,T[2]=re,T[3]=At,B.clearBufferiv(B.COLOR,0,T))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),I.dispose(),_t.dispose(),X.dispose(),zt.dispose(),Ut.dispose(),A.dispose(),at.dispose(),W.dispose(),mt.dispose(),ct.dispose(),it.dispose(),st.dispose(),st.removeEventListener("sessionstart",Te),st.removeEventListener("sessionend",xe),rn.stop()};function et(S){S.preventDefault(),jf("WebGLRenderer: Context Lost."),N=!0}function yt(){jf("WebGLRenderer: Context Restored."),N=!1;let S=fe.autoReset,U=ut.enabled,J=ut.autoUpdate,V=ut.needsUpdate,Y=ut.type;gt(),fe.autoReset=S,ut.enabled=U,ut.autoUpdate=J,ut.needsUpdate=V,ut.type=Y}function nt(S){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function wt(S){let U=S.target;U.removeEventListener("dispose",wt),se(U)}function se(S){qt(S),Ut.remove(S)}function qt(S){let U=Ut.get(S).programs;U!==void 0&&(U.forEach(function(J){it.releaseProgram(J)}),S.isShaderMaterial&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,J,V,Y,Lt){U===null&&(U=le);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=wi(S,U,J,V,Y);ft.setMaterial(V,It);let At=J.index,Ft=1;if(V.wireframe===!0){if(At=W.getWireframeAttribute(J),At===void 0)return;Ft=2}let Zt=J.drawRange,re=J.attributes.position,Nt=Zt.start*Ft,oe=(Zt.start+Zt.count)*Ft;Lt!==null&&(Nt=Math.max(Nt,Lt.start*Ft),oe=Math.min(oe,(Lt.start+Lt.count)*Ft)),At!==null?(Nt=Math.max(Nt,0),oe=Math.min(oe,At.count)):re!=null&&(Nt=Math.max(Nt,0),oe=Math.min(oe,re.count));let tn=oe-Nt;if(tn<0||tn===1/0)return;mt.setup(Y,V,vt,J,At);let Re,we=j;if(At!==null&&(Re=L.get(At),we=pt,we.setIndex(Re)),Y.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*Je()),we.setMode(B.LINES)):we.setMode(B.TRIANGLES);else if(Y.isLine){let Cn=V.linewidth;Cn===void 0&&(Cn=1),ft.setLineWidth(Cn*Je()),Y.isLineSegments?we.setMode(B.LINES):Y.isLineLoop?we.setMode(B.LINE_LOOP):we.setMode(B.LINE_STRIP)}else Y.isPoints?we.setMode(B.POINTS):Y.isSprite&&we.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))we.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Cn=Y._multiDrawStarts,Ot=Y._multiDrawCounts,Hn=Y._multiDrawCount,me=At?L.get(At).bytesPerElement:1,Lr=Ut.get(V).currentProgram.getUniforms();for(let Pn=0;Pn<Hn;Pn++)Lr.setValue(B,"_gl_DrawID",Pn),we.render(Cn[Pn]/me,Ot[Pn])}else if(Y.isInstancedMesh)we.renderInstances(Nt,tn,Y.count);else if(J.isInstancedBufferGeometry){let Cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ot=Math.min(J.instanceCount,Cn);we.renderInstances(Nt,tn,Ot)}else we.render(Nt,tn)};function Pe(S,U,J,V){D!==null&&S.isNodeMaterial&&D.setObject(V,S),Vt===!0&&tt.setState(S,J,!1),S.transparent===!0&&S.side===cs&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,fi(S,U,V),S.side=mr,S.needsUpdate=!0,fi(S,U,V),S.side=cs):fi(S,U,V)}this.compile=function(S,U,J=null){J===null&&(J=S),D!==null&&D.renderStart(S,U,J),E=X.get(J),E.init(U),M.push(E),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),S!==J&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Z=this.localClippingEnabled,Vt=tt.init(this.clippingPlanes,Z),Vt===!0&&tt.setGlobalState(this.clippingPlanes,U),D!==null&&ut.render(E.state.shadowsArray,J,U);let V=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Lt=Y.material;if(Lt)if(Array.isArray(Lt))for(let It=0;It<Lt.length;It++){let vt=Lt[It];Pe(vt,J,U,Y),V.add(vt)}else Pe(Lt,J,U,Y),V.add(Lt)}),E=M.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(S,U,J=null){let V=this.compile(S,U,J);return new Promise(Y=>{function Lt(){if(V.forEach(function(It){let At=Ut.get(It).currentProgram;(At===void 0||At.isReady())&&V.delete(It)}),V.size===0){Y(S);return}setTimeout(Lt,10)}ue.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let je=null;function Ie(S){je&&je(S)}function Te(){rn.stop()}function xe(){rn.start()}let rn=new M_;rn.setAnimationLoop(Ie),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(S){je=S,st.setAnimationLoop(S),S===null?rn.stop():rn.start()},st.addEventListener("sessionstart",Te),st.addEventListener("sessionend",xe),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(S,U);let J=st.enabled===!0&&st.isPresenting===!0,V=C!==null&&(K===null||J)&&C.begin(w,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,U,K),E=X.get(S,M.length),E.init(U),E.state.textureUnits=zt.getTextureUnits(),M.push(E),ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Kt.setFromArrayCamera(U):Tt.setFromProjectionMatrix(ie,Oi,U.reversedDepth),Z=this.localClippingEnabled,Vt=tt.init(this.clippingPlanes,Z),b=_t.get(S,x.length),b.init(),x.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=w.xr.getDepthSensingMesh();It!==null&&Ee(It,U,-1/0,w.sortObjects)}Ee(S,U,0,w.sortObjects),b.finish(),D!==null&&D.updateLights(E.state.lightsArray),w.sortObjects===!0&&b.sort(Dt,he),ze=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ze&&I.addToRenderList(b,S),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&tt.beginShadows();let Y=E.state.shadowsArray;if(ut.render(Y,S,U),Vt===!0&&tt.endShadows(),(V&&C.hasRenderPass())===!1){let It=b.opaque,vt=b.transmissive;if(E.setupLights(),U.isArrayCamera){let At=U.cameras;if(vt.length>0)for(let Ft=0,Zt=At.length;Ft<Zt;Ft++){let re=At[Ft];di(It,vt,S,re)}ze&&I.render(S);for(let Ft=0,Zt=At.length;Ft<Zt;Ft++){let re=At[Ft];Rn(b,S,re,re.viewport)}}else vt.length>0&&di(It,vt,S,U),ze&&I.render(S),Rn(b,S,U)}K!==null&&O===0&&(zt.updateMultisampleRenderTarget(K),zt.updateRenderTargetMipmap(K)),V&&C.end(w),S.isScene===!0&&S.onAfterRender(w,S,U),mt.resetDefaultState(),k=-1,R=null,M.pop(),M.length>0?(E=M[M.length-1],zt.setTextureUnits(E.state.textureUnits),Vt===!0&&tt.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function Ee(S,U,J,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let It=U.isArrayCamera?Kt:Tt;if(!S.frustumCulled||S.intersectsFrustum(It)){V&&be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ie);let vt=at.update(S),At=S.material;At.visible&&b.push(S,vt,At,J,be.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let It=U.isArrayCamera?Kt:Tt;if(!S.frustumCulled||S.intersectsFrustum(It)){let vt=at.update(S),At=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),be.copy(S.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),be.copy(vt.boundingSphere.center)),be.applyMatrix4(S.matrixWorld).applyMatrix4(ie)),Array.isArray(At)){let Ft=vt.groups;for(let Zt=0,re=Ft.length;Zt<re;Zt++){let Nt=Ft[Zt],oe=At[Nt.materialIndex];oe&&oe.visible&&b.push(S,vt,oe,J,be.z,Nt,U)}}else At.visible&&b.push(S,vt,At,J,be.z,null,U)}}}let Lt=S.children;for(let It=0,vt=Lt.length;It<vt;It++)Ee(Lt[It],U,J,V)}function Rn(S,U,J,V){let{opaque:Y,transmissive:Lt,transparent:It}=S;E.setupLightsView(J),Vt===!0&&tt.setGlobalState(w.clippingPlanes,J),V&&ft.viewport($.copy(V)),Y.length>0&&Ge(Y,U,J),Lt.length>0&&Ge(Lt,U,J),It.length>0&&Ge(It,U,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function di(S,U,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Nt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Ti(1,1,{generateMipmaps:!0,type:Nt?$i:hi,minFilter:Us,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Lt=E.state.transmissionRenderTarget[V.id],It=V.viewport||$;Lt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let vt=w.getRenderTarget(),At=w.getActiveCubeFace(),Ft=w.getActiveMipmapLevel();w.setRenderTarget(Lt),w.getClearColor(q),lt=w.getClearAlpha(),lt<1&&w.setClearColor(16777215,.5),w.clear(),ze&&I.render(J);let Zt=w.toneMapping;w.toneMapping=hs;let re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),Vt===!0&&tt.setGlobalState(w.clippingPlanes,V),Ge(S,J,V),zt.updateMultisampleRenderTarget(Lt),zt.updateRenderTargetMipmap(Lt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let oe=0,tn=U.length;oe<tn;oe++){let Re=U[oe],{object:we,geometry:Cn,material:Ot,group:Hn}=Re;if(Ot.side===cs&&we.layers.test(V.layers)){let me=Ot.side;Ot.side=wn,Ot.needsUpdate=!0,Qe(we,J,V,Cn,Ot,Hn),Ot.side=me,Ot.needsUpdate=!0,Nt=!0}}Nt===!0&&(zt.updateMultisampleRenderTarget(Lt),zt.updateRenderTargetMipmap(Lt))}w.setRenderTarget(vt,At,Ft),w.setClearColor(q,lt),re!==void 0&&(V.viewport=re),w.toneMapping=Zt}function Ge(S,U,J){let V=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Lt=S.length;Y<Lt;Y++){let It=S[Y],{object:vt,geometry:At,group:Ft}=It,Zt=It.material;Zt.allowOverride===!0&&V!==null&&(Zt=V),vt.layers.test(J.layers)&&Qe(vt,U,J,At,Zt,Ft)}}function Qe(S,U,J,V,Y,Lt){D!==null&&Y.isNodeMaterial&&D.setObject(S,Y),S.onBeforeRender(w,U,J,V,Y,Lt),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(w,U,J,V,S,Lt),Y.transparent===!0&&Y.side===cs&&Y.forceSinglePass===!1?(Y.side=wn,Y.needsUpdate=!0,w.renderBufferDirect(J,U,V,Y,S,Lt),Y.side=mr,Y.needsUpdate=!0,w.renderBufferDirect(J,U,V,Y,S,Lt),Y.side=cs):w.renderBufferDirect(J,U,V,Y,S,Lt),S.onAfterRender(w,U,J,V,Y,Lt)}function on(S){let U=0;for(let J of S)J.texture!==null&&U++;return U}function fi(S,U,J){U.isScene!==!0&&(U=le);let V=Ut.get(S),Y=E.state.lights,Lt=E.state.shadowsArray,It=Y.state.version,vt=it.getParameters(S,Y.state,Lt,U,J,E.state.lightProbeGridArray),At=it.getProgramCacheKey(vt),Ft=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,Zt),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",wt),Ft=new Map,V.programs=Ft,V.programVariants=new Map);let re=Ft.get(At);if(re!==void 0){if(V.currentProgram===re&&V.lightsStateVersion===It)return He(S,vt),re}else vt.uniforms=it.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,J,vt),S.onBeforeCompile(vt,w),re=it.acquireProgram(vt,At),Ft.set(At,re),V.uniforms=vt.uniforms;let Nt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Nt.clippingPlanes=tt.uniform),He(S,vt),V.needsLights=kl(S),V.lightsStateVersion=It,V.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.lightProbe.value=Y.state.probe,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=on(E.state.lightProbeGridArray),V.currentProgram=re,V.uniformsList=null,re}function io(S,U,J,V,Y){let Lt=Ut.get(S),It=Lt.currentProgram.id+","+V+","+Y,vt=Lt.programVariants.get(It);return vt===void 0?(vt=fi(S,U,J),Lt.programVariants.set(It,vt)):(Lt.currentProgram=vt,Lt.uniformsList=null,Lt.outputColorSpace=V,Lt.toneMapping=Y),vt}function an(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=ia.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function He(S,U){let J=Ut.get(S);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function wi(S,U,J,V,Y){U.isScene!==!0&&(U=le),zt.resetTextureUnits();let Lt=U.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,vt=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ae.workingColorSpace,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=A.get(V.envMap||It,At),Zt=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,re=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Nt=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,tn=!!J.morphAttributes.color,Re=hs;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=w.toneMapping);let we=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Cn=we!==void 0?we.length:0,Ot=Ut.get(V),Hn=E.state.lights;if(Vt===!0&&(Z===!0||S!==R)){let Ue=S===R&&V.id===k;tt.setState(V,S,Ue)}let me=!1,Lr=!1;V.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Hn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Ft||V.fog===!0&&Ot.fog!==Lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==Zt||Ot.vertexTangents!==re||Ot.morphTargets!==Nt||Ot.morphNormals!==oe||Ot.morphColors!==tn||Ot.morphTargetsCount!==Cn||Ot.numLightProbeGrids!==on(E.state.lightProbeGridArray)?me=!0:(Ot.outputColorSpace!==vt||Ot.toneMapping!==Re)&&(Lr=!0):(me=!0,Ot.__version=V.version);let Pn=Ot.currentProgram;(me===!0||Lr===!0)&&(Pn=Lr===!0?io(V,U,Y,vt,Re):fi(V,U,Y),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Pn,Ot));let zl=!1,Gs=!1,Mr=!1,de=Pn.getUniforms(),Sn=Ot.uniforms;if(ft.useProgram(Pn.program)&&(zl=!0,Gs=!0,Mr=!0),V.id!==k&&(k=V.id,Gs=!0),zl||R!==S){ft.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),de.setValue(B,"projectionMatrix",S.projectionMatrix),de.setValue(B,"viewMatrix",S.matrixWorldInverse);let gn=de.map.cameraPosition;gn!==void 0&&gn.setValue(B,Ke.setFromMatrixPosition(S.matrixWorld)),Wt.logarithmicDepthBuffer&&de.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),R!==S&&(R=S,Gs=!0,Mr=!0)}if(Ot.needsLights&&(Hn.state.sunShadowMap.length>0&&de.setValue(B,"sunShadowMap",Hn.state.sunShadowMap,zt),Hn.state.directionalShadowMap.length>0&&de.setValue(B,"directionalShadowMap",Hn.state.directionalShadowMap,zt),Hn.state.spotShadowMap.length>0&&de.setValue(B,"spotShadowMap",Hn.state.spotShadowMap,zt),Hn.state.pointShadowMap.length>0&&de.setValue(B,"pointShadowMap",Hn.state.pointShadowMap,zt)),Y.isSkinnedMesh){de.setOptional(B,Y,"bindMatrix"),de.setOptional(B,Y,"bindMatrixInverse");let Ue=Y.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),de.setValue(B,"boneTexture",Ue.boneTexture,zt))}Y.isBatchedMesh&&(de.setOptional(B,Y,"batchingTexture"),de.setValue(B,"batchingTexture",Y._matricesTexture,zt),de.setOptional(B,Y,"batchingIdTexture"),de.setValue(B,"batchingIdTexture",Y._indirectTexture,zt),de.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&de.setValue(B,"batchingColorTexture",Y._colorsTexture,zt));let zi=J.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Q.update(Y,J,Pn),(Gs||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,de.setValue(B,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Sn.envMapIntensity.value=U.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=zS()),Gs){if(de.setValue(B,"toneMappingExposure",w.toneMappingExposure),Ot.needsLights&&ca(Sn,Mr),Lt&&V.fog===!0&&dt.refreshFogUniforms(Sn,Lt),dt.refreshMaterialUniforms(Sn,V,ot,bt,E.state.transmissionRenderTarget[S.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ue=v,gn=0;for(let ps of E.state.lightProbeGridArray)ps.texture!==null&&(Ue.textures[gn]=ps.texture,Ue.min[gn]=ps.boundingBox.min,Ue.max[gn]=ps.boundingBox.max,Ue.resolution[gn]=ps.resolution,gn++);for(let ps in Ue)Ue[ps].length=gn;Sn.probesSH.value=Ue.textures,Sn.probesMin.value=Ue.min,Sn.probesMax.value=Ue.max,Sn.probesResolution.value=Ue.resolution}ia.upload(B,an(Ot),Sn,zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ia.upload(B,an(Ot),Sn,zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(B,"center",Y.center),de.setValue(B,"modelViewMatrix",Y.modelViewMatrix),de.setValue(B,"normalMatrix",Y.normalMatrix),de.setValue(B,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let Ue=V.uniformsGroups;for(let gn=0,ps=Ue.length;gn<ps;gn++){let Np=Ue[gn];ct.update(Np,Pn),ct.bind(Np,Pn)}}return Pn}function ca(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function kl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,U,J){let V=Ut.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ut.get(S.texture).__webglTexture=U,Ut.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let J=Ut.get(S);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,J=0){K=S,F=U,O=J;let V=null,Y=!1,Lt=!1;if(S){let vt=Ut.get(S);if(vt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,vt.__webglFramebuffer),$.copy(S.viewport),rt.copy(S.scissor),Rt=S.scissorTest,ft.viewport($),ft.scissor(rt),ft.setScissorTest(Rt),k=-1;return}else if(vt.__webglFramebuffer===void 0)zt.setupRenderTarget(S);else if(vt.__hasExternalTextures)zt.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Zt=S.depthTexture;if(vt.__boundDepthTexture!==Zt){if(Zt!==null&&Ut.has(Zt)&&(S.width!==Zt.image.width||S.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(S)}}let At=S.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Lt=!0);let Ft=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?V=Ft[U][J]:V=Ft[U],Y=!0):S.samples>0&&zt.useMultisampledRTT(S)===!1?V=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[J]:V=Ft,$.copy(S.viewport),rt.copy(S.scissor),Rt=S.scissorTest}else $.copy(Ct).multiplyScalar(ot).floor(),rt.copy(Mt).multiplyScalar(ot).floor(),Rt=St;if(J!==0&&(V=H),ft.bindFramebuffer(B.FRAMEBUFFER,V)&&ft.drawBuffers(S,V),ft.viewport($),ft.scissor(rt),ft.setScissorTest(Rt),Y){let vt=Ut.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,J)}else if(Lt){let vt=U;for(let At=0;At<S.textures.length;At++){let Ft=Ut.get(S.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,Ft.__webglTexture,J,vt)}}else if(S!==null&&J!==0){let vt=Ut.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,J)}k=-1};function zs(S){let U=Ut.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Wt.textureFormatReadable(S.format),U.__typeReadable=Wt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,J,V,Y,Lt,It,vt=0){if(!(S&&S.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At){ft.bindFramebuffer(B.FRAMEBUFFER,At);try{let Ft=S.textures[vt],Zt=Ft.format,re=Ft.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let Nt=zs(Ft);if(Nt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&J>=0&&J<=S.height-Y&&B.readPixels(U,J,V,Y,ht.convert(Zt),ht.convert(re),Lt)}finally{let Ft=K!==null?Ut.get(K).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,U,J,V,Y,Lt,It,vt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At)if(U>=0&&U<=S.width-V&&J>=0&&J<=S.height-Y){ft.bindFramebuffer(B.FRAMEBUFFER,At);let Ft=S.textures[vt],Zt=Ft.format,re=Ft.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let Nt=zs(Ft);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.bufferData(B.PIXEL_PACK_BUFFER,Lt.byteLength,B.STREAM_READ),B.readPixels(U,J,V,Y,ht.convert(Zt),ht.convert(re),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let tn=K!==null?Ut.get(K).__webglFramebuffer:null;ft.bindFramebuffer(B.FRAMEBUFFER,tn);let Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qg(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Lt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(oe),B.deleteSync(Re),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,J=0){let V=Math.pow(2,-J),Y=Math.floor(S.image.width*V),Lt=Math.floor(S.image.height*V),It=U!==null?U.x:0,vt=U!==null?U.y:0;zt.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,It,vt,Y,Lt),ft.unbindTexture()},this.copyTextureToTexture=function(S,U,J=null,V=null,Y=0,Lt=0){let It,vt,At,Ft,Zt,re,Nt,oe,tn,Re=S.isCompressedTexture?S.mipmaps[Lt]:S.image;if(J!==null)It=J.max.x-J.min.x,vt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Ft=J.min.x,Zt=J.min.y,re=J.isBox3?J.min.z:0;else{let de=Math.pow(2,-Y);It=Math.floor(Re.width*de),vt=Math.floor(Re.height*de),S.isDataArrayTexture?At=Re.depth:S.isData3DTexture?At=Math.floor(Re.depth*de):At=1,Ft=0,Zt=0,re=0}V!==null?(Nt=V.x,oe=V.y,tn=V.z):(Nt=0,oe=0,tn=0);let we=ht.convert(U.format),Cn=ht.convert(U.type),Ot;U.isData3DTexture?(zt.setTexture3D(U,0),Ot=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),Ot=B.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),Ot=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let Hn=ft.getParameter(B.UNPACK_ROW_LENGTH),me=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),Lr=ft.getParameter(B.UNPACK_SKIP_PIXELS),Pn=ft.getParameter(B.UNPACK_SKIP_ROWS),zl=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,re);let Gs=S.isDataArrayTexture||S.isData3DTexture,Mr=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let de=Ut.get(S),Sn=Ut.get(U),zi=Ut.get(de.__renderTarget),Ue=Ut.get(Sn.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,zi.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let gn=0;gn<At;gn++)Gs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,Y,re+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(U).__webglTexture,Lt,tn+gn)),B.blitFramebuffer(Ft,Zt,Ft+It,Zt+vt,Nt,oe,Nt+It,oe+vt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||Ut.has(S)){let de=Ut.get(S),Sn=Ut.get(U);ft.bindFramebuffer(B.READ_FRAMEBUFFER,P),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let zi=0;zi<At;zi++)Gs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.__webglTexture,Y,re+zi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,Y),Mr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,Lt,tn+zi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,Lt),Y!==0?B.blitFramebuffer(Ft,Zt,Ft+It,Zt+vt,Nt,oe,Nt+It,oe+vt,B.COLOR_BUFFER_BIT,B.NEAREST):Mr?B.copyTexSubImage3D(Ot,Lt,Nt,oe,tn+zi,Ft,Zt,It,vt):B.copyTexSubImage2D(Ot,Lt,Nt,oe,Ft,Zt,It,vt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mr?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Ot,Lt,Nt,oe,tn,It,vt,At,we,Cn,Re.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,Lt,Nt,oe,tn,It,vt,At,we,Re.data):B.texSubImage3D(Ot,Lt,Nt,oe,tn,It,vt,At,we,Cn,Re):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Lt,Nt,oe,It,vt,we,Cn,Re.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Lt,Nt,oe,Re.width,Re.height,we,Re.data):B.texSubImage2D(B.TEXTURE_2D,Lt,Nt,oe,It,vt,we,Cn,Re);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Hn),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Lr),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,zl),Lt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),ft.unbindTexture()},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&zt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?zt.setTextureCube(S,0):S.isData3DTexture?zt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?zt.setTexture2DArray(S,0):zt.setTexture2D(S,0),ft.unbindTexture()},this.resetState=function(){F=0,O=0,K=null,ft.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}});function Bi(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ol.copy(t),Ol[n]=0,Ol.normalize();let c=.5*o/(o+a),h=1-Ol.angleTo(s)/l;return Math.sign(Ol[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ol,ki,Sp=ni(()=>{oa();Ol=new z;ki=class s extends ti{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,g=new z,p=.5/o;for(let _=0,y=0;_<f.length;_+=3,y+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*r,f[_+1]=h.y*Math.sign(l.y)+c.y*r,f[_+2]=h.z*Math.sign(l.z)+c.z*r,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/m)){case 0:g.set(1,0,0),u[y+0]=Bi(g,c,"z","y",r,n),u[y+1]=1-Bi(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[y+0]=1-Bi(g,c,"z","y",r,n),u[y+1]=1-Bi(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[y+0]=1-Bi(g,c,"x","z",r,t),u[y+1]=Bi(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[y+0]=1-Bi(g,c,"x","z",r,t),u[y+1]=1-Bi(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[y+0]=1-Bi(g,c,"x","y",r,t),u[y+1]=1-Bi(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[y+0]=Bi(g,c,"x","y",r,t),u[y+1]=1-Bi(g,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function aa(s){return new dl({color:0,emissive:16777215,emissiveIntensity:s})}var la,bp=ni(()=>{oa();la=class extends Is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ti;t.deleteAttribute("uv");let e=new Mn({side:wn}),n=new Mn,i=new Zi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ol(t,n,6),a=new un;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new $t(t,aa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $t(t,aa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new $t(t,aa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new $t(t,aa(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new $t(t,aa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new $t(t,aa(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Au(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new lr(n);return i.colorSpace=hn,i.anisotropy=8,i}function Tp(s,t,e,n,i,r){s.beginPath(),s.roundRect(t,e,n,i,r)}function GS(){return Au(720,1480,(s,t,e)=>{let n=s.createLinearGradient(0,0,t,e);n.addColorStop(0,"#1a0204"),n.addColorStop(.55,"#07070a"),n.addColorStop(1,"#2a0306"),Tp(s,0,0,t,e,96),s.fillStyle=n,s.fill(),s.save(),s.clip();let i=s.createRadialGradient(t*.5,e*.62,10,t*.5,e*.62,t*.75);i.addColorStop(0,"rgba(255,30,30,.55)"),i.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=i,s.fillRect(0,0,t,e),s.strokeStyle="rgba(255,255,255,.05)",s.lineWidth=2;for(let l=0;l<e;l+=48)s.beginPath(),s.moveTo(0,l),s.lineTo(t,l),s.stroke();Tp(s,t/2-110,34,220,62,31),s.fillStyle="#000",s.fill(),s.fillStyle="#fff",s.textAlign="center",s.font='600 190px "Heebo Variable", sans-serif',s.fillText("10:24",t/2,360),s.font='500 44px "Heebo Variable", sans-serif',s.fillStyle="rgba(255,255,255,.75)",s.fillText("\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05E9\u05DC\u05DA \u2014 \u05DB\u05DE\u05D5 \u05D7\u05D3\u05E9",t/2,440);let r=t/2,o=e*.62,a=150;s.shadowColor="#ff2020",s.shadowBlur=60,s.strokeStyle="#ff2a2a",s.lineWidth=34,s.lineCap="round",s.beginPath(),s.arc(r,o,a,-Math.PI/2+.55,Math.PI*1.5-.55),s.stroke(),s.beginPath(),s.moveTo(r,o-a-40),s.lineTo(r,o-20),s.stroke(),s.shadowBlur=0,s.font='400 92px "Secular One", sans-serif',s.fillStyle="#fff",s.fillText("UPDOS",t/2,e*.86),s.font='400 44px "Secular One", sans-serif',s.fillStyle="#ff3b3b",s.fillText("\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D5\u05E1\u05DC\u05D5\u05DC\u05E8",t/2,e*.86+64),s.restore()})}function HS(s){return Au(256,512,(t,e,n)=>{t.fillStyle="#000",t.fillRect(0,0,e,n),Tp(t,0,0,e,n,s),t.fillStyle="#fff",t.fill()})}function VS(){return Au(512,256,(s,t,e)=>{s.fillStyle="#0d1512",s.fillRect(0,0,t,e);for(let n=0;n<90;n++){s.strokeStyle=Math.random()<.3?"rgba(255,60,40,.9)":"rgba(230,180,90,.7)",s.lineWidth=Math.random()*2+1;let i=Math.random()*t,r=Math.random()*e;s.beginPath(),s.moveTo(i,r);for(let o=0;o<4;o++)Math.random()<.5?i+=(Math.random()-.5)*160:r+=(Math.random()-.5)*90,s.lineTo(i,r);s.stroke()}})}function WS(){return Au(256,384,(s,t,e)=>{let n=s.createLinearGradient(0,0,t,0);n.addColorStop(0,"#2b2d33"),n.addColorStop(1,"#16171b"),s.fillStyle=n,s.fillRect(0,0,t,e),s.fillStyle="#ff2a2a",s.fillRect(0,e*.78,t,10),s.fillStyle="#d8d8dc",s.textAlign="center",s.font='700 40px "Heebo Variable", sans-serif',s.fillText("Li-ion",t/2,e*.45),s.font='400 24px "Heebo Variable", sans-serif',s.fillStyle="#8b8d95",s.fillText("UPDOS LAB",t/2,e*.55)})}function O_(s,{onLabels:t}={}){let e=matchMedia("(max-width: 820px)").matches,n=new sa({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio,e?1.5:1.75)),n.toneMapping=jr,n.toneMappingExposure=1.05;let i=new Is,r=new _r(n);i.environment=r.fromScene(new la,.04).texture;let o=new vn(30,1,.1,100);o.position.set(0,0,6.2),i.add(new _l(16777215,.15));let a=new Jr(16777215,1.6);a.position.set(3,4,5),i.add(a);let l=new Zi(N_,30,12,1.6);l.position.set(-2.2,1.2,-2),i.add(l);let c=new Zi(16724e3,18,10,1.6);c.position.set(2.5,-1.5,-1.5),i.add(c);let h=.74,f=1.52,d=.085,u=new ge;i.add(u);let m=new dn({color:3816258,metalness:1,roughness:.26,clearcoat:.6}),g=new dn({color:328967,metalness:.2,roughness:.08,clearcoat:1,clearcoatRoughness:.03}),p=[];function _(Mt,St,Tt){return Mt.userData.home=Mt.position.z,Mt.userData.hx=Mt.position.x,Mt.userData.explode=St,Mt.userData.label=Tt,u.add(Mt),p.push(Mt),Mt}let y=_(new $t(new ki(h,f,d*.62,6,.1),m),0,"\u05DE\u05E1\u05D2\u05E8\u05EA \u05D5\u05DC\u05D7\u05E6\u05E0\u05D9\u05DD"),T=new ki(.02,.16,.03,2,.008);[[h/2+.006,.32],[-h/2-.006,.38],[-h/2-.006,.18]].forEach(([Mt,St])=>{let Tt=new $t(T,m);Tt.position.set(Mt,St,0),y.add(Tt)});let v=new ge;v.position.z=d*.31+.006;let b=new $t(new ki(h-.01,f-.01,.012,4,.095),g);v.add(b);let E=new $t(new Zr(h-.05,f-.05),new qr({map:GS(),alphaMap:HS(60),transparent:!0,toneMapped:!1}));E.position.z=.0065,v.add(E),_(v,.62,"\u05DE\u05E1\u05DA \u05D5\u05EA\u05E6\u05D5\u05D2\u05D4");let x=new ge;x.position.set(0,.42,.012);let M=new $t(new ki(h*.84,f*.3,.012,2,.01),new Mn({map:VS(),emissiveMap:null,roughness:.6,metalness:.3}));x.add(M);let C=new dn({color:1381914,metalness:.8,roughness:.3});[[0,.02,.16,.14],[-.2,-.07,.1,.08],[.2,.08,.08,.1],[.18,-.1,.12,.06]].forEach(([Mt,St,Tt,Kt])=>{let Vt=new $t(new ti(Tt,Kt,.016),C);Vt.position.set(Mt,St,.012),x.add(Vt)}),_(x,.3,"\u05DC\u05D5\u05D7 \u05D0\u05DD \u05D5\u05E9\u05D1\u05D1\u05D9\u05DD");let w=new $t(new ki(h*.62,f*.44,.03,2,.012),new Mn({map:WS(),roughness:.5,metalness:.4}));w.position.set(0,-.2,-.005),_(w,.05,"\u05E1\u05D5\u05DC\u05DC\u05D4");let N=new ge;N.position.z=-d*.31-.006,N.add(new $t(new ki(h-.01,f-.01,.012,4,.095),new dn({color:789519,metalness:.5,roughness:.18,clearcoat:1})));let D=new $t(new ki(.3,.3,.03,3,.06),g);D.position.set(.17,.53,-.018),N.add(D);let H=new dn({color:131588,metalness:.1,roughness:.02,clearcoat:1,iridescence:1,iridescenceIOR:1.6}),P=new dn({color:10132645,metalness:1,roughness:.15});[[.1,.6],[.24,.6],[.17,.46]].forEach(([Mt,St])=>{let Tt=new $t(new cr(.052,.052,.03,40),P);Tt.rotation.x=Math.PI/2,Tt.position.set(Mt,St,-.04),N.add(Tt);let Kt=new $t(new cr(.04,.04,.032,40),H);Kt.rotation.x=Math.PI/2,Kt.position.set(Mt,St,-.042),N.add(Kt)});let G=new $t(new Os(.09,.014,16,64,Math.PI*1.6),new qr({color:N_,toneMapped:!1}));G.rotation.z=Math.PI/2+Math.PI*.2,G.rotation.y=Math.PI,G.position.set(0,-.05,-.008),N.add(G);let F=new $t(new ti(.028,.11,.01),G.material);F.position.set(0,.04,-.008),N.add(F),_(N,-.5,"\u05D2\u05D1 \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05D5\u05DE\u05E6\u05DC\u05DE\u05D5\u05EA"),u.rotation.set(.12,-.45,.06);let O=e?380:900,K=new Float32Array(O*3),k=new Float32Array(O*3);for(let Mt=0;Mt<O;Mt++){K.set([(Math.random()-.5)*14,(Math.random()-.5)*9,(Math.random()-.5)*8-2],Mt*3);let St=Math.random()<.35?[1,.15,.12]:[.75,.78,.85];k.set(St,Mt*3)}let R=new Qn;R.setAttribute("position",new ci(K,3)),R.setAttribute("color",new ci(k,3));let $=new ll(R,new Zo({size:.022,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:Ml}));i.add($);let rt={explode:0,x:e?0:-1.15,y:e?-1.05:0,s:e?.64:1,rotY:-.45,rotX:.12,spin:1,enter:0},Rt={x:0,y:0,tx:0,ty:0};addEventListener("pointermove",Mt=>{Rt.tx=Mt.clientX/innerWidth-.5,Rt.ty=Mt.clientY/innerHeight-.5},{passive:!0});function q(){let Mt=s.clientWidth,St=s.clientHeight;n.setSize(Mt,St,!1),o.aspect=Mt/St,o.updateProjectionMatrix()}addEventListener("resize",q),q();let lt=new z,xt=!0,bt=performance.now(),ot=0,Dt=performance.now(),he=n.getPixelRatio();function Ct(Mt){if(requestAnimationFrame(Ct),!xt||document.hidden)return;let St=(Mt-bt)/1e3;++ot===60&&(6e4/(Mt-Dt)<40&&he>1&&(he=Math.max(1,he-.5),n.setPixelRatio(he),q()),ot=0,Dt=Mt),Rt.x+=(Rt.tx-Rt.x)*.05,Rt.y+=(Rt.ty-Rt.y)*.05;let Tt=rt.explode;u.position.set(rt.x,rt.y+Math.sin(St*1.2)*.04*(1-Tt),0);let Kt=rt.s*(.6+.4*rt.enter);if(u.scale.setScalar(Kt),u.rotation.y=rt.rotY+Rt.x*.5+Math.sin(St*.5)*.15*rt.spin+(1-rt.enter)*2.4,u.rotation.x=rt.rotX+Rt.y*.3,p.forEach(Vt=>{Vt.position.z=Vt.userData.home+Vt.userData.explode*Tt*1.5,Vt.position.x=Vt.userData.hx+Vt.userData.explode*Tt*.55}),$.rotation.y=St*.02+Rt.x*.15,$.rotation.x=Rt.y*.08,n.render(i,o),t&&Tt>.02){let Vt=s.getBoundingClientRect();t(p.map(Z=>(Z.getWorldPosition(lt),lt.x+=0,lt.project(o),{label:Z.userData.label,x:(lt.x+1)/2*Vt.width,y:(1-lt.y)/2*Vt.height})),Tt)}}return requestAnimationFrame(Ct),{state:rt,setRunning:Mt=>{xt=Mt},mobile:e}}var N_,U_=ni(()=>{oa();Sp();bp();N_=new Gt("#ff1a1a")});var B_,F_=ni(()=>{B_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 808 723" class="logo-svg">\r
<g class="lg lg-phone-top" fill="#ffffff" fill-rule="evenodd"><path d="M336.17,30.17L335.83,31.17L335.33,31.67L334.00,34.33L334.00,34.83L333.17,36.50L333.00,37.50L332.00,39.33L331.83,41.00L331.17,42.17L331.00,44.00L330.17,46.17L330.00,48.00L329.17,50.17L329.00,52.00L328.17,54.17L328.00,56.00L327.17,58.17L327.00,60.00L326.17,62.17L326.00,64.00L325.17,66.17L325.00,68.00L324.17,70.17L324.00,72.00L323.17,74.17L322.83,76.67L322.17,78.17L322.00,79.83L321.17,81.83L321.00,83.83L320.17,85.83L320.00,87.83L319.17,89.83L319.00,91.83L318.17,93.83L318.00,95.83L317.17,97.83L317.00,99.83L316.17,101.83L316.00,103.83L315.17,105.83L315.00,107.83L314.17,109.83L314.00,111.83L313.17,113.83L313.00,115.83L312.17,117.83L312.00,119.83L311.17,121.83L311.00,123.83L310.17,125.83L310.00,127.83L309.17,129.67L309.00,131.50L308.17,133.67L308.00,135.50L307.17,137.67L307.00,139.50L306.17,141.67L306.00,143.50L305.17,145.67L305.00,147.50L304.17,149.67L304.00,151.50L303.17,153.67L303.00,155.50L302.17,157.67L302.00,159.50L301.17,161.67L301.00,163.50L300.17,165.67L300.00,167.50L299.17,169.67L299.00,171.50L298.17,173.67L297.83,176.17L297.00,178.17L296.83,180.00L296.17,181.33L295.83,184.00L295.17,185.33L294.83,188.00L294.17,189.33L293.83,192.00L293.17,193.33L292.83,196.00L292.17,197.33L291.83,200.00L291.17,201.33L290.83,204.00L290.17,205.33L289.83,208.00L289.17,209.33L288.83,212.00L288.17,213.33L287.83,216.00L287.17,217.33L286.83,220.00L286.00,222.00L285.83,224.00L285.17,225.33L284.83,227.83L284.00,229.83L284.00,231.33L284.33,231.67L284.83,231.83L285.50,231.67L307.17,231.67L307.67,231.17L308.00,229.17L308.83,227.00L309.00,225.17L309.83,223.00L310.00,221.17L310.83,219.00L311.00,217.17L311.83,215.00L312.00,213.17L312.67,211.67L312.83,210.00L313.67,208.00L313.83,206.00L314.67,204.00L315.00,201.33L315.67,200.00L315.83,198.00L316.67,196.00L316.83,194.00L317.67,192.00L317.83,190.00L318.67,188.00L318.83,186.00L319.67,184.00L319.83,182.00L320.67,180.00L320.83,178.00L321.67,176.00L321.83,174.00L322.67,172.00L323.00,169.33L323.67,168.00L323.83,166.00L324.67,164.00L324.83,162.00L325.67,160.17L325.83,158.33L326.67,156.17L326.83,154.33L327.67,152.17L327.83,150.33L328.67,148.17L328.83,146.33L329.67,144.17L329.83,142.33L330.67,140.17L330.83,138.33L331.67,136.17L331.83,134.33L332.67,132.17L332.83,130.33L333.83,127.50L334.00,125.67L334.83,123.50L335.00,121.67L335.83,119.50L336.00,117.67L336.83,115.50L337.00,113.67L337.83,111.50L337.83,110.33L338.67,108.50L339.00,105.83L339.67,104.50L340.00,101.83L340.67,100.50L341.00,97.83L341.67,96.50L342.00,93.83L342.67,92.50L343.00,89.83L343.67,88.50L344.00,85.83L344.83,83.83L345.00,81.83L345.33,81.33L346.83,76.33L347.67,75.17L348.83,72.67L350.83,70.17L351.00,69.67L353.67,66.83L358.33,63.17L359.33,62.83L360.67,61.83L362.50,61.00L363.50,60.83L364.83,60.00L366.83,59.67L369.00,58.83L371.17,58.83L372.00,58.50L379.17,58.50L383.00,59.00L384.33,59.67L387.00,60.00L388.33,60.67L391.00,61.00L393.00,61.83L395.00,62.00L396.33,62.67L399.00,63.00L400.33,63.67L403.00,64.00L404.33,64.67L407.00,65.00L408.33,65.67L411.00,66.00L412.33,66.67L415.00,67.00L416.33,67.67L419.00,68.00L420.33,68.67L423.00,69.00L425.00,69.83L427.00,70.00L429.00,70.83L431.00,71.00L432.33,71.67L434.67,72.00L436.17,72.67L438.00,72.83L440.17,73.67L442.00,73.83L444.17,74.67L446.00,74.83L448.17,75.67L450.00,75.83L452.17,76.67L454.00,76.83L456.17,77.67L458.00,77.83L460.17,78.67L462.00,78.83L464.17,79.67L466.00,79.83L468.17,80.67L470.00,80.83L472.17,81.67L474.00,81.83L476.17,82.67L478.00,82.83L480.83,83.83L482.00,83.83L483.83,84.67L485.83,84.83L487.83,85.67L489.83,85.83L491.83,86.67L493.83,86.83L495.83,87.67L497.83,87.83L499.83,88.67L501.83,88.83L503.83,89.67L505.83,89.83L507.83,90.67L509.83,90.83L511.83,91.67L513.83,91.83L515.83,92.67L517.83,92.83L519.83,93.67L521.83,93.83L523.83,94.67L525.83,94.83L528.67,95.83L529.83,95.83L532.33,96.83L533.50,96.83L535.67,97.67L537.50,97.83L539.67,98.67L541.50,98.83L543.67,99.67L545.50,99.83L547.67,100.67L549.50,100.83L551.67,101.67L553.50,101.83L555.67,102.67L557.50,102.83L559.67,103.67L561.50,103.83L563.67,104.67L565.50,104.83L567.67,105.67L569.50,105.83L571.67,106.67L573.50,106.83L575.67,107.67L578.17,108.00L579.67,108.67L582.00,109.00L584.00,109.83L586.00,110.00L587.33,110.67L590.00,111.00L592.00,111.83L594.00,112.00L595.33,112.67L598.00,113.00L599.33,113.67L602.00,114.00L604.00,114.83L606.00,115.00L608.00,115.83L609.67,116.00L611.33,116.83L612.50,117.00L618.50,120.17L622.67,123.50L624.33,125.17L627.50,129.17L628.00,130.33L628.83,131.33L629.33,132.67L629.83,133.17L632.00,139.17L632.00,140.83L632.83,144.50L632.83,147.33L632.33,148.67L632.00,152.50L631.17,154.67L631.00,156.50L630.17,158.67L630.00,160.50L629.17,162.67L628.83,164.83L628.17,166.33L627.83,169.00L627.17,170.33L626.83,173.00L626.17,174.33L625.83,177.00L625.17,178.33L624.83,181.00L624.00,183.00L623.83,185.00L623.17,186.33L622.83,189.00L622.17,190.33L621.83,193.00L621.17,194.33L621.00,196.17L620.00,199.00L619.83,201.00L619.17,202.33L618.83,205.00L618.17,206.33L617.83,209.00L617.17,210.33L616.83,213.00L616.00,215.00L616.00,216.17L615.00,219.00L614.83,221.00L614.17,222.17L614.00,224.00L613.17,226.17L612.83,228.67L612.17,230.17L612.17,231.33L613.17,231.83L613.33,231.67L634.17,231.67L635.00,231.83L635.67,231.50L636.67,228.67L636.83,226.83L637.67,224.67L637.83,222.83L638.67,220.67L638.83,218.83L639.67,216.67L639.83,214.83L640.67,212.67L640.83,210.83L641.67,208.67L641.83,206.83L642.67,204.67L642.83,202.83L643.67,200.67L643.83,198.83L644.67,196.67L645.00,194.17L645.67,192.67L645.83,191.00L646.67,189.00L646.83,187.00L647.67,185.00L647.83,183.00L648.67,181.00L648.83,179.00L649.67,177.00L649.83,175.00L650.67,173.00L650.83,171.00L651.67,169.00L651.83,167.00L652.67,165.00L652.83,163.00L653.67,161.00L653.83,159.00L654.67,157.00L654.83,155.00L655.67,153.00L655.83,151.00L656.67,149.00L656.83,147.00L657.83,144.17L657.83,143.00L658.67,141.17L658.83,139.33L659.67,137.17L659.83,135.33L660.67,133.17L660.83,131.33L661.83,128.50L661.83,127.33L662.67,125.00L663.00,121.50L663.67,118.50L663.67,109.00L663.50,107.67L663.00,106.33L662.67,102.67L662.00,101.17L661.67,98.67L661.00,97.50L660.67,95.83L660.00,94.83L659.83,93.83L659.00,92.33L658.83,91.50L654.83,84.50L650.83,79.33L646.50,75.00L641.33,71.00L639.50,70.00L638.50,69.17L632.50,66.17L631.50,66.00L630.17,65.17L628.83,65.00L626.67,64.00L624.83,63.83L623.50,63.17L620.83,62.83L619.50,62.17L616.83,61.83L615.50,61.17L612.83,60.83L611.50,60.17L608.83,59.83L606.83,59.00L604.83,58.83L603.67,58.17L601.83,58.00L599.67,57.17L597.83,57.00L595.67,56.17L593.83,56.00L591.67,55.17L589.83,55.00L587.67,54.17L585.83,54.00L583.67,53.17L581.83,53.00L579.67,52.17L577.83,52.00L575.67,51.17L573.83,51.00L571.67,50.17L569.83,50.00L567.67,49.17L565.83,49.00L563.67,48.17L561.83,48.00L559.67,47.17L557.83,47.00L555.00,46.00L553.83,46.00L552.00,45.17L550.00,45.00L548.00,44.17L546.00,44.00L544.00,43.17L542.00,43.00L540.00,42.17L538.00,42.00L536.00,41.17L534.00,41.00L532.00,40.17L530.00,40.00L528.00,39.17L526.00,39.00L524.00,38.17L522.00,38.00L520.00,37.17L518.00,37.00L516.00,36.17L514.00,36.00L512.00,35.17L510.00,35.00L508.00,34.17L506.00,34.00L504.00,33.17L501.67,32.83L500.17,32.17L498.33,32.00L496.17,31.17L494.33,31.00L492.17,30.17L490.33,30.00L488.17,29.17L486.33,29.00L484.17,28.17L482.33,28.00L480.17,27.17L478.33,27.00L476.17,26.17L474.33,26.00L472.17,25.17L470.33,25.00L468.17,24.17L466.33,24.00L464.17,23.17L462.33,23.00L460.17,22.17L458.33,22.00L456.17,21.17L453.67,20.83L451.67,20.00L449.83,19.83L448.50,19.17L445.83,18.83L444.50,18.17L441.83,17.83L439.83,17.00L437.83,16.83L435.83,16.00L433.83,15.83L432.50,15.17L429.83,14.83L428.50,14.17L425.83,13.83L424.50,13.17L421.83,12.83L420.50,12.17L417.83,11.83L416.50,11.17L413.83,10.83L412.50,10.17L409.83,9.83L407.83,9.00L406.67,9.00L403.83,8.00L401.83,7.83L400.67,7.17L398.83,7.00L396.00,6.00L394.83,6.00L392.50,5.17L390.00,5.00L387.17,4.33L384.83,4.00L384.67,4.17L376.67,4.17L372.50,5.00L370.00,5.17L367.83,6.00L366.17,6.17L365.00,6.83L363.83,7.00L362.17,7.83L361.17,8.00L359.50,9.00L358.67,9.17L357.50,10.00L356.67,10.17L350.33,14.17L347.17,16.83L342.17,21.83L340.17,24.17ZM468.83,53.17L470.50,51.33L471.17,51.00L473.83,50.83L475.83,51.67L477.83,51.83L479.83,52.67L481.83,52.83L483.83,53.67L485.83,53.83L487.83,54.67L489.83,54.83L491.83,55.67L493.83,55.83L495.83,56.67L497.83,56.83L499.83,57.67L501.83,57.83L503.83,58.67L505.83,58.83L507.83,59.67L509.83,59.83L511.83,60.67L513.83,60.83L516.67,61.83L517.83,61.83L519.83,62.67L521.67,62.83L523.67,63.67L525.50,63.83L527.67,64.67L529.50,64.83L531.67,65.67L533.17,65.83L534.67,66.83L535.67,68.00L536.00,68.67L536.00,70.33L535.67,71.00L533.50,72.83L531.33,73.00L529.17,72.17L527.33,72.00L525.17,71.17L523.33,71.00L521.17,70.17L519.33,70.00L517.17,69.17L515.33,69.00L513.17,68.17L511.33,68.00L509.17,67.17L507.33,67.00L505.17,66.17L503.33,66.00L501.17,65.17L499.33,65.00L497.17,64.17L495.33,64.00L493.17,63.17L490.67,62.83L489.17,62.17L486.83,61.83L485.50,61.17L482.83,60.83L481.50,60.17L478.83,59.83L476.83,59.00L474.83,58.83L473.50,58.17L471.33,57.83L470.00,56.83L468.83,55.17Z"/></g>\r
<g class="lg lg-phone-bot" fill="#ffffff" fill-rule="evenodd"><path d="M213.83,510.33L213.17,511.83L213.00,513.83L212.17,515.83L212.00,517.83L211.17,519.83L211.00,521.83L210.17,523.83L210.00,525.83L209.17,527.83L208.83,530.17L208.17,531.67L208.00,533.50L207.17,535.67L207.00,537.50L206.17,539.67L206.00,541.50L205.17,543.67L205.00,545.50L204.17,547.67L204.00,549.50L203.17,551.67L203.00,553.50L202.17,555.67L202.00,557.50L201.17,559.67L201.00,561.50L200.17,563.67L200.00,565.50L199.17,567.67L199.00,569.50L198.17,571.67L198.00,573.50L197.00,576.33L197.00,577.50L196.17,579.33L195.83,582.00L195.17,583.33L195.00,585.17L194.00,588.00L193.83,589.83L193.00,592.00L192.83,594.00L192.00,596.00L191.83,598.17L191.00,600.67L190.83,604.33L190.33,606.50L190.33,612.67L190.83,614.50L191.17,619.17L191.83,621.17L192.17,623.50L193.00,625.33L193.17,626.67L193.83,627.83L194.00,629.00L194.83,630.17L195.17,631.67L195.83,632.50L196.33,633.83L196.83,634.33L197.17,635.33L199.00,638.33L200.67,640.33L202.17,642.67L207.33,648.00L213.50,652.83L214.17,653.00L215.17,653.83L217.67,655.00L218.83,655.83L219.67,656.00L220.83,656.83L221.33,656.83L223.17,657.83L224.17,658.00L225.00,658.50L227.83,659.17L228.67,659.67L230.50,659.83L232.67,660.67L234.50,660.83L236.67,661.67L238.50,661.83L240.67,662.67L242.50,662.83L244.67,663.67L246.50,663.83L248.67,664.67L250.50,664.83L252.67,665.67L255.17,666.00L257.00,666.83L259.00,667.00L260.33,667.67L263.00,668.00L264.33,668.67L267.00,669.00L268.33,669.67L271.00,670.00L272.33,670.67L275.00,671.00L276.33,671.67L279.00,672.00L280.33,672.67L283.00,673.00L284.33,673.67L287.00,674.00L288.33,674.67L291.00,675.00L292.33,675.67L295.00,676.00L297.00,676.83L299.00,677.00L300.33,677.67L302.83,678.00L304.17,678.67L306.00,678.83L308.17,679.67L310.00,679.83L312.17,680.67L314.00,680.83L316.17,681.67L318.00,681.83L320.17,682.67L322.00,682.83L324.17,683.67L326.00,683.83L328.17,684.67L330.00,684.83L332.17,685.67L334.00,685.83L336.17,686.67L338.00,686.83L340.17,687.67L342.00,687.83L344.17,688.67L346.00,688.83L348.83,689.83L350.00,689.83L351.83,690.67L353.83,690.83L355.83,691.67L357.83,691.83L359.83,692.67L361.83,692.83L363.83,693.67L365.83,693.83L367.83,694.67L369.83,694.83L371.83,695.67L373.83,695.83L375.83,696.67L377.83,696.83L379.83,697.67L381.83,697.83L383.83,698.67L385.83,698.83L387.83,699.67L389.83,699.83L392.67,700.83L393.83,700.83L395.83,701.67L398.17,702.00L399.67,702.67L401.50,702.83L403.67,703.67L405.50,703.83L407.67,704.67L409.50,704.83L411.67,705.67L413.50,705.83L415.67,706.67L417.50,706.83L419.67,707.67L421.50,707.83L423.67,708.67L425.50,708.83L427.67,709.67L429.50,709.83L431.67,710.67L433.50,710.83L435.67,711.67L437.50,711.83L439.67,712.67L442.17,713.00L443.67,713.67L446.00,714.00L447.33,714.67L450.00,715.00L451.33,715.67L454.00,716.00L455.33,716.67L458.00,717.00L460.00,717.83L462.17,718.00L465.00,718.83L477.83,719.00L478.00,718.83L481.83,718.67L483.50,718.00L485.50,717.83L488.17,716.83L488.83,716.83L490.67,716.00L492.17,715.67L493.50,714.83L494.00,714.83L495.50,714.00L496.33,713.83L497.33,713.00L498.67,712.50L499.17,712.00L501.67,710.67L502.33,710.00L504.50,708.67L508.50,705.17L513.83,699.33L517.50,694.00L520.67,687.67L521.00,686.17L521.67,685.17L521.83,683.83L522.67,682.17L523.00,679.83L523.67,678.50L524.00,675.83L524.67,674.50L524.83,672.67L525.83,669.83L526.00,668.00L526.83,665.83L527.00,663.83L527.83,661.83L527.83,660.67L528.67,658.50L528.83,656.67L529.83,653.83L530.00,652.00L530.83,649.83L531.00,647.83L531.83,645.83L532.00,643.83L532.83,641.83L533.00,640.17L533.67,638.67L533.83,636.83L534.67,634.67L534.83,632.83L535.67,630.67L535.83,628.83L536.67,626.67L536.83,624.83L537.67,622.67L537.83,620.83L538.67,618.67L538.83,616.83L539.67,614.67L539.83,612.83L540.67,610.67L540.83,608.83L541.67,606.67L541.83,604.83L542.67,602.67L542.83,600.83L543.67,598.67L543.83,596.83L544.83,594.00L544.83,592.83L545.67,591.00L545.83,589.00L546.67,587.00L546.83,585.00L547.67,583.00L547.83,581.00L548.67,579.00L548.83,577.00L549.67,575.00L549.83,573.00L550.67,571.00L550.83,569.00L551.67,567.00L551.83,565.00L552.67,563.00L552.83,561.00L553.67,559.00L553.83,557.00L554.67,555.00L554.83,553.00L555.67,551.00L555.83,549.00L556.67,547.00L556.83,545.00L557.67,543.17L557.83,541.33L558.67,539.17L558.83,537.33L559.67,535.17L559.83,533.33L560.67,531.17L560.83,529.33L561.67,527.17L561.83,525.33L562.67,523.17L562.83,521.33L563.67,519.17L563.83,517.33L564.67,515.17L565.00,512.67L565.83,510.67L565.50,509.83L565.00,509.67L564.50,509.83L542.50,509.83L542.00,510.33L541.83,511.33L541.17,512.83L541.00,514.83L540.17,516.83L540.00,518.83L539.17,520.83L539.00,522.83L538.17,524.83L537.83,527.17L537.00,529.33L536.83,531.17L536.00,533.33L535.83,535.17L535.00,537.33L534.83,539.17L534.00,541.33L533.83,543.17L533.00,545.33L532.83,547.17L532.00,549.33L531.83,551.17L531.00,553.33L530.83,555.17L530.00,557.33L529.83,559.17L529.00,561.33L528.83,563.17L528.00,565.33L527.83,567.17L527.00,569.33L526.83,571.17L526.00,573.33L526.00,574.50L525.17,576.33L524.83,579.00L524.17,580.33L523.83,583.00L523.00,585.00L522.83,587.00L522.17,588.33L521.83,591.00L521.17,592.33L520.83,595.00L520.17,596.33L519.83,599.00L519.17,600.33L518.83,603.00L518.17,604.33L517.83,607.00L517.17,608.33L516.83,611.00L516.00,613.00L515.83,615.00L515.17,616.33L514.83,618.67L514.17,619.83L513.83,621.33L511.83,625.33L510.17,627.33L509.83,628.17L506.67,631.67L501.17,635.67L496.33,638.00L495.17,638.17L494.00,638.83L492.00,639.00L490.67,639.50L488.00,640.00L481.67,640.00L477.50,639.00L476.17,639.00L474.17,638.17L472.33,638.00L470.17,637.17L468.33,637.00L466.17,636.17L464.33,636.00L462.17,635.17L460.33,635.00L458.17,634.17L456.33,634.00L454.17,633.17L452.33,633.00L450.17,632.17L448.33,632.00L446.17,631.17L444.33,631.00L442.17,630.17L440.33,630.00L438.17,629.17L436.33,629.00L434.17,628.17L432.33,628.00L430.17,627.17L427.67,626.83L425.67,626.00L424.00,625.83L422.50,625.17L419.83,624.83L418.50,624.17L415.83,623.83L414.50,623.17L411.83,622.83L410.50,622.17L407.83,621.83L405.83,621.00L403.83,620.83L402.50,620.17L399.83,619.83L398.50,619.17L395.83,618.83L394.50,618.17L392.67,618.00L389.83,617.00L387.83,616.83L386.50,616.17L383.83,615.83L381.83,615.00L379.83,614.83L378.50,614.17L376.00,613.83L374.67,613.17L372.83,613.00L370.67,612.17L368.83,612.00L366.67,611.17L364.83,611.00L362.67,610.17L360.83,610.00L358.67,609.17L356.83,609.00L354.67,608.17L352.83,608.00L350.67,607.17L348.83,607.00L346.67,606.17L344.83,606.00L342.67,605.17L340.83,605.00L338.67,604.17L336.83,604.00L334.67,603.17L332.83,603.00L330.67,602.17L328.17,601.83L326.83,601.17L325.00,601.00L323.00,600.17L321.00,600.00L319.00,599.17L317.00,599.00L315.00,598.17L313.00,598.00L311.00,597.17L309.00,597.00L307.00,596.17L305.00,596.00L303.00,595.17L301.00,595.00L299.00,594.17L297.00,594.00L295.00,593.17L293.00,593.00L291.00,592.17L289.00,592.00L287.00,591.17L285.00,591.00L282.17,590.00L281.00,590.00L279.00,589.17L276.67,588.83L275.17,588.17L273.33,588.00L271.17,587.17L269.33,587.00L267.17,586.17L265.33,586.00L263.17,585.17L261.33,585.00L259.17,584.17L257.33,584.00L255.17,583.17L252.67,582.83L250.67,582.00L249.33,581.83L248.33,581.17L247.33,581.00L241.33,577.67L239.50,576.00L238.83,575.67L235.17,572.00L234.83,571.33L233.83,570.33L232.67,568.33L232.00,567.67L229.83,563.33L229.67,562.17L228.83,560.50L228.83,559.67L228.17,557.83L228.17,556.83L227.83,555.83L227.83,549.17L228.83,545.50L228.83,544.33L229.67,542.17L229.83,540.33L230.67,538.17L230.83,536.33L231.67,534.17L231.83,532.33L232.83,529.50L232.83,528.33L233.67,526.50L233.83,524.67L234.83,521.83L235.00,519.83L235.67,518.50L236.00,515.83L236.67,514.50L236.83,512.67L237.50,511.00L237.50,510.17L237.00,509.83L215.33,509.83L214.83,509.67ZM352.17,628.83L356.83,628.83L360.33,629.83L361.17,629.83L363.17,630.83L364.00,631.00L368.67,634.17L371.83,637.67L372.17,638.50L372.83,639.17L373.67,640.67L375.00,643.83L375.00,644.83L375.83,647.50L376.00,651.50L375.67,653.67L375.17,654.83L374.83,657.00L372.67,661.50L371.00,663.67L368.00,666.67L366.50,667.83L363.00,669.83L362.00,670.00L359.50,671.00L358.00,671.00L357.00,671.33L352.00,671.33L351.17,671.00L349.67,671.00L348.83,670.83L347.67,670.17L346.17,669.83L345.67,669.33L342.33,667.67L340.17,665.83L337.17,662.50L334.83,658.33L334.67,657.17L333.83,655.50L333.83,654.17L333.50,653.17L333.50,647.33L333.83,646.17L333.83,644.83L334.67,643.17L335.00,641.67L337.00,638.17L338.83,635.83L340.67,634.00L341.17,633.83L343.67,631.83L347.50,630.00L348.83,629.83Z"/></g>\r
<g class="lg lg-U" fill="#ffffff" fill-rule="evenodd"><path d="M151.67,344.67L151.17,344.17L146.00,344.17L145.83,344.33L132.17,344.33L130.33,344.83L121.67,344.83L121.33,345.00L121.00,345.83L121.17,346.50L121.00,352.17L120.67,354.67L120.17,356.33L119.83,359.67L119.33,360.67L119.00,362.50L118.17,364.17L117.83,365.67L117.33,366.17L117.00,367.17L114.83,370.33L111.50,373.67L108.50,375.67L106.17,376.83L104.83,377.17L103.83,377.83L102.33,378.00L101.17,378.67L100.00,379.00L97.83,379.17L96.17,379.83L92.67,380.00L91.50,380.33L89.17,380.50L88.33,380.83L72.00,381.00L71.83,380.83L69.17,380.83L67.33,380.33L64.33,380.00L62.17,380.00L59.50,379.17L57.33,379.00L55.50,378.17L53.67,377.83L52.50,377.17L51.17,376.83L50.67,376.33L47.33,374.67L44.67,372.50L41.83,369.33L40.00,366.33L39.83,365.50L38.83,363.67L38.83,363.00L38.00,361.17L37.83,359.33L36.83,355.83L36.83,353.33L36.50,351.17L36.50,347.33L36.33,346.67L35.83,346.17L34.67,346.00L34.50,346.17L28.67,346.17L28.50,346.33L14.50,346.33L13.33,346.83L6.33,346.83L6.17,346.67L5.00,347.00L4.67,347.83L4.83,348.17L5.00,357.50L5.33,360.33L6.00,363.00L6.00,365.17L6.83,367.67L7.00,369.83L7.83,371.83L8.17,374.17L8.83,375.33L9.00,376.67L9.83,378.17L10.17,379.67L13.17,385.83L13.67,386.33L14.17,387.50L16.17,390.50L18.17,393.00L23.83,398.67L27.67,401.67L32.50,404.67L33.67,405.00L34.17,405.50L35.67,406.00L37.00,406.83L38.00,407.00L39.33,407.83L40.50,408.00L42.17,408.83L43.50,409.00L44.67,409.67L47.00,410.00L49.00,410.83L51.17,411.00L53.67,411.83L55.83,411.83L56.67,412.17L60.50,412.83L66.33,413.00L67.50,413.50L71.50,413.50L71.67,413.67L88.33,413.50L90.00,413.00L95.50,412.83L98.67,412.33L99.50,412.00L103.17,411.67L105.83,410.83L108.00,410.67L109.83,409.83L111.50,409.67L112.83,409.00L114.00,408.83L115.67,408.00L117.17,407.67L118.17,407.00L119.67,406.67L120.50,406.00L121.33,405.83L122.83,404.83L123.67,404.67L128.33,401.83L133.83,397.50L136.83,394.50L140.83,389.33L141.83,387.50L142.67,386.50L145.67,380.50L145.83,379.50L146.83,377.67L147.00,376.33L147.83,374.67L148.00,373.17L148.83,371.17L148.83,370.00L149.67,367.83L149.83,365.17L150.83,361.17L151.00,355.50L151.50,354.33ZM121.67,263.50L121.17,264.00L121.00,264.83L121.17,265.50L121.17,319.33L121.00,319.50L121.17,320.67L121.67,321.00L133.33,321.00L135.50,321.50L151.17,321.67L151.67,321.17L151.67,265.33L151.83,265.17L151.67,264.00L151.17,263.50L150.50,263.33L122.33,263.33ZM4.83,264.00L4.83,317.67L4.67,318.00L5.00,318.83L5.83,319.17L6.33,319.00L16.33,319.00L18.17,319.50L31.83,319.50L34.50,319.83L35.83,319.67L36.33,319.17L36.50,318.50L36.50,264.50L36.33,264.00L35.33,263.33L5.67,263.33Z"/></g>\r
<g class="lg lg-P" fill="#ffffff" fill-rule="evenodd"><path d="M197.83,343.50L195.17,343.33L193.33,343.83L168.33,344.00L167.83,344.33L167.67,344.83L167.83,345.33L167.83,411.17L168.33,411.67L168.83,411.83L169.50,411.67L196.50,411.67L197.00,411.83L197.83,411.67L198.33,411.17L198.50,410.50L198.50,344.50ZM308.83,342.33L308.17,341.67L307.33,341.83L296.00,341.83L295.83,342.00L280.50,342.00L280.33,342.17L268.17,342.17L268.00,342.00L266.50,342.33L253.17,342.33L251.33,342.83L208.67,343.17L206.67,343.50L206.17,344.00L206.00,344.83L206.17,345.50L206.17,371.33L206.00,372.00L206.17,372.50L206.67,372.83L267.17,372.83L270.17,372.50L271.50,372.00L275.17,371.67L276.67,371.00L278.83,370.67L280.00,370.00L281.17,369.83L282.83,369.00L284.17,368.67L284.67,368.17L286.33,367.67L286.83,367.17L288.17,366.67L290.33,365.17L291.50,364.67L297.50,359.83L300.83,356.17L301.00,355.67L303.67,352.50L304.17,351.33L305.67,349.17L306.00,348.17L306.50,347.67L307.00,346.17L307.67,345.33L308.00,344.00L308.67,343.17ZM167.83,264.00L167.83,320.50L167.67,321.00L167.83,321.50L168.33,321.83L196.33,322.00L196.50,322.17L198.00,322.00L198.50,321.33L198.50,298.33L198.33,297.83L198.67,297.00L199.83,296.33L200.33,296.50L263.67,296.50L263.83,296.33L264.83,296.67L268.67,297.00L270.33,297.83L271.50,298.00L273.33,299.00L275.83,300.83L277.83,302.83L279.67,305.33L280.17,306.67L280.83,307.50L281.00,308.67L282.00,311.00L282.33,314.33L282.83,316.33L282.83,320.50L282.33,322.33L282.67,323.50L283.67,323.83L299.00,323.83L299.17,324.00L311.50,324.00L311.67,324.17L312.50,324.00L312.83,323.50L313.00,322.50L312.83,308.50L312.00,305.00L311.67,301.67L311.00,300.17L310.83,298.33L309.83,296.00L309.67,294.67L309.00,293.67L308.67,292.17L306.50,287.67L304.67,284.50L301.83,280.50L297.83,276.17L294.50,273.33L293.50,272.83L291.50,271.17L290.50,270.83L289.83,270.17L283.50,267.00L282.83,267.00L281.17,266.17L279.83,266.00L278.00,265.17L276.00,265.00L274.33,264.33L272.33,264.00L268.67,263.83L267.33,263.33L168.67,263.33Z"/></g>\r
<g class="lg lg-D" fill="#ffffff" fill-rule="evenodd"><path d="M469.83,339.50L469.33,339.00L447.33,339.17L447.17,339.33L439.67,339.33L439.33,339.50L439.00,340.17L438.83,343.17L438.33,344.50L437.83,349.00L437.17,350.33L437.00,352.00L436.17,353.67L435.83,355.33L432.83,361.50L430.83,364.50L429.17,366.50L424.83,370.83L424.17,371.17L422.33,372.83L419.33,374.67L414.67,376.83L413.33,377.00L410.83,378.00L407.17,378.33L405.33,378.83L356.67,378.83L355.83,378.17L355.67,377.33L355.67,342.50L355.83,342.33L355.67,341.33L355.17,341.00L325.67,341.33L324.83,342.00L324.83,411.17L325.00,411.50L325.83,411.83L326.50,411.67L408.83,411.67L413.33,410.83L415.17,410.83L417.67,410.00L419.83,409.83L422.17,408.83L423.67,408.67L425.17,407.83L426.33,407.67L427.33,407.00L428.33,406.83L429.67,406.00L430.50,405.83L432.83,404.67L433.50,404.00L434.83,403.50L440.50,399.83L441.33,399.00L443.17,397.83L447.50,394.00L450.83,390.50L455.67,384.50L456.17,383.33L457.67,381.50L458.00,380.50L458.67,379.83L459.17,378.67L459.67,378.17L459.83,377.33L460.67,376.17L461.00,375.17L461.50,374.67L462.00,373.00L462.67,372.17L463.00,370.83L463.83,369.50L464.00,368.33L464.67,367.33L464.83,366.17L465.67,364.67L466.00,362.67L466.50,361.83L467.00,359.17L467.67,357.67L468.00,354.67L468.83,352.17L469.00,348.50L469.33,347.83L469.67,345.83ZM324.83,264.00L324.83,323.83L325.67,324.50L346.33,324.67L346.50,324.83L355.17,324.83L355.50,324.67L355.83,324.00L355.67,323.33L355.67,297.67L356.33,296.50L356.83,296.33L357.33,296.50L406.17,296.50L407.67,296.83L410.00,296.83L412.17,297.67L413.67,297.83L415.00,298.50L416.50,298.83L417.67,299.67L418.50,299.83L419.67,300.67L420.67,301.00L421.33,301.67L423.17,302.67L427.00,305.83L431.17,310.67L432.17,312.50L433.00,313.50L433.17,314.17L433.67,314.67L434.17,316.17L434.67,316.67L435.00,317.83L435.83,319.17L436.00,320.50L436.83,322.00L437.00,323.50L438.00,326.00L438.67,326.50L468.67,326.83L469.17,326.67L469.50,326.17L468.83,322.50L468.67,319.33L467.83,316.83L467.67,314.67L466.83,312.67L466.50,310.67L466.00,309.83L465.83,308.33L465.00,307.00L464.67,305.50L463.83,303.83L463.83,303.33L463.00,302.00L462.67,300.67L461.83,299.50L461.67,298.67L460.83,297.50L460.67,296.67L460.17,296.17L459.67,295.00L459.00,294.33L458.67,293.33L457.83,292.33L456.83,290.50L452.83,285.33L445.50,278.00L438.83,273.17L436.17,271.83L435.67,271.33L434.33,270.83L433.83,270.33L432.33,269.83L431.00,269.00L430.50,269.00L429.17,268.17L428.17,268.00L426.67,267.17L424.83,266.83L423.67,266.17L421.67,265.83L419.50,265.00L418.00,265.00L415.50,264.17L410.50,263.83L408.33,263.33L325.67,263.33Z"/></g>\r
<g class="lg lg-power" fill="#ff1f2d" fill-rule="evenodd"><path d="M627.83,283.50L623.00,278.83L621.17,277.83L619.17,275.83L617.17,274.83L616.50,274.00L615.33,273.17L614.50,273.00L613.83,272.33L613.33,272.17L613.00,272.50L613.00,273.50L612.00,274.83L612.00,276.50L611.00,278.00L611.00,279.50L610.17,280.83L610.00,282.50L609.00,284.50L609.00,286.50L608.00,287.83L608.00,289.50L607.00,290.83L607.00,292.50L606.00,294.00L606.00,295.50L605.17,296.83L605.00,298.50L604.33,299.67L604.00,300.83L604.00,302.50L603.00,303.83L603.17,305.67L606.83,309.17L607.33,310.50L608.83,312.17L609.17,313.33L609.83,314.00L612.00,318.33L612.00,319.00L612.33,319.67L613.00,320.33L613.00,321.83L614.00,323.33L614.00,325.67L614.33,327.00L615.00,328.33L615.00,332.50L615.17,332.67L615.00,334.17L615.33,335.67L615.33,340.67L615.00,342.50L615.00,346.50L614.17,348.00L614.00,350.50L613.17,352.17L613.00,354.33L612.00,355.50L612.00,356.50L611.17,357.50L611.00,358.50L610.17,359.50L610.00,360.50L609.17,361.33L608.83,362.67L607.33,364.17L606.83,365.67L601.67,370.83L599.33,372.17L597.67,373.83L596.67,374.00L595.67,374.83L594.67,375.00L593.67,375.83L592.67,376.00L591.33,377.00L589.17,377.17L587.50,378.00L585.50,378.00L583.67,378.33L582.50,379.00L545.33,379.00L544.17,378.33L542.17,378.00L539.33,378.00L538.00,377.00L536.50,377.00L535.50,376.17L534.33,376.00L533.33,375.17L532.33,375.00L531.50,374.17L530.17,373.83L528.33,372.00L526.17,370.83L522.00,366.67L521.67,365.50L520.00,363.67L518.67,361.17L518.00,360.67L517.83,359.50L516.83,358.33L516.83,357.17L516.00,356.00L515.67,354.50L514.83,353.50L514.83,351.83L513.83,350.50L513.83,347.50L512.83,345.50L512.83,340.50L512.67,340.33L512.83,329.33L513.67,327.67L513.83,324.33L514.83,322.83L514.83,321.33L515.83,319.83L515.83,318.50L516.67,317.50L516.83,316.50L517.67,315.50L518.00,314.17L518.83,313.33L519.83,311.33L520.83,310.33L522.00,308.17L526.17,304.00L528.33,302.83L529.33,301.83L531.67,300.67L532.67,299.67L532.83,298.50L531.00,296.67L530.50,295.33L528.83,293.33L528.00,292.67L527.50,291.33L525.83,289.33L525.00,288.67L523.83,286.50L522.00,284.67L520.83,282.50L519.00,280.67L517.83,278.50L516.00,276.67L515.50,275.50L513.67,273.17L513.33,273.00L512.67,273.17L510.50,275.00L509.83,275.17L507.33,277.00L504.67,279.83L502.67,281.00L501.00,282.67L499.83,284.67L496.17,288.33L494.83,290.67L493.33,292.50L493.00,293.50L492.33,294.17L491.83,295.67L491.00,296.50L491.00,297.33L490.17,298.17L490.00,299.33L489.17,300.17L489.00,301.33L488.00,302.67L487.83,303.83L487.17,304.50L487.00,306.50L486.33,307.17L486.00,307.83L486.00,308.67L485.17,310.17L485.00,312.50L484.00,314.17L484.00,316.50L483.17,318.00L483.00,322.50L482.33,323.67L482.00,325.83L482.00,346.33L482.17,347.83L483.00,349.33L483.00,353.33L484.00,355.33L484.00,358.00L485.00,359.33L485.00,361.67L486.00,363.33L486.00,364.83L487.00,366.33L487.17,368.00L487.83,368.83L488.17,370.33L489.00,371.33L489.00,372.17L489.83,373.17L490.00,374.17L490.83,375.17L491.00,376.17L492.00,377.33L492.17,378.33L492.83,379.00L493.33,380.33L494.83,382.17L496.00,384.33L497.83,386.17L498.33,387.50L499.00,388.33L507.67,397.00L509.33,398.33L510.67,399.00L512.17,400.50L513.67,401.00L514.33,401.83L515.50,402.67L516.67,403.00L517.50,403.83L518.33,403.83L519.17,404.67L520.33,404.83L521.17,405.67L522.33,405.83L523.17,406.67L524.50,406.83L525.50,407.67L527.50,407.83L528.83,408.83L530.50,408.83L532.00,409.83L534.50,409.83L535.50,410.67L539.50,410.83L541.00,411.50L542.50,411.50L543.83,411.83L544.17,411.67L583.67,411.67L583.83,411.83L586.17,411.50L587.33,410.83L591.33,410.83L592.17,410.67L593.33,409.83L596.00,409.83L597.33,408.83L599.50,408.83L600.83,408.00L602.67,407.50L603.33,406.83L604.67,406.83L605.83,406.00L606.67,405.83L610.67,403.67L611.17,403.00L612.50,402.67L613.33,401.83L615.33,400.83L617.17,399.00L618.33,398.67L619.17,398.00L630.00,387.17L631.00,385.17L632.83,383.33L633.83,381.33L634.67,380.50L635.00,379.17L636.00,378.17L638.17,373.67L638.67,373.17L638.83,371.50L639.67,370.67L639.83,369.33L640.67,368.33L641.00,366.83L641.67,366.00L641.83,364.17L642.83,362.50L642.83,360.33L643.83,358.83L643.83,356.33L644.83,354.83L644.83,351.33L645.50,350.33L645.83,348.33L645.83,342.33L646.50,341.17L646.50,330.67L645.83,329.50L645.83,323.67L645.50,321.83L644.83,320.50L644.83,317.50L643.83,315.50L643.83,313.33L642.83,311.50L642.83,310.00L641.83,308.50L641.67,306.50L640.83,305.50L640.83,304.50L639.83,303.33L639.83,302.00L638.83,300.50L638.67,299.50L637.83,298.50L637.67,297.50L637.00,296.83L635.67,294.17L635.00,293.67L634.50,292.17L633.00,290.67L632.67,289.50L631.67,288.17L630.00,286.67L629.50,285.50ZM552.17,240.00L551.67,240.17L551.33,240.67L551.33,317.17L551.67,317.67L552.17,317.83L576.33,317.83L576.83,317.33L576.83,240.50L576.33,240.00Z"/></g>\r
<g class="lg lg-S" fill="#ffffff" fill-rule="evenodd"><path d="M799.83,341.50L795.50,335.00L793.67,333.50L792.50,333.50L791.50,333.83L735.17,334.33L733.33,334.83L676.50,335.33L675.33,335.83L668.50,335.83L668.33,336.67L672.33,340.83L676.00,343.67L678.50,345.00L679.00,345.50L680.33,346.00L681.50,346.83L682.33,347.00L683.50,347.67L684.50,347.83L685.83,348.67L687.50,348.83L689.33,349.67L691.67,349.83L693.50,350.50L696.33,350.83L762.17,350.83L764.83,351.17L766.33,351.83L767.17,351.83L770.00,353.17L771.17,354.00L772.83,355.83L773.83,357.50L775.00,361.83L775.00,367.67L774.00,370.33L773.83,371.50L773.17,372.33L772.67,373.50L770.17,376.00L767.00,377.83L764.67,378.17L762.33,378.83L660.67,378.83L660.17,379.17L660.00,379.83L660.17,380.50L660.17,411.17L660.67,411.67L764.67,411.67L764.83,411.83L770.33,410.83L773.00,410.67L775.00,409.83L776.67,409.67L777.83,409.00L778.83,408.83L780.83,407.83L781.33,407.83L784.00,406.50L784.50,406.00L785.50,405.67L788.50,403.67L791.50,401.17L795.83,396.50L798.67,392.17L799.00,391.17L799.50,390.67L800.00,389.17L800.67,388.33L800.83,387.33L801.67,386.00L802.00,384.00L802.83,382.50L802.83,381.33L803.67,379.17L803.83,376.50L804.67,372.83L804.67,369.50L804.83,369.33L804.67,359.67L804.33,357.17L804.00,356.33L803.67,352.67L803.00,351.17L802.67,348.67L802.00,347.50L801.83,346.17L800.83,344.33L800.83,343.83L800.00,342.33ZM660.17,292.17L660.00,294.00L659.00,297.17L658.83,300.67L658.33,302.50L658.33,311.33L658.83,312.67L659.00,316.17L660.00,319.67L660.00,320.83L660.83,322.67L661.17,324.33L661.83,325.33L662.00,326.50L663.33,329.17L664.33,329.83L665.33,330.00L679.33,330.00L680.50,330.50L737.33,331.00L738.50,331.50L781.33,331.83L781.50,332.00L790.33,332.00L791.17,332.17L791.67,331.83L791.50,331.00L789.33,329.67L787.50,328.17L786.50,327.83L786.00,327.33L783.50,326.00L783.00,326.00L781.33,325.17L779.83,324.83L778.67,324.17L776.67,323.83L775.17,323.17L773.00,323.00L769.83,322.17L763.67,322.00L763.50,321.83L700.33,321.83L696.50,320.83L695.67,320.17L694.67,319.83L692.17,317.17L690.83,314.50L690.00,308.50L690.50,307.17L690.83,303.83L691.83,301.50L692.67,300.33L695.17,298.00L697.67,296.83L699.00,296.83L699.83,296.50L797.33,296.50L797.83,296.33L798.50,295.33L798.50,264.50L798.33,264.00L797.33,263.33L697.50,263.33L695.67,263.83L692.17,264.00L689.00,265.00L687.17,265.17L686.00,265.83L684.33,266.17L681.00,267.83L679.67,268.17L677.50,269.67L676.50,270.00L672.17,273.17L668.00,277.33L665.17,281.17L662.00,287.17L662.00,287.67L661.17,289.17L660.83,291.00Z"/></g>\r
<g class="lg lg-tag" fill="#ff1f2d" fill-rule="evenodd"><path d="M580.67,446.17L580.00,447.00L580.00,451.33L580.17,451.67L581.33,452.67L581.83,452.83L584.17,452.67L584.83,453.17L585.00,453.67L584.17,455.33L584.00,458.50L583.17,459.83L583.00,462.50L582.33,463.67L582.00,465.00L582.00,467.50L581.00,469.50L581.00,472.50L580.00,474.00L580.00,476.50L579.33,477.67L579.33,478.17L580.17,479.17L581.00,479.50L585.17,479.50L586.83,478.50L587.83,476.83L587.83,474.33L588.67,472.50L588.83,469.33L589.50,468.33L589.83,467.00L589.83,464.33L590.50,463.33L590.83,462.00L590.83,459.33L591.50,458.33L591.83,457.00L591.83,454.33L592.83,453.00L593.67,452.67L599.33,452.67L600.50,452.83L602.67,454.00L603.83,455.17L605.00,457.33L605.00,458.83L605.33,460.00L605.33,471.33L605.50,472.00L605.00,472.83L604.17,473.17L596.67,473.17L596.50,473.00L594.67,473.17L594.00,474.00L594.00,478.33L594.17,478.67L595.67,479.50L612.00,479.50L612.67,479.17L613.50,478.33L613.83,477.00L613.67,476.67L613.50,457.67L612.83,456.50L612.83,454.50L612.00,453.67L611.67,452.17L611.00,451.67L610.17,450.17L609.33,449.33L608.17,448.83L607.67,448.17L606.17,447.17L604.33,447.00L602.83,446.17L601.33,446.00L581.00,446.00ZM540.33,446.17L539.33,447.67L539.33,478.00L539.67,478.67L540.17,479.17L541.00,479.50L545.83,479.50L546.67,479.17L547.67,478.00L547.83,477.00L547.67,476.50L547.67,453.67L548.00,452.83L549.00,452.33L549.17,452.50L556.00,452.50L556.83,452.83L558.50,452.83L559.50,453.67L560.67,454.00L561.83,455.17L562.17,456.50L563.00,457.33L563.00,461.17L563.17,461.33L563.17,476.67L563.00,477.83L563.33,478.67L564.67,479.50L569.17,479.50L570.50,478.83L571.50,477.17L571.50,460.00L570.83,458.50L570.83,455.17L569.83,453.50L569.67,452.50L568.67,451.17L565.33,448.17L564.33,448.00L562.83,447.00L561.33,447.00L559.17,446.17L557.67,446.00L540.67,446.00ZM491.17,446.50L491.00,447.00L491.00,469.83L491.17,470.33L491.83,471.00L492.00,472.33L492.83,473.17L493.33,474.50L495.50,476.67L496.67,477.00L497.17,477.67L498.67,478.67L500.50,478.83L502.50,479.83L515.50,479.83L516.33,479.67L517.33,478.83L519.17,478.83L520.50,477.83L521.67,477.67L522.17,477.00L523.33,476.67L526.83,473.33L528.17,470.67L528.67,470.17L528.83,468.33L529.67,467.00L529.83,466.00L529.83,447.50L528.67,446.17L528.33,446.00L523.50,446.00L522.33,447.17L522.00,448.00L522.17,448.83L522.00,450.33L522.17,451.33L522.00,466.33L521.17,467.33L520.83,468.67L517.67,471.83L516.50,472.17L515.50,473.00L513.83,473.00L512.83,473.33L506.50,473.33L505.50,473.00L504.33,473.00L503.33,472.17L502.17,471.83L500.00,469.67L499.83,468.33L500.50,467.83L503.67,467.83L505.33,466.83L506.67,466.67L507.50,465.83L508.33,465.83L512.50,461.67L512.83,461.00L512.83,460.33L513.83,458.83L513.83,455.33L514.50,454.17L514.50,448.67L513.83,447.50L513.67,446.50L513.00,446.00L508.00,446.00L507.17,446.50L507.00,447.00L507.00,455.50L506.17,456.83L506.00,458.50L505.33,459.17L504.67,460.83L503.17,461.33L502.50,462.00L501.00,462.17L499.50,463.00L499.00,462.83L498.50,462.17L498.50,448.00L497.67,446.33L497.00,446.00L492.00,446.00ZM455.17,446.17L454.17,447.33L454.00,447.83L454.17,451.33L454.83,452.00L456.00,452.50L464.83,452.50L465.67,452.83L467.50,452.83L468.50,453.67L469.67,454.00L470.17,454.67L470.17,455.00L471.00,456.17L471.17,457.00L472.00,458.17L472.00,472.50L471.17,473.17L454.50,473.17L453.67,474.17L453.33,475.00L453.33,477.17L454.17,479.00L454.83,479.50L482.17,479.50L483.50,478.83L483.83,478.33L483.83,474.00L483.17,473.17L481.67,473.17L480.83,472.83L480.33,472.00L480.50,471.33L480.50,458.67L479.83,457.50L479.67,454.50L479.00,453.83L478.83,452.67L477.83,451.33L475.67,449.17L474.33,448.17L473.33,448.00L471.83,447.00L469.33,447.00L468.00,446.17L467.00,446.00L455.50,446.00ZM438.50,446.00L437.33,447.17L437.00,448.17L437.17,448.50L437.17,463.33L437.00,463.83L437.33,464.67L438.50,465.83L444.33,465.83L445.83,464.17L445.67,463.17L445.67,448.83L445.83,447.67L444.33,446.00ZM397.50,446.17L397.00,447.00L397.00,478.33L397.17,478.67L398.67,479.50L426.17,479.50L427.50,478.83L427.83,478.33L427.83,456.50L426.83,454.50L426.83,453.50L426.00,452.67L425.67,451.33L423.33,449.00L420.67,447.67L420.17,447.17L417.33,447.00L416.00,446.17L415.00,446.00L398.00,446.00ZM404.33,452.67L404.67,452.50L412.67,452.50L413.67,452.83L415.50,452.83L416.17,453.50L417.83,454.17L419.00,456.33L420.00,457.50L420.00,472.50L419.17,473.17L405.00,473.17L404.00,472.67L403.83,472.33L403.83,453.33ZM363.50,446.00L362.00,447.67L362.17,448.83L362.17,478.33L362.33,478.67L363.67,479.50L369.00,479.50L369.67,479.17L370.67,478.00L370.67,447.50L369.33,446.00ZM320.33,446.17L319.33,447.67L319.33,468.00L320.00,469.33L320.00,471.00L321.00,472.33L321.17,473.50L325.17,477.67L326.67,478.67L328.50,478.83L330.50,479.83L341.50,479.83L342.33,479.67L343.33,478.83L345.00,478.83L346.33,477.83L347.50,477.67L348.50,476.83L351.67,473.17L351.83,471.33L352.83,469.83L352.83,456.50L352.67,455.67L351.83,454.50L351.83,453.50L351.00,452.67L350.83,451.50L349.83,450.33L347.33,448.17L346.33,448.00L345.33,447.17L343.33,447.00L341.67,446.17L339.67,446.17L339.50,446.00L320.67,446.00ZM327.50,452.50L327.83,452.33L328.33,452.50L337.83,452.50L338.83,452.83L340.50,452.83L341.50,453.67L342.67,454.00L343.83,455.17L344.17,456.33L345.00,457.33L345.00,460.17L345.17,460.33L345.00,468.50L343.83,470.67L341.67,472.83L338.17,473.33L333.83,473.33L333.00,473.00L331.50,473.00L330.33,472.00L329.83,471.83L328.00,469.83L327.67,468.67L326.83,467.50L326.83,453.33ZM268.17,446.00L267.00,447.17L267.00,478.33L267.33,478.83L268.67,479.50L273.17,479.50L274.50,478.83L275.50,477.17L275.50,448.00L274.67,446.33L274.00,446.00ZM196.83,446.17L196.00,447.17L196.00,451.33L196.33,451.83L197.67,452.50L208.00,452.50L209.00,452.83L210.50,452.83L212.67,454.00L213.83,455.17L215.00,457.33L215.00,459.17L215.33,460.33L215.33,478.00L216.17,479.17L217.00,479.50L221.83,479.50L222.67,479.17L223.17,478.67L223.50,477.83L223.50,458.00L222.83,456.50L222.83,454.50L222.00,453.67L221.67,452.17L217.33,448.00L216.33,448.00L215.00,447.00L213.33,447.00L211.67,446.17L209.50,446.17L209.33,446.00L197.17,446.00ZM284.50,438.00L284.00,438.50L284.00,451.67L284.67,452.50L285.83,452.83L286.33,452.67L298.50,452.83L299.50,453.67L300.67,454.00L301.83,455.17L302.17,457.17L303.00,458.33L303.00,463.50L302.33,464.50L302.00,466.50L301.33,467.17L300.83,468.67L299.67,469.83L298.17,470.33L297.50,471.00L296.50,471.17L295.50,472.00L294.67,472.00L293.33,473.00L292.17,473.17L291.33,474.67L291.33,478.17L292.00,479.50L292.50,479.83L294.83,479.83L296.33,478.83L297.83,478.83L299.33,477.83L300.17,477.83L301.17,477.00L302.67,476.50L304.17,475.00L305.50,474.50L307.00,473.00L308.00,471.17L308.67,470.67L309.67,469.17L309.83,467.33L310.83,466.00L310.83,455.50L310.67,454.67L310.00,453.83L309.83,452.67L308.83,451.50L308.50,450.33L306.50,448.50L304.67,447.67L304.17,447.17L302.33,447.00L301.00,446.33L298.83,446.00L292.33,446.00L291.67,445.67L291.33,445.00L291.50,439.83L290.83,438.50L290.33,438.00ZM231.67,438.00L231.00,438.67L231.00,451.33L231.17,451.67L232.33,452.67L232.83,452.83L233.67,452.67L245.50,452.83L246.50,453.67L247.67,454.00L248.83,455.17L249.17,456.50L250.00,457.33L250.00,464.50L249.17,465.50L249.00,466.50L248.33,467.33L247.83,468.67L246.67,469.83L245.50,470.17L244.83,470.83L242.50,472.00L241.83,472.00L241.17,472.33L240.50,473.00L239.50,473.00L239.00,473.50L239.00,474.50L238.33,475.67L238.33,478.17L239.00,479.50L239.50,479.83L241.83,479.83L243.33,478.83L244.83,478.83L246.33,477.83L247.17,477.83L248.17,477.00L249.17,476.83L250.33,475.83L251.50,475.33L254.67,472.33L255.00,471.17L255.83,470.50L256.67,469.33L257.00,467.83L257.83,466.50L257.83,463.33L258.50,462.17L258.50,459.67L257.83,458.50L257.83,455.00L256.83,453.50L256.83,452.50L256.00,451.67L255.67,450.50L253.33,448.33L252.00,447.83L250.83,447.00L249.33,447.00L247.50,446.17L239.33,446.00L238.33,445.00L238.50,444.50L238.50,439.67L237.83,438.33L237.33,438.00Z"/></g>\r
</svg>`});function YS(s){s.innerHTML=`
    <div class="ix-grid"></div>
    <div class="ix-glow"></div>
    <div class="ix-corners"><i></i><i></i><i></i><i></i></div>
    <div class="ix-hud"><span class="ix-code">SYS.BOOT</span><b class="ix-pct">000</b></div>
    <div class="ix-logo">${B_}<div class="ix-flare"></div></div>
    <div class="ix-line"></div>`;let t=s.querySelector("svg");t.removeAttribute("class"),t.setAttribute("class","ix-svg"),t.setAttribute("aria-hidden","true");let e=document.createElementNS(Ul,"defs");e.innerHTML=`
    <clipPath id="ix-band"><rect x="0" y="${Ep[0]}" width="808" height="${Ep[1]-Ep[0]}"/></clipPath>
    <filter id="ix-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur id="ix-blur-d" stdDeviation="0 0"/></filter>
    <filter id="ix-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="ix-sheen" gradientUnits="userSpaceOnUse" x1="-400" y1="0" x2="-100" y2="120">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>`,t.prepend(e);let n=[".lg-U",".lg-P",".lg-D",".lg-power",".lg-S"],i=7,r=()=>(i=i*16807%2147483647)/2147483647,o=n.map((a,l)=>{let c=t.querySelector(a),h=c.getBBox(),f=document.createElementNS(Ul,"g");f.setAttribute("clip-path","url(#ix-band)");let d=document.createElementNS(Ul,"g");d.setAttribute("filter","url(#ix-blur)");let u=7+l*2;for(let m=1;m<=u;m++){let g=document.createElementNS(Ul,"text");g.textContent=k_[r()*k_.length|0],g.setAttribute("x",h.x+h.width/2),g.setAttribute("y",h.y+h.height/2-14+m*z_),g.setAttribute("class","ix-glyph"+(m%5===2?" red":"")),d.appendChild(g)}return c.parentNode.insertBefore(f,c),d.appendChild(c),f.appendChild(d),{reel:d,n:u}});return{svg:t,reels:o}}function G_(s,t,e={}){let{svg:n,reels:i}=YS(s),r=m=>s.querySelector(m),o=[...n.querySelectorAll(".lg-phone-top path, .lg-phone-bot path")],a=n.querySelector(".lg-tag"),l=n.querySelector(".lg-power"),c=n.querySelector("#ix-blur-d"),h=n.querySelector("#ix-sheen"),f=document.createElementNS(Ul,"g");f.setAttribute("fill","url(#ix-sheen)"),f.setAttribute("style","mix-blend-mode:screen"),n.querySelectorAll(".lg path").forEach(m=>f.appendChild(m.cloneNode())),n.appendChild(f),o.forEach(m=>{m.setAttribute("pathLength","1"),m.style.strokeDasharray="1",m.style.strokeDashoffset="1"}),Xe.set(n.querySelectorAll(".lg-phone-top, .lg-phone-bot"),{attr:{stroke:"#fff","stroke-width":2.2},fillOpacity:0}),Xe.set(a,{clipPath:"inset(0 0 0 100%)",filter:"blur(6px)",opacity:0}),i.forEach(m=>Xe.set(m.reel,{y:-m.n*z_}));let d={v:0},u=Xe.timeline({onComplete:t,paused:!!e.paused});return u.addLabel("start").fromTo(r(".ix-grid"),{opacity:0,scale:1.15},{opacity:1,scale:1,duration:2.4,ease:"power2.out"},0).fromTo(r(".ix-glow"),{opacity:0},{opacity:1,duration:1.6,ease:"sine.out"},.2).fromTo(r(".ix-line"),{scaleX:0,opacity:1},{scaleX:1,duration:.9,ease:"expo.inOut"},.05).to(r(".ix-line"),{opacity:0,duration:.6},1).fromTo(qS(s,".ix-corners i"),{opacity:0,scale:1.4},{opacity:1,scale:1,duration:.9,ease:"expo.out",stagger:.06},.15).fromTo(r(".ix-hud"),{opacity:0},{opacity:1,duration:.5},.3).to(d,{v:100,duration:3.6,ease:"power1.inOut",onUpdate:()=>{r(".ix-pct").textContent=String(Math.round(d.v)).padStart(3,"0")}},.3),i.forEach((m,g)=>u.to(m.reel,{y:0,duration:1.7+g*.14,ease:"power3.out"},.3+g*.08)),u.fromTo(c,{attr:{stdDeviation:"0 9"}},{attr:{stdDeviation:"0 0"},duration:2,ease:"power3.out"},.3),u.to(l,{attr:{filter:"url(#ix-glow)"},duration:.01},2.2).fromTo(l,{opacity:.55},{opacity:1,duration:.25,ease:"power2.out"},2.2).fromTo(r(".ix-glow"),{"--ig":.35},{"--ig":1,duration:.5,yoyo:!0,repeat:1,ease:"sine.inOut"},2.2),u.to(o,{strokeDashoffset:0,duration:1.2,ease:"power2.inOut"},2.15).to(n.querySelectorAll(".lg-phone-top, .lg-phone-bot"),{fillOpacity:1,duration:.6,ease:"power1.out"},3.05).to(n.querySelectorAll(".lg-phone-top, .lg-phone-bot"),{attr:{"stroke-width":0},duration:.4},3.25),u.to(a,{opacity:1,duration:.2},2.9).to(a,{clipPath:"inset(0 0 0 0%)",filter:"blur(0px)",duration:.9,ease:"power3.out"},2.9),u.to(h,{attr:{x1:900,x2:1200},duration:1.1,ease:"power2.inOut"},3.5).fromTo(r(".ix-flare"),{xPercent:-60,opacity:0},{xPercent:60,opacity:1,duration:1.1,ease:"power2.inOut"},3.5).to(r(".ix-flare"),{opacity:0,duration:.3},4.35).to(r(".ix-hud"),{opacity:0,duration:.4},4.3).to(l,{attr:{filter:""},duration:.01},4.5),e.hold?u.to({},{duration:e.hold},4.6):u.to(r(".ix-logo"),{scale:.94,duration:1,ease:"power2.in"},4.6).to(s,{opacity:0,duration:.7,ease:"power2.in"},4.95),u}function qS(s,t){return[...s.querySelectorAll(t)]}var Ul,k_,z_,Ep,H_=ni(()=>{oc();F_();Ul="http://www.w3.org/2000/svg",k_="0123456789ABCDEF<>/#$%&{}[]=+*",z_=175,Ep=[248,424]});function JS(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $S(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function KS(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(X_),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function jS(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=_e.DOLLY;break;case fr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=_e.ROTATE}break;case fr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Ap)}function QS(s){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function tb(s){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(s.preventDefault(),this.dispatchEvent(Ap),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(X_))}function eb(s){this.enabled!==!1&&this._handleKeyDown(s)}function nb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case pr.ROTATE:if(this.enableRotate===!1){this.state=_e.NONE;break}this._handleTouchStartRotate(s),this.state=_e.TOUCH_ROTATE;break;case pr.PAN:if(this.enablePan===!1){this.state=_e.NONE;break}this._handleTouchStartPan(s),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=_e.TOUCH_DOLLY_PAN;break;case pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Ap)}function ib(s){switch(this._trackPointer(s),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=_e.NONE}}function sb(s){this.enabled!==!1&&s.preventDefault()}function rb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ob(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var V_,Ap,X_,Ru,W_,ZS,mn,ui,_e,wp,Cu,Y_=ni(()=>{oa();V_={type:"change"},Ap={type:"start"},X_={type:"end"},Ru=new Ds,W_=new Si,ZS=Math.cos(70*np.DEG2RAD),mn=new z,ui=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wp=1e-6,Cu=class extends vl{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fr.ROTATE,MIDDLE:fr.DOLLY,RIGHT:fr.PAN},this.touches={ONE:pr.ROTATE,TWO:pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new bi,this._lastTargetPosition=new z,this._quat=new bi().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ko,this._sphericalDelta=new Ko,this._scale=1,this._panOffset=new z,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new z,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$S.bind(this),this._onPointerDown=JS.bind(this),this._onPointerUp=KS.bind(this),this._onContextMenu=sb.bind(this),this._onMouseWheel=tb.bind(this),this._onKeyDown=eb.bind(this),this._onTouchStart=nb.bind(this),this._onTouchMove=ib.bind(this),this._onMouseDown=jS.bind(this),this._onMouseMove=QS.bind(this),this._interceptControlDown=rb.bind(this),this._interceptControlUp=ob.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(V_),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;mn.copy(e).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=ui:n>Math.PI&&(n-=ui),i<-Math.PI?i+=ui:i>Math.PI&&(i-=ui),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=mn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ru.origin.copy(this.object.position),Ru.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ru.direction))<ZS?this.object.lookAt(this.target):(W_.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ru.intersectPlane(W_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wp||this._lastTargetPosition.distanceToSquared(this.target)>wp?(this.dispatchEvent(V_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ui/60*this.autoRotateSpeed*t:ui/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){mn.setFromMatrixColumn(e,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,e){this.screenSpacePanning===!0?mn.setFromMatrixColumn(e,1):(mn.setFromMatrixColumn(e,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;mn.copy(i).sub(this.target);let r=mn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function ab(){if(Fl)return Fl;let s=document.createElement("canvas");s.width=s.height=512;let t=s.getContext("2d");t.fillStyle="#0f1a14",t.fillRect(0,0,512,512),t.strokeStyle="rgba(242,196,107,.55)",t.lineWidth=2;for(let e=0;e<70;e++){t.beginPath();let n=Math.random()*512,i=Math.random()*512;t.moveTo(n,i);for(let r=0;r<3;r++)Math.random()<.5?n+=(Math.random()-.5)*200:i+=(Math.random()-.5)*200,t.lineTo(n,i);t.stroke()}t.fillStyle="#1b1c22";for(let e=0;e<26;e++)t.fillRect(Math.random()*480,Math.random()*480,14+Math.random()*40,10+Math.random()*30);t.fillStyle="rgba(242,196,107,.8)";for(let e=0;e<300;e++)t.fillRect(Math.random()*512,Math.random()*512,3,3);return Fl=new lr(s),Fl.colorSpace=hn,Fl}function q_(){let s=document.createElement("canvas");s.width=360,s.height=760;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,760);e.addColorStop(0,"#1a0306"),e.addColorStop(1,"#050507"),t.fillStyle=e,t.fillRect(0,0,360,760),t.strokeStyle="#ff1f2d",t.lineWidth=16,t.lineCap="round",t.shadowColor="#ff1f2d",t.shadowBlur=30,t.beginPath(),t.arc(180,360,70,-Math.PI*.32,Math.PI*1.32),t.stroke(),t.beginPath(),t.moveTo(180,270),t.lineTo(180,350),t.stroke(),t.shadowBlur=0,t.fillStyle="#fff",t.font="700 40px Heebo, sans-serif",t.textAlign="center",t.fillText("UPDOS",180,520);let n=new lr(s);return n.colorSpace=hn,n}function Pu(s,t=Yt.black(),e=9){let n=new ge,i=new $t(new Os(s,s*.07,10,48),Yt.dark());n.add(i);let r=Iu(s*.28,s*.25,Yt.dark());r.rotation.x=Math.PI/2,n.add(r);let o=new ge;for(let a=0;a<e;a++){let l=Ze(s*.75,s*.05,s*.3,t);l.position.x=s*.48;let c=new ge;l.rotation.x=.5,c.add(l),c.rotation.z=a/e*Math.PI*2,o.add(c)}return n.add(o),n.userData.rotor=o,n}function J_(s){let t=s.querySelector("canvas"),e=s.querySelector(".lab-pins"),n=s.querySelector(".lab-info"),i=s.querySelector(".lab-parts"),r=s.querySelector(".lab-explode"),o=new sa({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(devicePixelRatio,1.75)),o.toneMapping=jr,o.toneMappingExposure=1.05,o.outputColorSpace=hn;let a=new Is,l=new _r(o);a.environment=l.fromScene(new la,.04).texture;let c=new vn(35,1,.1,100),h=new Jr(16777215,1.4);h.position.set(4,6,5),a.add(h);let f=new Zi(Bl,30,12);f.position.set(-3,1,-3),a.add(f);let d=new Zi(Du,14,10);d.position.set(3,-2,3),a.add(d);let u=new yl(14,28,3807773,1710624);u.position.y=-2.1,u.material.transparent=!0,u.material.opacity=.6,a.add(u);let m=new Cu(c,t);m.enableDamping=!0,m.dampingFactor=.08,m.enablePan=!1,m.minDistance=3,m.maxDistance=13,m.autoRotate=!0,m.autoRotateSpeed=.8,m.addEventListener("start",()=>{m.autoRotate=!1});let g=null,p=[],_=null,y=0,T=-1;function v(F){g&&(a.remove(g),g.traverse($=>{$.geometry?.dispose()})),g=new ge,p=[],T=-1;let O=Z_[F];O.build(($,rt,Rt,q,lt,xt,bt)=>{g.add(rt),$&&(rt.userData.home=rt.position.clone(),rt.userData.ex=new z(...Rt),p.push({k:$,obj:rt,title:q,what:lt,issues:xt,fix:bt}),rt.traverse(ot=>{ot.isMesh&&(ot.material=ot.material.clone(),ot.userData.part=p.length-1,ot.userData.e0=ot.material.emissive?ot.material.emissive.clone():null,ot.userData.ei0=ot.material.emissiveIntensity??0)}))}),a.add(g),_=F;let K=new Ui().setFromObject(g),k=K.getCenter(new z),R=K.getSize(new z);g.position.sub(k),c.position.set(...O.cam).normalize().multiplyScalar(R.length()*1.55+1.2),m.target.set(0,0,0),m.autoRotate=!0,e.innerHTML=p.map(($,rt)=>`<button type="button" class="pin" data-i="${rt}" aria-label="${$.title}"><span>${rt+1}</span></button>`).join(""),i.innerHTML=p.map(($,rt)=>`<li><button type="button" data-i="${rt}"><b>${rt+1}</b>${$.title}</button></li>`).join(""),n.innerHTML=`<p class="lab-hint">\u05E1\u05D5\u05D1\u05D1\u05D5 \u05D0\u05EA \u05D4${O.label} \u05E2\u05DD \u05D4\u05D0\u05E6\u05D1\u05E2 \u05D0\u05D5 \u05D4\u05E2\u05DB\u05D1\u05E8, \u05D2\u05E8\u05E8\u05D5 \u05D0\u05EA \u05D4\u05DE\u05D7\u05D5\u05D5\u05DF \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E8\u05E7 \u05D0\u05D5\u05EA\u05D5, \u05D5\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05DE\u05E1\u05E4\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D1\u05D9\u05DF \u05DE\u05D4 \u05DB\u05DC \u05D7\u05DC\u05E7 \u05E2\u05D5\u05E9\u05D4.</p>`,Xe.fromTo(g.scale,{x:.6,y:.6,z:.6},{x:1,y:1,z:1,duration:.9,ease:"expo.out"}),b(+r.value/100,!0)}function b(F,O){Xe.to({v:y},{v:F,duration:O?0:.6,ease:"power2.out",onUpdate(){y=this.targets()[0].v}})}function E(F){T=F;let O=p[F];p.forEach((k,R)=>k.obj.traverse($=>{if(!$.isMesh||!$.material.emissive)return;let rt=R===F;$.material.emissive.set(rt?Du:$.userData.e0||new Gt(0)),$.material.emissiveIntensity=rt?.35:$.userData.ei0})),[...e.children].forEach((k,R)=>k.classList.toggle("on",R===F)),[...i.querySelectorAll("button")].forEach((k,R)=>k.classList.toggle("on",R===F)),n.innerHTML=`<h3><span>${F+1}</span>${O.title}</h3><p>${O.what}</p><dl><dt>\u05EA\u05E7\u05DC\u05D5\u05EA \u05E0\u05E4\u05D5\u05E6\u05D5\u05EA</dt><dd>${O.issues}</dd><dt>\u05DE\u05D4 \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E2\u05D5\u05E9\u05D9\u05DD</dt><dd>${O.fix}</dd></dl>
      <a class="btn btn-wa sm" target="_blank" rel="noopener" href="https://wa.me/972504228878?text=${encodeURIComponent(`\u05D4\u05D9\u05D9 \u05D0\u05E4\u05D3\u05D5\u05E1, \u05D9\u05E9 \u05DC\u05D9 \u05D1\u05E2\u05D9\u05D4 \u05D1${Z_[_].label}: ${O.title}`)}">\u05E9\u05D0\u05DC\u05D5 \u05D0\u05D5\u05EA\u05E0\u05D5 \u05E2\u05DC \u05D6\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</a>`,y<.5&&(r.value=70,b(.7)),m.autoRotate=!1;let K=new z;O.obj.getWorldPosition(K),Xe.to(m.target,{x:K.x*.35,y:K.y*.35,z:K.z*.35,duration:.9,ease:"power3.inOut"})}e.addEventListener("click",F=>{let O=F.target.closest("[data-i]");O&&E(+O.dataset.i)}),i.addEventListener("click",F=>{let O=F.target.closest("[data-i]");O&&E(+O.dataset.i)}),r.addEventListener("input",()=>b(+r.value/100));let x=s.closest("section")||s;x.querySelectorAll("[data-device]").forEach(F=>F.addEventListener("click",()=>{x.querySelectorAll("[data-device]").forEach(O=>O.classList.toggle("on",O===F)),v(F.dataset.device)}));let M=new xl,C=new kt,w=null;t.addEventListener("pointerdown",F=>{w=[F.clientX,F.clientY]}),t.addEventListener("pointerup",F=>{if(!w||Math.hypot(F.clientX-w[0],F.clientY-w[1])>6)return;let O=t.getBoundingClientRect();C.set((F.clientX-O.left)/O.width*2-1,-((F.clientY-O.top)/O.height)*2+1),M.setFromCamera(C,c);let K=M.intersectObject(g,!0).find(k=>k.object.userData.part!==void 0);K&&E(K.object.userData.part)});function N(){let F=t.clientWidth,O=t.clientHeight;!F||!O||(o.setSize(F,O,!1),c.aspect=F/O,c.updateProjectionMatrix())}addEventListener("resize",N);let D=!1,H=0,P=new z;function G(F){if(!D)return;requestAnimationFrame(G);let O=Math.min(.05,(F-H)/1e3||.016);H=F,m.update(),p.forEach(k=>{k.obj.position.copy(k.obj.userData.home).addScaledVector(k.obj.userData.ex,y)}),g?.traverse(k=>{k.userData.rotor&&(k.userData.rotor.rotation.z+=O*6)}),o.render(a,c);let K=t.getBoundingClientRect();p.forEach((k,R)=>{let $=e.children[R];$&&(k.obj.getWorldPosition(P),P.project(c),$.style.transform=`translate(${(P.x*.5+.5)*K.width}px, ${(-P.y*.5+.5)*K.height}px)`,$.style.opacity=P.z<1?1:0)})}new IntersectionObserver(F=>F.forEach(O=>{D=O.isIntersecting,D&&(N(),H=performance.now(),requestAnimationFrame(G))}),{rootMargin:"100px"}).observe(t),N(),v("phone")}var Bl,Du,Yt,Fl,An,Ze,Iu,Z_,$_=ni(()=>{oa();oc();Sp();bp();Y_();Bl=16719661,Du=15909995,Yt={alu:()=>new dn({color:9080214,metalness:1,roughness:.28}),dark:()=>new dn({color:1513501,metalness:.6,roughness:.35,clearcoat:.6}),black:()=>new Mn({color:723726,metalness:.3,roughness:.6}),white:()=>new dn({color:15527666,metalness:0,roughness:.35,clearcoat:.8}),glass:()=>new dn({color:789778,metalness:0,roughness:.05,clearcoat:1,transmission:0,reflectivity:.6}),tint:()=>new dn({color:10465480,metalness:0,roughness:.05,transmission:.9,thickness:.05,transparent:!0,opacity:.25}),copper:()=>new Mn({color:13138501,metalness:1,roughness:.3}),gold:()=>new Mn({color:Du,metalness:1,roughness:.25}),red:()=>new Mn({color:Bl,emissive:Bl,emissiveIntensity:.8}),pcb:()=>new Mn({map:ab(),metalness:.3,roughness:.55}),emis:(s,t=1.4)=>new Mn({color:s,emissive:s,emissiveIntensity:t})},Fl=null;An=(s,t,e,n=.04,i)=>new $t(new ki(s,t,e,4,Math.min(n,s/2,t/2,e/2)),i),Ze=(s,t,e,n)=>new $t(new ti(s,t,e),n),Iu=(s,t,e,n=32)=>new $t(new cr(s,s,t,n),e);Z_={phone:{label:"\u05D8\u05DC\u05E4\u05D5\u05DF",cam:[2.2,1.2,4.6],build(s){let t=An(1.5,3.05,.2,.2,Yt.alu()),e=An(1.44,2.98,.04,.18,new dn({map:q_(),emissive:16777215,emissiveMap:q_(),emissiveIntensity:.9,roughness:.08,clearcoat:1}));e.position.z=.13;let n=new ge,i=Ze(1.25,1.3,.03,Yt.pcb());n.add(i),n.position.set(0,.75,.02);let r=Ze(.32,.32,.04,Yt.dark());r.position.set(-.2,.1,.03),n.add(r);let o=An(1.15,1.45,.06,.03,new dn({color:1776932,metalness:.5,roughness:.3,clearcoat:1}));o.position.set(0,-.6,.02);let a=Ze(.6,.18,.005,Yt.red());a.position.z=.033,o.add(a);let l=new ge,c=An(.55,.55,.08,.1,Yt.glass());l.add(c),[[-.12,.12],[.12,.12],[-.12,-.12]].forEach(([d,u])=>{let m=Iu(.1,.05,Yt.black());m.rotation.x=Math.PI/2,m.position.set(d,u,.05),l.add(m);let g=new $t(new Os(.1,.012,8,32),Yt.alu());g.position.set(d,u,.075),l.add(g)}),l.position.set(-.38,1.12,-.16);let h=An(.28,.1,.08,.04,Yt.gold());h.position.set(0,-1.52,0);let f=An(1.5,3.05,.03,.2,new dn({color:2755856,metalness:.4,roughness:.25,clearcoat:1}));f.position.z=-.115,s("screen",e,[0,0,1.4],"\u05DE\u05E1\u05DA \u05D5\u05EA\u05E6\u05D5\u05D2\u05D4","\u05E9\u05DB\u05D1\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA, \u05DE\u05D2\u05E2 \u05D5\u05EA\u05E6\u05D5\u05D2\u05D4 (OLED \u05D0\u05D5 LCD) \u05E9\u05DE\u05D7\u05D5\u05D1\u05E8\u05D5\u05EA \u05D9\u05D7\u05D3.","\u05E1\u05D3\u05E7\u05D9\u05DD, \u05DB\u05EA\u05DE\u05D9\u05DD \u05E9\u05D7\u05D5\u05E8\u05D9\u05DD, \u05E7\u05D5\u05D5\u05D9\u05DD, \u05DE\u05D2\u05E2 \u05E9\u05DC\u05D0 \u05DE\u05D2\u05D9\u05D1.","\u05DE\u05D7\u05DC\u05D9\u05E4\u05D9\u05DD \u05DE\u05E1\u05DA \u05D5\u05DE\u05D5\u05D5\u05D3\u05D0\u05D9\u05DD \u05E9\u05D4\u05DE\u05D2\u05E2, \u05D4\u05D1\u05D4\u05D9\u05E8\u05D5\u05EA \u05D5\u05D4\u05D7\u05D9\u05D9\u05E9\u05E0\u05D9\u05DD \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD."),s("board",n,[0,.2,.75],"\u05DC\u05D5\u05D7 \u05D0\u05DD","\u05D4\u05DE\u05D5\u05D7 \u05E9\u05DC \u05D4\u05D8\u05DC\u05E4\u05D5\u05DF: \u05DE\u05E2\u05D1\u05D3, \u05D6\u05D9\u05DB\u05E8\u05D5\u05DF, \u05D0\u05D7\u05E1\u05D5\u05DF \u05D5\u05E9\u05D1\u05D1\u05D9 \u05EA\u05E7\u05E9\u05D5\u05E8\u05EA.","\u05E0\u05D6\u05E7\u05D9 \u05DE\u05D9\u05DD, \u05E7\u05E6\u05E8 \u05D0\u05D7\u05E8\u05D9 \u05E0\u05E4\u05D9\u05DC\u05D4, \u05DE\u05DB\u05E9\u05D9\u05E8 \u05E9\u05DC\u05D0 \u05E0\u05D3\u05DC\u05E7.","\u05D0\u05D1\u05D7\u05D5\u05DF \u05D1\u05DE\u05D9\u05E7\u05E8\u05D5\u05E1\u05E7\u05D5\u05E4, \u05E0\u05D9\u05E7\u05D5\u05D9 \u05E0\u05D6\u05E7\u05D9 \u05DE\u05D9\u05DD \u05D5\u05E9\u05D7\u05D6\u05D5\u05E8 \u05DE\u05D9\u05D3\u05E2 \u05DB\u05E9\u05D0\u05E4\u05E9\u05E8."),s("battery",o,[0,0,.35],"\u05E1\u05D5\u05DC\u05DC\u05D4","\u05E1\u05D5\u05DC\u05DC\u05EA \u05DC\u05D9\u05EA\u05D9\u05D5\u05DD \u05E9\u05DE\u05D0\u05D1\u05D3\u05EA \u05E7\u05D9\u05D1\u05D5\u05DC\u05EA \u05E2\u05DD \u05D4\u05D6\u05DE\u05DF \u05D5\u05D4\u05D8\u05E2\u05D9\u05E0\u05D5\u05EA.","\u05DE\u05EA\u05E8\u05D5\u05E7\u05E0\u05EA \u05DE\u05D4\u05E8, \u05E0\u05DB\u05D1\u05D4 \u05D1\u05D0\u05D7\u05D5\u05D6\u05D9\u05DD \u05D2\u05D1\u05D5\u05D4\u05D9\u05DD, \u05E1\u05D5\u05DC\u05DC\u05D4 \u05E0\u05E4\u05D5\u05D7\u05D4.","\u05DE\u05D7\u05DC\u05D9\u05E4\u05D9\u05DD \u05E1\u05D5\u05DC\u05DC\u05D4 \u05D5\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05D8\u05E2\u05D9\u05E0\u05D4 \u05E9\u05DC \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8."),s("camera",l,[0,.2,-.8],"\u05DE\u05E6\u05DC\u05DE\u05D5\u05EA","\u05DE\u05D5\u05D3\u05D5\u05DC\u05D9 \u05DE\u05E6\u05DC\u05DE\u05D4 \u05E2\u05DD \u05E2\u05D3\u05E9\u05D5\u05EA, \u05DE\u05D9\u05D9\u05E6\u05D1 \u05D5\u05D7\u05D9\u05D9\u05E9\u05DF.","\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DE\u05D8\u05D5\u05E9\u05D8\u05E9\u05EA, \u05E2\u05D3\u05E9\u05D4 \u05E9\u05D1\u05D5\u05E8\u05D4, \u05DE\u05E6\u05DC\u05DE\u05D4 \u05E9\u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7\u05EA.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05E2\u05D3\u05E9\u05D4 \u05D0\u05D5 \u05DE\u05D5\u05D3\u05D5\u05DC \u05DE\u05E6\u05DC\u05DE\u05D4."),s("port",h,[0,-.7,0],"\u05E9\u05E7\u05E2 \u05D8\u05E2\u05D9\u05E0\u05D4","\u05D4\u05E9\u05E7\u05E2 \u05E9\u05D3\u05E8\u05DB\u05D5 \u05E0\u05D8\u05E2\u05DF \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D5\u05E2\u05D5\u05D1\u05E8 \u05DE\u05D9\u05D3\u05E2.","\u05D8\u05D5\u05E2\u05DF \u05E8\u05E7 \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA, \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF, \u05D0\u05D1\u05E7 \u05D5\u05DC\u05DB\u05DC\u05D5\u05DA \u05D1\u05E9\u05E7\u05E2.","\u05E0\u05D9\u05E7\u05D5\u05D9 \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9 \u05D0\u05D5 \u05D4\u05D7\u05DC\u05E4\u05EA \u05E9\u05E7\u05E2 \u05D8\u05E2\u05D9\u05E0\u05D4."),s("back",f,[0,0,-1.45],"\u05D2\u05D1 \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8","\u05D2\u05D1 \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05D0\u05D5 \u05DE\u05EA\u05DB\u05EA \u05E9\u05DE\u05D2\u05DF \u05E2\u05DC \u05D4\u05D7\u05DC\u05E7\u05D9\u05DD \u05D4\u05E4\u05E0\u05D9\u05DE\u05D9\u05D9\u05DD.","\u05D2\u05D1 \u05E1\u05D3\u05D5\u05E7 \u05D0\u05D7\u05E8\u05D9 \u05E0\u05E4\u05D9\u05DC\u05D4.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D2\u05D1, \u05D5\u05DE\u05D3\u05D1\u05E7\u05D5\u05EA \u05D0\u05D5 \u05DB\u05D9\u05E1\u05D5\u05D9\u05D9\u05DD \u05DC\u05D4\u05D2\u05E0\u05D4."),s(null,t)}},laptop:{label:"\u05DE\u05D7\u05E9\u05D1 \u05E0\u05D9\u05D9\u05D3",cam:[3.2,2.4,4.4],build(s){let t=An(3.2,.16,2.2,.05,Yt.alu());t.position.y=-.08;let e=new ge,n=An(3.2,.08,2.1,.05,Yt.alu());n.position.z=-1.05,e.add(n);let i=Ze(2.95,.01,1.85,new Mn({color:658192,emissive:2753800,emissiveIntensity:1}));i.position.set(0,.045,-1.05),e.add(i),e.position.set(0,.02,-1.08),e.rotation.x=1.3;let r=new ge,o=Ze(2.9,.03,1,Yt.dark());r.add(o);for(let g=0;g<5;g++)for(let p=0;p<13;p++){let _=An(.19,.03,.15,.02,Yt.black());_.position.set(-1.32+p*.22,.03,-.38+g*.19),r.add(_)}r.position.set(0,.03,-.45);let a=Ze(2.6,.03,1.2,Yt.pcb());a.position.set(0,-.03,-.3);let l=Ze(.8,.03,.22,Yt.pcb()),c=Ze(.5,.005,.18,Yt.dark());c.position.y=.018,l.add(c),l.position.set(.7,0,0);let h=new ge;[0,.2].forEach(g=>{let p=Ze(.9,.03,.17,Yt.pcb());p.position.z=g;let _=Ze(.7,.01,.12,Yt.gold());_.position.y=.02,p.add(_),h.add(p)}),h.position.set(-.6,0,-.05);let f=new ge,d=Pu(.32);d.rotation.x=-Math.PI/2,f.add(d);let u=Ze(1.1,.04,.08,Yt.copper());u.position.set(.55,0,0),f.add(u),f.position.set(-.95,.02,-.6);let m=An(2.4,.06,.55,.03,Yt.dark());m.position.set(0,-.06,.62),s("keyboard",r,[0,1.6,0],"\u05DE\u05E7\u05DC\u05D3\u05EA \u05D5\u05DE\u05E9\u05D8\u05D7","\u05DE\u05E7\u05DC\u05D3\u05EA \u05D5\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D2\u05E2 \u05E9\u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DC\u05D5\u05D7.","\u05DE\u05E7\u05E9\u05D9\u05DD \u05E9\u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD, \u05E0\u05D5\u05D6\u05DC \u05E9\u05E0\u05E9\u05E4\u05DA \u05E2\u05DC \u05D4\u05DE\u05E7\u05DC\u05D3\u05EA.","\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D5\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E7\u05DC\u05D3\u05EA."),s("ssd",l,[1,.9,.4],"\u05DB\u05D5\u05E0\u05DF SSD","\u05D4\u05D0\u05D7\u05E1\u05D5\u05DF \u05E9\u05E2\u05DC\u05D9\u05D5 \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05DE\u05E2\u05E8\u05DB\u05EA \u05D4\u05D4\u05E4\u05E2\u05DC\u05D4 \u05D5\u05D4\u05E7\u05D1\u05E6\u05D9\u05DD.","\u05DE\u05D7\u05E9\u05D1 \u05D0\u05D9\u05D8\u05D9 (\u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05E2\u05DD \u05D3\u05D9\u05E1\u05E7 \u05D9\u05E9\u05DF), \u05E9\u05D2\u05D9\u05D0\u05D5\u05EA \u05D0\u05EA\u05D7\u05D5\u05DC.","\u05E9\u05D3\u05E8\u05D5\u05D2 \u05DC\u05BESSD \u05DE\u05D4\u05D9\u05E8 \u05D5\u05D4\u05E2\u05D1\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D9\u05D3\u05E2."),s("ram",h,[-.6,.9,.5],"\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF RAM","\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05E2\u05D1\u05D5\u05D3\u05D4 \u05E9\u05DE\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E8\u05D9\u05E5 \u05DB\u05DE\u05D4 \u05EA\u05D5\u05DB\u05E0\u05D5\u05EA \u05D9\u05D7\u05D3.","\u05EA\u05E7\u05D9\u05E2\u05D5\u05EA \u05DB\u05E9\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05D4\u05E8\u05D1\u05D4 \u05DC\u05E9\u05D5\u05E0\u05D9\u05D5\u05EA \u05D0\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D5\u05EA.","\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D4\u05EA\u05D0\u05DE\u05D4 \u05D5\u05DE\u05E9\u05D3\u05E8\u05D2\u05D9\u05DD \u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05DB\u05E9\u05D0\u05E4\u05E9\u05E8."),s("cooling",f,[-.8,1,-.5],"\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D5\u05E7\u05D9\u05E8\u05D5\u05E8","\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D5\u05E6\u05D9\u05E0\u05D5\u05E8\u05D5\u05EA \u05E0\u05D7\u05D5\u05E9\u05EA \u05E9\u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D5\u05DD \u05DE\u05D4\u05DE\u05E2\u05D1\u05D3.","\u05E8\u05E2\u05E9, \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5\u05EA, \u05DB\u05D9\u05D1\u05D5\u05D9 \u05E4\u05EA\u05D0\u05D5\u05DE\u05D9.","\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D0\u05D1\u05E7 \u05D5\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E9\u05D7\u05D4 \u05EA\u05E8\u05DE\u05D9\u05EA."),s("battery",m,[0,.5,1.1],"\u05E1\u05D5\u05DC\u05DC\u05D4","\u05E1\u05D5\u05DC\u05DC\u05EA \u05DC\u05D9\u05EA\u05D9\u05D5\u05DD \u05DE\u05D5\u05D1\u05E0\u05D9\u05EA.","\u05D4\u05DE\u05D7\u05E9\u05D1 \u05DC\u05D0 \u05DE\u05D7\u05D6\u05D9\u05E7 \u05D1\u05DC\u05D9 \u05DE\u05D8\u05E2\u05DF, \u05E1\u05D5\u05DC\u05DC\u05D4 \u05E0\u05E4\u05D5\u05D7\u05D4.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05E1\u05D5\u05DC\u05DC\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05D3\u05D2\u05DD."),s("screen",e,[0,.3,-.9],"\u05DE\u05E1\u05DA \u05D5\u05E6\u05D9\u05E8","\u05D4\u05DE\u05E1\u05DA, \u05D4\u05DB\u05D1\u05DC \u05D5\u05D4\u05E6\u05D9\u05E8\u05D9\u05DD \u05E9\u05DE\u05D7\u05D6\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5.","\u05DE\u05E1\u05DA \u05E9\u05D1\u05D5\u05E8, \u05D4\u05D1\u05D4\u05D5\u05D1\u05D9\u05DD, \u05E6\u05D9\u05E8 \u05E9\u05D1\u05D5\u05E8.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E1\u05DA \u05D0\u05D5 \u05E6\u05D9\u05E8\u05D9\u05DD."),s("board",a,[0,.25,0],"\u05DC\u05D5\u05D7 \u05D0\u05DD","\u05DE\u05E2\u05D1\u05D3, \u05D1\u05E7\u05E8\u05D9\u05DD \u05D5\u05DE\u05E2\u05D2\u05DC\u05D9 \u05D8\u05E2\u05D9\u05E0\u05D4.","\u05DC\u05D0 \u05E0\u05D3\u05DC\u05E7, \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF, \u05EA\u05E7\u05DC\u05D5\u05EA \u05D0\u05D7\u05E8\u05D9 \u05E0\u05D5\u05D6\u05DC\u05D9\u05DD.","\u05D0\u05D1\u05D7\u05D5\u05DF \u05D5\u05EA\u05D9\u05E7\u05D5\u05DF \u05D1\u05E8\u05DE\u05EA \u05D4\u05DC\u05D5\u05D7."),s(null,t)}},pc:{label:"\u05DE\u05D7\u05E9\u05D1 \u05D2\u05D9\u05D9\u05DE\u05D9\u05E0\u05D2",cam:[4.2,2.2,4.6],build(s){let t=new ge,e=An(2,3.6,3.6,.06,Yt.dark());e.position.x=-.1,e.scale.x=.04,e.position.x=-1,t.add(e),[[0,1.8,0,2,.05,3.6],[0,-1.8,0,2,.05,3.6],[0,0,-1.8,2,3.6,.05]].forEach(([g,p,_,y,T,v])=>{let b=Ze(y,T,v,Yt.dark());b.position.set(g,p,_),t.add(b)});let n=Ze(.02,3.55,3.55,Yt.tint());n.position.x=1;let i=Ze(.04,2.8,2.4,Yt.pcb());i.position.set(-.92,.25,-.35);let r=new ge,o=An(.5,.42,2.3,.04,Yt.dark());r.add(o),[-.65,.05,.75].forEach(g=>{let p=Pu(.2,Yt.black(),7);p.rotation.x=Math.PI/2,p.position.set(0,-.22,g),r.add(p)});let a=Ze(.51,.03,1.8,Yt.emis(8019199,2));a.position.y=.2,r.add(a),r.position.set(-.55,-.35,-.2);let l=new ge,c=Iu(.36,.18,Yt.alu());c.rotation.z=Math.PI/2,l.add(c);let h=new $t(new Os(.3,.025,8,40),Yt.emis(Bl,2.4));h.rotation.y=Math.PI/2,h.position.x=.1,l.add(h),l.position.set(-.78,.85,-.3);let f=new ge;[0,.14,.28,.42].forEach(g=>{let p=Ze(.3,1,.04,Yt.dark());p.position.z=g;let _=Ze(.31,.06,.045,Yt.emis(g%.28===0?Du:Bl,2.2));_.position.y=.5,p.add(_),f.add(p)}),f.position.set(-.75,.85,.35);let d=An(1.6,.7,1.4,.05,Yt.black());d.position.set(-.1,-1.4,-.95);let u=Ze(.03,.18,.7,Yt.gold());u.position.set(-.88,0,.5);let m=new ge;[.9,-.1].forEach(g=>{let p=Pu(.42,Yt.emis(3811942,.8),9);p.rotation.y=Math.PI/2,p.position.set(0,g,0),m.add(p)}),m.position.set(-.1,.2,1.74),m.rotation.y=Math.PI/2,s("gpu",r,[1.6,-.3,.2],"\u05DB\u05E8\u05D8\u05D9\u05E1 \u05DE\u05E1\u05DA","\u05DE\u05E2\u05D1\u05D3 \u05D2\u05E8\u05E4\u05D9 \u05E9\u05DE\u05E8\u05D9\u05E5 \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD, \u05E2\u05E8\u05D9\u05DB\u05EA \u05D5\u05D9\u05D3\u05D0\u05D5 \u05D5\u05D1\u05D9\u05E0\u05D4 \u05DE\u05DC\u05D0\u05DB\u05D5\u05EA\u05D9\u05EA.","\u05E7\u05E8\u05D9\u05E1\u05D5\u05EA \u05D1\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD, \u05D0\u05E8\u05D8\u05D9\u05E4\u05E7\u05D8\u05D9\u05DD, \u05DE\u05D0\u05D5\u05D5\u05E8\u05E8\u05D9\u05DD \u05E8\u05D5\u05E2\u05E9\u05D9\u05DD.","\u05D4\u05EA\u05E7\u05E0\u05D4, \u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E9\u05D7\u05D4 \u05EA\u05E8\u05DE\u05D9\u05EA \u05D5\u05E9\u05D3\u05E8\u05D5\u05D2 \u05DC\u05DB\u05E8\u05D8\u05D9\u05E1 \u05DE\u05EA\u05D0\u05D9\u05DD."),s("cpu",l,[1.4,.7,0],"\u05DE\u05E2\u05D1\u05D3 \u05D5\u05E7\u05D9\u05E8\u05D5\u05E8","\u05D4\u05DE\u05E2\u05D1\u05D3 \u05D5\u05D4\u05E7\u05D9\u05E8\u05D5\u05E8 \u05E9\u05DC\u05D5 (\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D0\u05D5 \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E0\u05D5\u05D6\u05DC\u05D9).","\u05D4\u05EA\u05D7\u05DE\u05DE\u05D5\u05EA, \u05E0\u05E4\u05D9\u05DC\u05D5\u05EA \u05D1\u05D9\u05E6\u05D5\u05E2\u05D9\u05DD, \u05DB\u05D9\u05D1\u05D5\u05D9\u05D9\u05DD.","\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E0\u05DB\u05D5\u05DF, \u05DE\u05E9\u05D7\u05D4 \u05EA\u05E8\u05DE\u05D9\u05EA \u05D5\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA BIOS."),s("ram",f,[1.3,.5,.6],"\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF RAM","\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05DE\u05D4\u05D9\u05E8 \u05E2\u05DD \u05EA\u05D0\u05D5\u05E8\u05D4, \u05D1\u05E2\u05E8\u05D5\u05E5 \u05DB\u05E4\u05D5\u05DC.","\u05DE\u05E1\u05DA \u05DB\u05D7\u05D5\u05DC, \u05DE\u05D7\u05E9\u05D1 \u05E9\u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05D0\u05D7\u05E8\u05D9 \u05E9\u05D3\u05E8\u05D5\u05D2.","\u05D4\u05EA\u05D0\u05DE\u05D4 \u05DC\u05DC\u05D5\u05D7, \u05D4\u05E4\u05E2\u05DC\u05EA \u05E4\u05E8\u05D5\u05E4\u05D9\u05DC \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05D5\u05D1\u05D3\u05D9\u05E7\u05D5\u05EA \u05D9\u05E6\u05D9\u05D1\u05D5\u05EA."),s("nvme",u,[1.6,0,.6],"\u05DB\u05D5\u05E0\u05DF NVMe","\u05DB\u05D5\u05E0\u05DF SSD \u05DE\u05D4\u05D9\u05E8 \u05E9\u05DE\u05D5\u05EA\u05E7\u05DF \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7.","\u05D6\u05DE\u05E0\u05D9 \u05D8\u05E2\u05D9\u05E0\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD, \u05DE\u05E7\u05D5\u05DD \u05E9\u05E0\u05D2\u05DE\u05E8.","\u05E9\u05D3\u05E8\u05D5\u05D2 \u05D0\u05D7\u05E1\u05D5\u05DF, \u05D4\u05EA\u05E7\u05E0\u05EA Windows \u05D5\u05D4\u05E2\u05D1\u05E8\u05EA \u05DE\u05D9\u05D3\u05E2."),s("psu",d,[.9,-.8,0],"\u05E1\u05E4\u05E7 \u05DB\u05D5\u05D7","\u05DE\u05E1\u05E4\u05E7 \u05D7\u05E9\u05DE\u05DC \u05D9\u05E6\u05D9\u05D1 \u05DC\u05DB\u05DC \u05D4\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD.","\u05DB\u05D9\u05D1\u05D5\u05D9\u05D9\u05DD \u05D1\u05E2\u05D5\u05DE\u05E1, \u05E8\u05D9\u05D7 \u05E9\u05E8\u05D5\u05E3, \u05DE\u05D7\u05E9\u05D1 \u05E9\u05DC\u05D0 \u05E0\u05D3\u05DC\u05E7.","\u05D7\u05D9\u05E9\u05D5\u05D1 \u05D4\u05E1\u05E4\u05E7 \u05E0\u05DB\u05D5\u05DF \u05D5\u05D4\u05D7\u05DC\u05E4\u05D4 \u05DC\u05E1\u05E4\u05E7 \u05D0\u05D9\u05DB\u05D5\u05EA\u05D9."),s("fans",m,[0,0,1.2],"\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8\u05D9\u05DD \u05D5\u05D6\u05E8\u05D9\u05DE\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8","\u05DE\u05DB\u05E0\u05D9\u05E1\u05D9\u05DD \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05E8 \u05D5\u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D7\u05DD.","\u05E8\u05E2\u05E9, \u05D0\u05D1\u05E7, \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D5\u05EA \u05D2\u05D1\u05D5\u05D4\u05D5\u05EA.","\u05EA\u05DB\u05E0\u05D5\u05DF \u05D6\u05E8\u05D9\u05DE\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8, \u05E0\u05D9\u05E7\u05D5\u05D9 \u05D5\u05D4\u05D2\u05D3\u05E8\u05EA \u05E2\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05D0\u05D5\u05D5\u05E8\u05E8\u05D9\u05DD."),s("board",i,[-.6,0,0],"\u05DC\u05D5\u05D7 \u05D0\u05DD","\u05DE\u05D7\u05D1\u05E8 \u05D0\u05EA \u05DB\u05DC \u05D4\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD \u05D9\u05D7\u05D3.","\u05D9\u05E6\u05D9\u05D0\u05D5\u05EA \u05E9\u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3\u05D5\u05EA, \u05D1\u05E2\u05D9\u05D5\u05EA \u05D0\u05EA\u05D7\u05D5\u05DC.","\u05D4\u05E8\u05DB\u05D1\u05D4 \u05DE\u05E1\u05D5\u05D3\u05E8\u05EA, \u05E2\u05D3\u05DB\u05D5\u05E0\u05D9 BIOS \u05D5\u05E1\u05D9\u05D3\u05D5\u05E8 \u05DB\u05D1\u05DC\u05D9\u05DD."),s(null,t),s(null,n)}},console:{label:"\u05E7\u05D5\u05E0\u05E1\u05D5\u05DC\u05D4",cam:[3.4,1.8,4],build(s){let t=new ge,e=An(.5,3,2.2,.08,Yt.black());e.position.x=-.2,t.add(e);let n=u=>{let m=An(.12,3.3,2.4,.1,Yt.white());return m.position.x=u*.52,m},i=n(-1),r=n(1),o=Pu(.6,Yt.dark(),11);o.rotation.y=Math.PI/2,o.position.set(.12,.6,0);let a=new ge,l=Ze(.5,.9,1.3,Yt.copper());a.add(l);for(let u=0;u<10;u++){let m=Ze(.52,.02,1.3,Yt.alu());m.position.y=-.4+u*.09,a.add(m)}a.position.set(.15,-.5,.1);let c=Ze(.04,.2,.8,Yt.gold());c.position.set(.3,-1.2,-.5);let h=An(.12,.08,.3,.02,Yt.alu());h.position.set(0,-1.1,-1.12);let f=new ge,d=An(1.1,.25,.6,.12,Yt.white());f.add(d),[-.3,.3].forEach(u=>{let m=Iu(.09,.12,Yt.black());m.position.set(u,.17,.08),f.add(m)}),f.position.set(1.8,-1.5,.8),f.rotation.y=-.4,s("fan",o,[1.4,.5,0],"\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8","\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D2\u05D3\u05D5\u05DC \u05E9\u05DE\u05E7\u05E8\u05E8 \u05D0\u05EA \u05DB\u05DC \u05D4\u05E7\u05D5\u05E0\u05E1\u05D5\u05DC\u05D4.","\u05E8\u05E2\u05E9 \u05E9\u05DC \u05DE\u05D8\u05D5\u05E1, \u05D4\u05E7\u05D5\u05E0\u05E1\u05D5\u05DC\u05D4 \u05E0\u05DB\u05D1\u05D9\u05EA \u05D1\u05D0\u05DE\u05E6\u05E2 \u05DE\u05E9\u05D7\u05E7.","\u05E4\u05D9\u05E8\u05D5\u05E7, \u05E0\u05D9\u05E7\u05D5\u05D9 \u05D0\u05D1\u05E7 \u05D5\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8."),s("apu",a,[1.3,-.3,.6],"\u05DE\u05E2\u05D1\u05D3 \u05D5\u05D2\u05D5\u05E3 \u05E7\u05D9\u05E8\u05D5\u05E8","\u05E9\u05D1\u05D1 \u05E9\u05DE\u05E9\u05DC\u05D1 \u05DE\u05E2\u05D1\u05D3 \u05D5\u05DB\u05E8\u05D8\u05D9\u05E1 \u05DE\u05E1\u05DA, \u05E2\u05DD \u05D2\u05D5\u05E3 \u05E7\u05D9\u05E8\u05D5\u05E8 \u05DE\u05E0\u05D7\u05D5\u05E9\u05EA.","\u05D4\u05EA\u05D7\u05DE\u05DE\u05D5\u05EA \u05D9\u05EA\u05E8, \u05EA\u05E7\u05D9\u05E2\u05D5\u05EA.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D7\u05D5\u05DE\u05E8 \u05EA\u05E8\u05DE\u05D9 \u05D5\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D9\u05E1\u05D5\u05D3\u05D9."),s("ssd",c,[1.2,-.4,-.6],"\u05D0\u05D7\u05E1\u05D5\u05DF","\u05DB\u05D5\u05E0\u05DF \u05E4\u05E0\u05D9\u05DE\u05D9 \u05E9\u05E2\u05DC\u05D9\u05D5 \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05D4\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD.","\u05DE\u05E7\u05D5\u05DD \u05E9\u05E0\u05D2\u05DE\u05E8, \u05E9\u05D2\u05D9\u05D0\u05D5\u05EA \u05D4\u05EA\u05E7\u05E0\u05D4.","\u05D4\u05E8\u05D7\u05D1\u05EA \u05D0\u05D7\u05E1\u05D5\u05DF \u05D1\u05DB\u05D5\u05E0\u05DF \u05DE\u05EA\u05D0\u05D9\u05DD."),s("hdmi",h,[.2,-.2,-1],"\u05D9\u05E6\u05D9\u05D0\u05EA HDMI","\u05D4\u05D9\u05E6\u05D9\u05D0\u05D4 \u05E9\u05DE\u05E2\u05D1\u05D9\u05E8\u05D4 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D5\u05E7\u05D5\u05DC \u05DC\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4.","\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4, \u05D9\u05E6\u05D9\u05D0\u05D4 \u05E2\u05E7\u05D5\u05DE\u05D4 \u05D0\u05D5 \u05E9\u05D1\u05D5\u05E8\u05D4.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D9\u05E6\u05D9\u05D0\u05EA HDMI."),s("pad",f,[.6,.3,.4],"\u05D1\u05E7\u05E8","\u05D4\u05D1\u05E7\u05E8 \u05D4\u05D0\u05DC\u05D7\u05D5\u05D8\u05D9 \u05E2\u05DD \u05E1\u05D8\u05D9\u05E7\u05D9\u05DD \u05D5\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD.","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05D6\u05D6 \u05DC\u05D1\u05D3 (\u05D3\u05E8\u05D9\u05E4\u05D8), \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05EA\u05E7\u05D5\u05E2\u05D9\u05DD, \u05E1\u05D5\u05DC\u05DC\u05D4.","\u05E0\u05D9\u05E7\u05D5\u05D9, \u05D4\u05D7\u05DC\u05E4\u05EA \u05E1\u05D8\u05D9\u05E7 \u05D0\u05D5 \u05E1\u05D5\u05DC\u05DC\u05D4."),s("shell",r,[2.6,.7,-.6],"\u05DE\u05E2\u05D8\u05E4\u05EA","\u05D4\u05E4\u05E0\u05DC\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05E9\u05E0\u05E4\u05EA\u05D7\u05D9\u05DD \u05DC\u05D2\u05D9\u05E9\u05D4 \u05E4\u05E0\u05D9\u05DE\u05D4.","\u05E9\u05E8\u05D9\u05D8\u05D5\u05EA \u05D5\u05E1\u05D3\u05E7\u05D9\u05DD.","\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D1\u05D8\u05D5\u05D7\u05D4 \u05D5\u05D4\u05D7\u05DC\u05E4\u05EA \u05E4\u05E0\u05DC\u05D9\u05DD."),s(null,i),s(null,t)}}}});var ub=e3(()=>{oc();Pm();U_();H_();$_();Xe.registerPlugin(Jt);Xe.ticker.lagSmoothing(0);var Oe=(s,t=document)=>t.querySelector(s),ei=(s,t=document)=>[...t.querySelectorAll(s)],vr=matchMedia("(prefers-reduced-motion: reduce)").matches,lb="972504228878",yr=Oe("#intro");function Nu(){!yr||yr.classList.contains("gone")||(yr.classList.add("gone"),sessionStorage.setItem("updosIntro","1"),document.documentElement.classList.remove("lock"),location.hash||scrollTo(0,0),setTimeout(()=>yr.remove(),900),Q_())}if(yr&&!vr&&!sessionStorage.getItem("updosIntro")){"scrollRestoration"in history&&(history.scrollRestoration="manual"),location.hash||scrollTo(0,0),document.documentElement.classList.add("lock");let s=null;try{s=G_(Oe(".intro-stage",yr),Nu)}catch{Nu()}Oe("#skip").addEventListener("click",()=>{s?.kill(),Nu()}),setTimeout(()=>{s?.paused()||Nu()},8e3)}else yr?.remove(),Q_();var fs=null,Uu=Oe("#gl"),Ip=Oe("#labels"),K_=[];try{fs=O_(Uu,{onLabels(s,t){Ip&&s.forEach((e,n)=>{let i=K_[n];i||(i=document.createElement("div"),i.className="tag3d",i.innerHTML=`<i></i><span>${e.label}</span>`,Ip.appendChild(i),K_[n]=i),i.style.transform=`translate(${e.x}px, ${e.y}px)`,i.style.opacity=Math.max(0,Math.min(1,(t-.45)*3-n*.12))})}})}catch{Uu.remove(),document.documentElement.classList.add("no-gl")}var j_=!1;function Q_(){j_||(j_=!0,fs&&Xe.to(fs.state,{enter:1,duration:vr?0:2.2,ease:"expo.out"}),document.documentElement.classList.add("go"))}if(fs){let s=fs.state;Xe.timeline({scrollTrigger:{trigger:"#teardown",start:"top top",end:"bottom bottom",scrub:1}}).to(s,{x:fs.mobile?0:-.95,y:fs.mobile?-.25:0,s:fs.mobile?.8:1.1,rotY:-1.05,rotX:.22,spin:0,duration:.3,ease:"power2.inOut"}).to(s,{explode:1,duration:.45,ease:"power2.inOut"}).to(s,{rotY:-.7,duration:.25}),Jt.create({trigger:"#teardown",start:"bottom bottom",end:"bottom top",onUpdate:t=>{Uu.style.opacity=1-t.progress,fs.setRunning(t.progress<.99)},onLeaveBack:()=>{Uu.style.opacity=1,fs.setRunning(!0)}}),Jt.create({trigger:"#teardown",start:"top 60%",end:"bottom 40%",onToggle:t=>Ip?.classList.toggle("on",t.isActive)}),ei(".td-step").forEach((t,e,n)=>{Jt.create({trigger:"#teardown",start:()=>`top+=${e/n.length*100}% top`,end:()=>`top+=${(e+1)/n.length*100}% top`,onToggle:i=>t.classList.toggle("active",i.isActive)})})}vr||(ei("[data-reveal]").forEach(s=>Xe.from(s,{y:50,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:s,start:"top 85%"}})),ei("[data-stagger]").forEach(s=>Xe.from(s.children,{y:60,opacity:0,duration:.9,stagger:.08,ease:"power3.out",scrollTrigger:{trigger:s,start:"top 82%"}})),Xe.to(".process-line i",{scaleX:1,ease:"none",scrollTrigger:{trigger:".process",start:"top 70%",end:"bottom 60%",scrub:!0}}));ei("[data-count]").forEach(s=>{let t=parseFloat(s.dataset.count),e=(s.dataset.count.split(".")[1]||"").length;Jt.create({trigger:s,start:"top 90%",once:!0,onEnter:()=>{let n={v:0};Xe.to(n,{v:t,duration:vr?0:1.8,ease:"power2.out",onUpdate:()=>{s.textContent=n.v.toFixed(e)}})}})});var cb=new IntersectionObserver(s=>s.forEach(t=>{let e=t.target;t.isIntersecting?(e.src||(e.src=e.dataset.src),e.play().catch(()=>{})):e.pause()}),{rootMargin:"100px"});ei(".card video").forEach(s=>cb.observe(s));if(matchMedia("(hover:hover)").matches&&!vr){ei(".tilt").forEach(t=>{t.addEventListener("pointermove",e=>{let n=t.getBoundingClientRect(),i=(e.clientX-n.left)/n.width-.5,r=(e.clientY-n.top)/n.height-.5;t.style.transform=`perspective(900px) rotateY(${i*10}deg) rotateX(${-r*10}deg) translateY(-4px)`,t.style.setProperty("--mx",`${(i+.5)*100}%`),t.style.setProperty("--my",`${(r+.5)*100}%`)}),t.addEventListener("pointerleave",()=>{t.style.transform=""})}),ei(".magnet").forEach(t=>{t.addEventListener("pointermove",e=>{let n=t.getBoundingClientRect();Xe.to(t,{x:(e.clientX-n.left-n.width/2)*.25,y:(e.clientY-n.top-n.height/2)*.35,duration:.3})}),t.addEventListener("pointerleave",()=>Xe.to(t,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"}))});let s=Oe("#cursor-glow");addEventListener("pointermove",t=>Xe.to(s,{x:t.clientX,y:t.clientY,duration:.6,ease:"power3.out"}),{passive:!0})}var no=Oe("#player"),xr=Oe("#player video");function Dp(s,t){no&&(ei("video").forEach(e=>{e!==xr&&!e.paused&&!e.muted&&e.pause()}),xr.src=s,xr.poster=t||"",xr.muted=!1,no.showModal(),xr.play().catch(()=>{}))}ei(".reel").forEach(s=>s.addEventListener("click",()=>Dp(s.dataset.video,s.dataset.poster)));ei("[data-open-video]").forEach(s=>s.addEventListener("click",()=>Dp(s.dataset.openVideo,s.dataset.poster)));var ks=Oe("#liran-vid"),Rp=Oe("#liran-sound");ks&&(new IntersectionObserver(s=>s.forEach(t=>{t.isIntersecting&&!vr?ks.play().catch(()=>{}):ks.pause()}),{threshold:.35}).observe(ks),Rp?.addEventListener("click",()=>{ks.muted?(ks.muted=!1,ks.currentTime=0,ks.play().catch(()=>{}),Rp.innerHTML='<span aria-hidden="true">\u{1F507}</span> \u05D4\u05E9\u05EA\u05E7\u05D4'):(ks.muted=!0,Rp.innerHTML='<span aria-hidden="true">\u{1F50A}</span> \u05D4\u05E4\u05E2\u05D9\u05DC\u05D5 \u05E7\u05D5\u05DC')}));var Cp=Oe("#avatar-bubble");if(Cp){let s=Oe("#ab-face"),t=Oe("#ab-face video"),e=Oe("#ab-msg"),n=yr&&document.documentElement.classList.contains("lock");setTimeout(()=>{Cp.classList.add("show"),vr||t.play().catch(()=>{}),sessionStorage.getItem("abClosed")||setTimeout(()=>e.classList.add("show"),900)},n?9e3:3500),Oe("#ab-x").addEventListener("click",a=>{a.stopPropagation(),e.classList.remove("show"),sessionStorage.setItem("abClosed","1")});let i=()=>{e.classList.remove("show"),Dp("assets/video/reel-4.mp4","assets/img/avatar-poster.jpg")};s.addEventListener("click",i),e.addEventListener("click",i);let r=new Set,o=new IntersectionObserver(a=>{a.forEach(l=>l.isIntersecting?r.add(l.target):r.delete(l.target)),Cp.classList.toggle("dim",r.size>0)},{threshold:.2});["#liran","#lab3d"].forEach(a=>Oe(a)&&o.observe(Oe(a)))}no?.addEventListener("close",()=>{xr.pause(),xr.removeAttribute("src"),xr.load()});no?.addEventListener("click",s=>{s.target===no&&no.close()});Oe("#player .x")?.addEventListener("click",()=>no.close());ei("[data-scroll]").forEach(s=>s.addEventListener("click",()=>{let t=Oe(s.dataset.target);t.scrollBy({left:(s.dataset.scroll==="next"?-1:1)*t.clientWidth*.8,behavior:"smooth"})}));function t3(){let s=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jerusalem",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date).map(o=>[o.type,o.value])),t=+s.hour*60+ +s.minute,n={Sun:[480,1140],Mon:[480,1140],Tue:[480,1140],Wed:[480,1140],Thu:[480,1140],Fri:[540,840]}[s.weekday],i=n&&t>=n[0]&&t<n[1];ei(".open-now").forEach(o=>{o.classList.toggle("is-open",!!i),o.querySelector("b").textContent=i?`\u05E4\u05EA\u05D5\u05D7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05E2\u05D3 ${s.weekday==="Fri"?"14:00":"19:00"}`:"\u05E1\u05D2\u05D5\u05E8 \u05DB\u05E8\u05D2\u05E2 \xB7 \u05DB\u05EA\u05D1\u05D5 \u05DC\u05E0\u05D5 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4"});let r={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};ei(".hours li").forEach((o,a)=>o.classList.toggle("today",a===r[s.weekday]))}t3();setInterval(t3,6e4);Oe("#wa-form")?.addEventListener("submit",s=>{s.preventDefault();let t=new FormData(s.target),e=`\u05D4\u05D9\u05D9 \u05D0\u05E4\u05D3\u05D5\u05E1 \u{1F44B}
\u05E9\u05DD: ${t.get("name")||""}
\u05DE\u05DB\u05E9\u05D9\u05E8: ${t.get("device")}
\u05DE\u05D4 \u05E7\u05E8\u05D4: ${t.get("issue")||""}`,n=document.createElement("a");n.href=`https://wa.me/${lb}?text=${encodeURIComponent(e)}`,n.target="_blank",n.rel="noopener",document.body.appendChild(n),n.click(),n.remove()});var hb=Oe(".nav");Jt.create({start:80,onUpdate:s=>hb.classList.toggle("solid",s.scroll()>80)});var Ou=Oe("#menu-btn"),Fu=s=>{document.body.classList.toggle("menu-open",s),Ou&&(Ou.setAttribute("aria-expanded",String(s)),Ou.setAttribute("aria-label",s?"\u05E1\u05D2\u05D9\u05E8\u05EA \u05EA\u05E4\u05E8\u05D9\u05D8":"\u05E4\u05EA\u05D9\u05D7\u05EA \u05EA\u05E4\u05E8\u05D9\u05D8"))};Ou?.addEventListener("click",()=>Fu(!document.body.classList.contains("menu-open")));addEventListener("keydown",s=>{s.key==="Escape"&&Fu(!1)});ei('a[href^="#"]').forEach(s=>s.addEventListener("click",t=>{let e=s.getAttribute("href");if(e.length<2)return;let n=document.querySelector(e);n&&(t.preventDefault(),Fu(!1),requestAnimationFrame(()=>{scrollTo({top:n.getBoundingClientRect().top+scrollY-70,behavior:vr?"auto":"smooth"}),history.replaceState(null,"",e)}))}));ei('.nav-links a:not([href^="#"])').forEach(s=>s.addEventListener("click",()=>Fu(!1)));Oe("#year").textContent=new Date().getFullYear();var Pp=Oe("#lab3d .lab-box");if(Pp)try{J_(Pp)}catch{Pp.querySelector(".lab-stage")?.remove()}});export default ub();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
