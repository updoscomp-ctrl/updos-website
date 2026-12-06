var On=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var Y3=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Ls(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function x0(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var li,Po,Sf,En,Oe,Di,Te,mf,Z3,J3,y0,$3,K3,hn,We,Ss,_c,os,oi,bf,ac,v0,Fn,j3,Q3,h0,Tf,Fr,lf,Ef,t1,e1,ke,rs,gf,wf,yi,hc,L0,M0,xc,Io,S0,Do,n1,oc,i1,Af,tr,_f,b0,ri,cf,u0,lc,Rf,Cf,er,Pf,Yn,Xe,Be,Br,s1,uc,If,T0,E0,w0,vi,r1,va,f0,fc,Ao,a1,A0,yc,nr,Nr,o1,xf,l1,d0,La,dc,vc,Lc,R0,as,C0,P0,c1,pc,h1,u1,Ma,p0,f1,Ii,Ro,ir,Fo,wn,d1,yf,I0,p1,Ni,vf,D0,N0,Lf,O0,U0,m1,g1,_1,F0,x1,y1,ba,B0,v1,m0,xi,Eo,ya,k0,z0,Ce,wo,hf,G0,V0,g0,Ms,L1,Df,No,ai,Sa,he,M1,S1,b1,T1,E1,w1,Or,kr,H0,uf,ff,Nf,Oo,Un,A1,Of,R1,Uf,Qs,Mf,Ff,C1,P1,I1,Co,mc,W0,Ke,Bf,X0,D1,N1,Mc,q0,O1,kf,zf,U1,F1,B1,Gf,Zn,Ur,cc,k1,_0,z1,df,Uo,Y0,G1,gc,V1,H1,pf,Bn,W1,X1,q1,Y1,Z1,J1,$1,K1,j1,Q1,tx,ex,nx,ix,sx,rx,ax,ox,Vf=On(()=>{li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Po={duration:.5,overwrite:!1,delay:0},Di=1e8,Te=1/Di,mf=Math.PI*2,Z3=mf/4,J3=0,y0=Math.sqrt,$3=Math.cos,K3=Math.sin,hn=function(t){return typeof t=="string"},We=function(t){return typeof t=="function"},Ss=function(t){return typeof t=="number"},_c=function(t){return typeof t>"u"},os=function(t){return typeof t=="object"},oi=function(t){return t!==!1},bf=function(){return typeof window<"u"},ac=function(t){return We(t)||hn(t)},v0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fn=Array.isArray,j3=/random\([^)]+\)/g,Q3=/,\s*/g,h0=/(?:-?\.?\d|\.)+/gi,Tf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,lf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ef=/[+-]=-?[.\d]+/,t1=/[^,'"\[\]\s]+/gi,e1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,yi={},hc={},M0=function(t){return(hc=va(t,yi))&&Bn},xc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Io=function(t,e){return!e&&console.warn(t)},S0=function(t,e){return t&&(yi[t]=e)&&hc&&(hc[t]=e)||yi},Do=function(){return 0},n1={suppressEvents:!0,isStart:!0,kill:!1},oc={suppressEvents:!0,kill:!1},i1={suppressEvents:!0},Af={},tr=[],_f={},ri={},cf={},u0=30,lc=[],Rf="",Cf=function(t){var e=t[0],n,i;if(os(e)||We(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=lc.length;i--&&!lc[i].targetTest(e););n=lc[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Nf(t[i],n)))||t.splice(i,1);return t},er=function(t){return t._gsap||Cf(Ni(t))[0]._gsap},Pf=function(t,e,n){return(n=t[e])&&We(n)?t[e]():_c(n)&&t.getAttribute&&t.getAttribute(e)||n},Yn=function(t,e){return(t=t.split(",")).forEach(e)||t},Xe=function(t){return Math.round(t*1e5)/1e5||0},Be=function(t){return Math.round(t*1e7)/1e7||0},Br=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},s1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},uc=function(){var t=tr.length,e=tr.slice(0),n,i;for(_f={},tr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},If=function(t){return!!(t._initted||t._startAt||t.add)},T0=function(t,e,n,i){tr.length&&!En&&uc(),t.render(e,n,i||!!(En&&e<0&&If(t))),tr.length&&!En&&uc()},E0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(t1).length<2?e:hn(t)?t.trim():t},w0=function(t){return t},vi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},r1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},va=function(t,e){for(var n in e)t[n]=e[n];return t},f0=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=os(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},fc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ao=function(t){var e=t.parent||ke,n=t.keyframes?r1(Fn(t.keyframes)):vi;if(oi(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},a1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},A0=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=t[i],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},yc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},nr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Nr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},o1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},xf=function(t,e,n,i){return t._startAt&&(En?t._startAt.revert(oc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},l1=function s(t){return!t||t._ts&&s(t.parent)},d0=function(t){return t._repeat?La(t._tTime,t=t.duration()+t._rDelay)*t:0},La=function(t,e){var n=Math.floor(t=Be(t/e));return t&&n===t?n-1:n},dc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},vc=function(t){return t._end=Be(t._start+(t._tDur/Math.abs(t._ts||t._rts||Te)||0))},Lc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Be(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),vc(t),n._dirty||Nr(n,t)),t},R0=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=dc(t.rawTime(),e),(!e._dur||Fo(0,e.totalDuration(),n)-e._tTime>Te)&&e.render(n,!0)),Nr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Te}},as=function(t,e,n,i){return e.parent&&nr(e),e._start=Be((Ss(n)?n:!n&&pc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ke?Ii(t,n,e):t._time)+e._delay),e._end=Be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),A0(t,e,"_first","_last",t._sort?"_start":0),pc(e)||(t._recent=e),i||R0(t,e),t._ts<0&&Lc(t,t._tTime),t},C0=function(t,e){return(yi.ScrollTrigger||xc("scrollTrigger",e))&&yi.ScrollTrigger.create(e,t)},P0=function(t,e,n,i,r){if(Ff(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!En&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&b0!==ai.frame)return tr.push(t),t._lazy=[r,i],1},c1=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},pc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},h1=function(t,e,n,i){var r=t.ratio,a=e<0||!e&&(!t._start&&c1(t)&&!(!t._initted&&pc(t))||(t._ts<0||t._dp._ts<0)&&!pc(t))?0:1,o=t._rDelay,l=0,c,h,d;if(o&&t._repeat&&(l=Fo(0,t._tDur,e),h=La(l,o),t._yoyo&&h&1&&(a=1-a),h!==La(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||En||i||t._zTime===Te||!e&&t._zTime){if(!t._initted&&P0(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Te:0),n||(n=e&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&xf(t,e,n,!0),t._onUpdate&&!n&&xi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&xi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&nr(t,1),!n&&!En&&(xi(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},u1=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ma=function(t,e,n,i){var r=t._repeat,a=Be(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Be(a*(r+1)+t._rDelay*r):a,o>0&&!i&&Lc(t,t._tTime=t._tDur*o),t.parent&&vc(t),n||Nr(t.parent,t),t},p0=function(t){return t instanceof Un?Nr(t):Ma(t,t._dur)},f1={_start:0,endTime:Do,totalDuration:Do},Ii=function s(t,e,n){var i=t.labels,r=t._recent||f1,a=t.duration()>=Di?r.endTime(!1):t._dur,o,l,c;return hn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(Fn(n)?n[0]:n).totalDuration()),o>1?s(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Ro=function(t,e,n){var i=Ss(e[1]),r=(i?2:1)+(t<2?0:1),a=e[r],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=oi(l.vars.inherit)&&l.parent;a.immediateRender=oi(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new Ke(e[0],a,e[r+1])},ir=function(t,e){return t||t===0?e(t):e},Fo=function(t,e,n){return n<t?t:n>e?e:n},wn=function(t,e){return!hn(t)||!(e=e1.exec(t))?"":e[1]},d1=function(t,e,n){return ir(n,function(i){return Fo(t,e,i)})},yf=[].slice,I0=function(t,e){return t&&os(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&os(t[0]))&&!t.nodeType&&t!==rs},p1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return hn(i)&&!e||I0(i,1)?(r=n).push.apply(r,Ni(i)):n.push(i)})||n},Ni=function(t,e,n){return Oe&&!e&&Oe.selector?Oe.selector(t):hn(t)&&!n&&(gf||!Sa())?yf.call((e||wf).querySelectorAll(t),0):Fn(t)?p1(t,n):I0(t)?yf.call(t,0):t?[t]:[]},vf=function(t){return t=Ni(t)[0]||Io("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ni(e,n.querySelectorAll?n:n===t?Io("Invalid scope")||wf.createElement("div"):t)}},D0=function(t){return t.sort(function(){return .5-Math.random()})},N0=function(t){if(We(t))return t;var e=os(t)?t:{each:t},n=Or(e.ease),i=e.from||0,r=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,d=i;return hn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(f,u,p){var g=(p||e).length,m=a[g],_,y,b,v,T,E,x,M,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,Di])[1],!C){for(x=-Di;x<(x=p[C++].getBoundingClientRect().left)&&C<g;);C<g&&C--}for(m=a[g]=[],_=l?Math.min(C,g)*h-.5:i%C,y=C===Di?0:l?g*d/C-.5:i/C|0,x=0,M=Di,E=0;E<g;E++)b=E%C-_,v=y-(E/C|0),m[E]=T=c?Math.abs(c==="y"?v:b):y0(b*b+v*v),T>x&&(x=T),T<M&&(M=T);i==="random"&&D0(m),m.max=x-M,m.min=M,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(C>g?g-1:c?c==="y"?g/C:C:Math.max(C,g/C))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=wn(e.amount||e.each)||0,n=n&&g<0?w1(n):n}return g=(m[f]-m.min)/m.max||0,Be(m.b+(n?n(g):g)*m.v)+m.u}},Lf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Be(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ss(n)?0:wn(n))}},O0=function(t,e){var n=Fn(t),i,r;return!n&&os(t)&&(i=n=t.radius||Di,t.values?(t=Ni(t.values),(r=!Ss(t[0]))&&(i*=i)):t=Lf(t.increment)),ir(e,n?We(t)?function(a){return r=t(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Di,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-o,u=t[d].y-l,f=f*f+u*u):f=Math.abs(t[d]-o),f<c&&(c=f,h=d);return h=!i||c<=i?t[h]:a,r||h===a||Ss(a)?h:h+wn(a)}:Lf(t))},U0=function(t,e,n,i){return ir(Fn(t)?!e:n===!0?!!(n=0):!i,function(){return Fn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},m1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,a){return a(r)},i)}},g1=function(t,e){return function(n){return t(parseFloat(n))+(e||wn(n))}},_1=function(t,e,n){return B0(t,e,0,1,n)},F0=function(t,e,n){return ir(n,function(i){return t[~~e(i)]})},x1=function s(t,e,n){var i=e-t;return Fn(t)?F0(t,s(0,t.length),e):ir(n,function(r){return(i+(r-t)%i)%i+t})},y1=function s(t,e,n){var i=e-t,r=i*2;return Fn(t)?F0(t,s(0,t.length-1),e):ir(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>i?r-a:a)})},ba=function(t){return t.replace(j3,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Q3);return U0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},B0=function(t,e,n,i,r){var a=e-t,o=i-n;return ir(r,function(l){return n+((l-t)/a*o||0)})},v1=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var a=hn(t),o={},l,c,h,d,f;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(Fn(t)&&!Fn(e)){for(h=[],d=t.length,f=d-2,c=1;c<d;c++)h.push(s(t[c-1],t[c]));d--,r=function(p){p*=d;var g=Math.min(f,~~p);return h[g](p-g)},n=e}else i||(t=va(Fn(t)?[]:{},t));if(!h){for(l in e)Of.call(o,t,l,"get",e[l]);r=function(p){return zf(p,o)||(a?t.p:t)}}}return ir(n,r)},m0=function(t,e,n){var i=t.labels,r=Di,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},xi=function(t,e,n){var i=t.vars,r=i[e],a=Oe,o=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&tr.length&&uc(),o&&(Oe=o),h=l?r.apply(c,l):r.call(c),Oe=a,h},Eo=function(t){return nr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!En),t.progress()<1&&xi(t,"onInterrupt"),t},k0=[],z0=function(t){if(t)if(t=!t.name&&t.default||t,bf()||t.headless){var e=t.name,n=We(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Do,render:zf,add:Of,kill:F1,modifier:U1,rawVars:0},a={targetTest:0,get:0,getSetter:Mc,aliases:{},register:0};if(Sa(),t!==i){if(ri[e])return;vi(i,vi(fc(t,r),a)),va(i.prototype,va(r,fc(t,a))),ri[i.prop=e]=i,t.targetTest&&(lc.push(i),Af[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}S0(e,i),t.register&&t.register(Bn,i,Zn)}else k0.push(t)},Ce=255,wo={aqua:[0,Ce,Ce],lime:[0,Ce,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ce],navy:[0,0,128],white:[Ce,Ce,Ce],olive:[128,128,0],yellow:[Ce,Ce,0],orange:[Ce,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ce,0,0],pink:[Ce,192,203],cyan:[0,Ce,Ce],transparent:[Ce,Ce,Ce,0]},hf=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ce+.5|0},G0=function(t,e,n){var i=t?Ss(t)?[t>>16,t>>8&Ce,t&Ce]:0:wo.black,r,a,o,l,c,h,d,f,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),wo[t])i=wo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ce,i&Ce,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ce,t&Ce]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(h0),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,i.length>3&&(i[3]*=1),i[0]=hf(l+1/3,r,a),i[1]=hf(l,r,a),i[2]=hf(l-1/3,r,a);else if(~t.indexOf("="))return i=t.match(Tf),n&&i.length<4&&(i[3]=1),i}else i=t.match(h0)||wo.transparent;i=i.map(Number)}return e&&!p&&(r=i[0]/Ce,a=i[1]/Ce,o=i[2]/Ce,d=Math.max(r,a,o),f=Math.min(r,a,o),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(a-o)/u+(a<o?6:0):d===a?(o-r)/u+2:(r-a)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},V0=function(t){var e=[],n=[],i=-1;return t.split(Ms).forEach(function(r){var a=r.match(Fr)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},g0=function(t,e,n){var i="",r=(t+i).match(Ms),a=e?"hsla(":"rgba(",o=0,l,c,h,d;if(!r)return t;if(r=r.map(function(f){return(f=G0(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=V0(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Ms,"1").split(Fr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Ms),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},Ms=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in wo)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),L1=/hsl[a]?\(/,Df=function(t){var e=t.join(" "),n;if(Ms.lastIndex=0,Ms.test(e))return n=L1.test(e),t[1]=g0(t[1],n),t[0]=g0(t[0],n,V0(t[1])),!0},ai=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,h,d,f,u,p=function g(m){var _=s()-i,y=m===!0,b,v,T,E;if((_>t||_<0)&&(n+=_-e),i+=_,T=i-n,b=T-a,(b>0||y)&&(E=++d.frame,f=T-d.time*1e3,d.time=T=T/1e3,a+=b+(b>=r?0:r-b),v=1),y||(l=c(g)),v)for(u=0;u<o.length;u++)o[u](T,f,E,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){L0&&(!gf&&bf()&&(rs=gf=window,wf=rs.document||{},yi.gsap=Bn,(rs.gsapVersions||(rs.gsapVersions=[])).push(Bn.version),M0(hc||rs.GreenSockGlobals||!rs.gsap&&rs||{}),k0.forEach(z0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,a-d.time*1e3+1|0)},No=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),No=0,c=Do},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){r=1e3/(m||240),a=d.time*1e3+r},add:function(m,_,y){var b=_?function(v,T,E,x){m(v,T,E,x),d.remove(b)}:m;return d.remove(m),o[y?"unshift":"push"](b),Sa(),b},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&u>=_&&u--},_listeners:o},d})(),Sa=function(){return!No&&ai.wake()},he={},M1=/^[\d.\-M][\d.\-,\s]/,S1=/["']/g,b1=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(S1,"").trim():+c,i=l.substr(o+1).trim();return e},T1=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},E1=function(t){var e=(t+"").split("("),n=he[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[b1(e[1])]:T1(t).split(",").map(E0)):he._CE&&M1.test(t)?he._CE("",t):n},w1=function(t){return function(e){return 1-t(1-e)}},Or=function(t,e){return t&&(We(t)?t:he[t]||E1(t))||e},kr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},a;return Yn(t,function(o){he[o]=yi[o]=r,he[a=o.toLowerCase()]=n;for(var l in r)he[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=he[o+"."+l]=r[l]}),r},H0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},uf=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/mf*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*K3((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:H0(o);return r=mf/r,l.config=function(c,h){return s(t,c,h)},l},ff=function s(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:H0(n);return i.config=function(r){return s(t,r)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;kr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});he.Linear.easeNone=he.none=he.Linear.easeIn;kr("Elastic",uf("in"),uf("out"),uf());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(o){return o<e?s*o*o:o<n?s*Math.pow(o-1.5/t,2)+.75:o<i?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};kr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);kr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});kr("Circ",function(s){return-(y0(1-s*s)-1)});kr("Sine",function(s){return s===1?1:-$3(s*Z3)+1});kr("Back",ff("in"),ff("out"),ff());he.SteppedEase=he.steps=yi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,a=1-Te;return function(o){return((i*Fo(0,a,o)|0)+r)*n}}};Po.ease=he["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Rf+=s+","+s+"Params,"});Nf=function(t,e){this.id=J3++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Pf,this.set=e?e.getSetter:Mc},Oo=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ma(this,+e.duration,1,1),this.data=e.data,Oe&&(this._ctx=Oe,Oe.data.push(this)),No||ai.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ma(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Sa(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Lc(this,n),!r._dp||r.parent||R0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&as(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Te||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),T0(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+d0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+d0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?La(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Te?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?dc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Te?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Fo(-Math.abs(this._delay),o,r),i!==!1),vc(this),o1(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Sa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Te,a;if(r)for(this._tTime-=Te,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Te){r=!1;break}a=a._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Be(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&as(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(oi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?dc(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=i1);var i=En;return En=n,If(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),En=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,p0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,p0(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ii(this,n),oi(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,oi(i)),this._dur||(this._zTime=-Te),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Te:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Te,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Te)},t.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=We(n)?n:w0,l=function(){var h=i.then;i.then=null,r&&r(),We(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Eo(this)},s})();vi(Oo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Te,_prom:0,_ps:!1,_rts:1});Un=(function(s){x0(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=oi(n.sortChildren),ke&&as(n.parent||ke,Ls(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&C0(Ls(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,a){return Ro(0,arguments,this),this},e.from=function(i,r,a){return Ro(1,arguments,this),this},e.fromTo=function(i,r,a,o){return Ro(2,arguments,this),this},e.set=function(i,r,a){return r.duration=0,r.parent=this,Ao(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ke(i,r,Ii(this,a),1),this},e.call=function(i,r,a){return as(this,Ke.delayedCall(0,i,r),a)},e.staggerTo=function(i,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Ke(i,a,Ii(this,l)),this},e.staggerFrom=function(i,r,a,o,l,c,h){return a.runBackwards=1,Ao(a).immediateRender=oi(a.immediateRender),this.staggerTo(i,r,a,o,l,c,h)},e.staggerFromTo=function(i,r,a,o,l,c,h,d){return o.startAt=a,Ao(o).immediateRender=oi(o.immediateRender),this.staggerTo(i,r,o,l,c,h,d)},e.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Be(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,u,p,g,m,_,y,b,v,T,E,x;if(this!==ke&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),f=h,v=this._start,b=this._ts,_=!b,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,a);if(f=Be(h%m),h===l?(g=this._repeat,f=c):(T=Be(h/m),g=~~T,g&&g===T&&(f=c,g--),f>c&&(f=c)),T=La(this._tTime,m),!o&&this._tTime&&T!==g&&this._tTime-T*m-this._dur<=0&&(T=g),E&&g&1&&(f=c-f,x=1),g!==T&&!this._lock){var M=E&&T&1,C=M===(E&&g&1);if(g<T&&(M=!M),o=M?0:h%c?c:h,this._lock=1,this.render(o||(x?0:Be(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=u1(this,Be(o),Be(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!r&&!T&&(xi(this,"onStart"),this._tTime!==h))return this;if(f>=o&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||f>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,a);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,a),f!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=-Te);break}}u=p}else{u=this._last;for(var w=i<0?i:f;u;){if(p=u._prev,(u._act||w<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,a);if(u.render(u._ts>0?(w-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(w-u._start)*u._ts,r,a||En&&If(u)),f!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=w?-Te:Te);break}}u=p}}if(y&&!r&&(this.pause(),y.render(f>=o?0:-Te)._zTime=f>=o?1:-1,this._ts))return this._start=v,vc(this),this.render(i,r,a);this._onUpdate&&!r&&xi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&nr(this,1),!r&&!(i<0&&!o)&&(h||o||!l)&&(xi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var a=this;if(Ss(r)||(r=Ii(this,r,i)),!(i instanceof Oo)){if(Fn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(hn(i))return this.addLabel(i,r);if(We(i))i=Ke.delayedCall(0,i);else return this}return this!==i?as(this,i,r):this},e.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Di);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ke?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},e.remove=function(i){return hn(i)?this.removeLabel(i):We(i)?this.killTweensOf(i):(i.parent===this&&yc(this,i),i===this._recent&&(this._recent=this._last),Nr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Be(ai.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Ii(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,a){var o=Ke.delayedCall(0,r||Do,a);return o.data="isPause",this._hasPause=1,as(this,o,Ii(this,i))},e.removePause=function(i){var r=this._first;for(i=Ii(this,i);r;)r._start===i&&r.data==="isPause"&&nr(r),r=r._next},e.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Qs!==o[l]&&o[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var a=[],o=Ni(i),l=this._first,c=Ss(r),h;l;)l instanceof Ke?s1(l._targets,o)&&(c?(!Qs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,r){r=r||{};var a=this,o=Ii(a,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,p=Ke.to(a,vi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Te,onStart:function(){if(a.pause(),!u){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&Ma(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,d||[])}},r));return f?p.render(0):p},e.tweenFromTo=function(i,r,a){return this.tweenTo(r,vi({startAt:{time:Ii(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),m0(this,Ii(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),m0(this,Ii(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Te)},e.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Be(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Nr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Nr(this)},e.totalDuration=function(i){var r=0,a=this,o=a._last,l=Di,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,as(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Be(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Ma(a,a===ke&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(ke._ts&&(T0(ke,dc(i,ke)),b0=ai.frame),ai.frame>=u0){u0+=li.autoSleep||120;var r=ke._first;if((!r||!r._ts)&&li.autoSleep&&ai._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ai.sleep()}}},t})(Oo);vi(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});A1=function(t,e,n,i,r,a,o){var l=new Zn(this._pt,t,e,0,1,kf,null,r),c=0,h=0,d,f,u,p,g,m,_,y;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=ba(i)),a&&(y=[n,i],a(y,t,e),n=y[0],i=y[1]),f=n.match(lf)||[];d=lf.exec(i);)p=d[0],g=i.substring(c,d.index),u?u=(u+1)%5:g.substr(-5)==="rgba("&&(u=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Br(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=lf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Ef.test(i)||_)&&(l.e=0),this._pt=l,l},Of=function(t,e,n,i,r,a,o,l,c,h){We(i)&&(i=i(r||0,t,a));var d=t[e],f=n!=="get"?n:We(d)?c?t[e.indexOf("set")||!We(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,u=We(d)?c?D1:X0:Bf,p;if(hn(i)&&(~i.indexOf("random(")&&(i=ba(i)),i.charAt(1)==="="&&(p=Br(f,i)+(wn(f)||0),(p||p===0)&&(i=p))),!h||f!==i||Mf)return!isNaN(f*i)&&i!==""?(p=new Zn(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?O1:q0,0,u),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!d&&!(e in t)&&xc(e,i),A1.call(this,t,e,f,i,u,l||li.stringFilter,c))},R1=function(t,e,n,i,r){if(We(t)&&(t=Co(t,r,e,n,i)),!os(t)||t.style&&t.nodeType||Fn(t)||v0(t))return hn(t)?Co(t,r,e,n,i):t;var a={},o;for(o in t)a[o]=Co(t[o],r,e,n,i);return a},Uf=function(t,e,n,i,r,a){var o,l,c,h;if(ri[t]&&(o=new ri[t]).init(r,o.rawVars?e[t]:R1(e[t],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new Zn(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==ya))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Ff=function s(t,e,n){var i=t.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,p=t._dur,g=t._startAt,m=t._targets,_=t.parent,y=_&&_.data==="nested"?_.vars.targets:m,b=t._overwrite==="auto"&&!Sf,v=t.timeline,T=i.easeReverse||d,E,x,M,C,w,N,D,V,P,G,F,O,K;if(v&&(!f||!r)&&(r="none"),t._ease=Or(r,Po.ease),t._rEase=T&&(Or(T)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(V=m[0]?er(m[0]).harness:0,O=V&&i[V.prop],E=fc(i,Af),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!u?g.render(-1,!0):g.revert(h&&p?oc:n1),g._lazy=0),a){if(nr(t._startAt=Ke.set(m,vi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&oi(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En||!o&&!u)&&t._startAt.revert(oc),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!g){if(e&&(o=!1),M=vi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&oi(l),immediateRender:o,stagger:0,parent:_},E),O&&(M[V.prop]=O),nr(t._startAt=Ke.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En?t._startAt.revert(oc):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,Te,Te);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&oi(l)||l&&!p,x=0;x<m.length;x++){if(w=m[x],D=w._gsap||Cf(m)[x]._gsap,t._ptLookup[x]=G={},_f[D.id]&&tr.length&&uc(),F=y===m?x:y.indexOf(w),V&&(P=new V).init(w,O||E,t,F,y)!==!1&&(t._pt=C=new Zn(t._pt,w,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(k){G[k]=C}),P.priority&&(N=1)),!V||O)for(M in E)ri[M]&&(P=Uf(M,E,t,F,w,y))?P.priority&&(N=1):G[M]=C=Of.call(t,w,M,"get",E[M],F,y,0,i.stringFilter);t._op&&t._op[x]&&t.kill(w,t._op[x]),b&&t._pt&&(Qs=t,ke.killTweensOf(w,G,t.globalTime(e)),K=!t.parent,Qs=0),t._pt&&l&&(_f[D.id]=1)}N&&Gf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,f&&e<=0&&v.render(Di,!0,!0)},C1=function(t,e,n,i,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Mf=1,t.vars[e]="+=0",Ff(t,o),Mf=0,l?Io(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=Xe(n)+wn(d.e)),d.b&&(d.b=h.s+wn(d.b))},P1=function(t,e){var n=t[0]?er(t[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return e;r=va({},e);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},I1=function(t,e,n,i){var r=e.ease||i||"power1.inOut",a,o;if(Fn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Co=function(t,e,n,i,r){return We(t)?t.call(e,n,i,r):hn(t)&&~t.indexOf("random(")?ba(t):t},mc=Rf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",W0={};Yn(mc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return W0[s]=1});mc=mc.split(",");Ke=(function(s){x0(t,s);function t(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Ao(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||ke,y=(Fn(n)||v0(n)?Ss(n[0]):"length"in i)?[n]:Ni(n),b,v,T,E,x,M,C,w;if(o._targets=y.length?Cf(y):Io("GSAP target "+n+" not found. https://gsap.com",!li.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,p||f||ac(c)||ac(h)){i=o.vars;var N=i.easeReverse||i.yoyoEase;if(b=o.timeline=new Un({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),b.kill(),b.parent=b._dp=Ls(o),b._start=0,f||ac(c)||ac(h)){if(E=y.length,C=f&&N0(f),os(f))for(x in f)~mc.indexOf(x)&&(w||(w={}),w[x]=f[x]);for(v=0;v<E;v++)T=fc(i,W0),T.stagger=0,N&&(T.easeReverse=N),w&&va(T,w),M=y[v],T.duration=+Co(c,Ls(o),v,M,y),T.delay=(+Co(h,Ls(o),v,M,y)||0)-o._delay,!f&&E===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),b.to(M,T,C?C(v,M,y):0),b._ease=he.none;b.duration()?c=h=0:o.timeline=0}else if(p){Ao(vi(b.vars.defaults,{ease:"none"})),b._ease=Or(p.ease||i.ease||"none");var D=0,V,P,G;if(Fn(p))p.forEach(function(F){return b.to(y,F,">")}),b.duration();else{T={};for(x in p)x==="ease"||x==="easeEach"||I1(x,p[x],T,p.easeEach);for(x in T)for(V=T[x].sort(function(F,O){return F.t-O.t}),D=0,v=0;v<V.length;v++)P=V[v],G={ease:P.e,duration:(P.t-(v?V[v-1].t:0))/100*c},G[x]=P.v,b.to(y,G,D),D+=G.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return u===!0&&!Sf&&(Qs=Ls(o),ke.killTweensOf(y),Qs=0),as(_,Ls(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!p&&o._start===Be(_._time)&&oi(d)&&l1(Ls(o))&&_.data!=="nested")&&(o._tTime=-Te,o.render(Math.max(0,-h)||0)),m&&C0(Ls(o),m),o}var e=t.prototype;return e.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Te&&!h?l:i<Te?0:i,f,u,p,g,m,_,y,b;if(!c)h1(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,b=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,r,a);if(f=Be(d%g),d===l?(p=this._repeat,f=c):(m=Be(d/g),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),_=this._yoyo&&p&1,_&&(f=c-f),m=La(this._tTime,g),f===o&&!a&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==g&&this._initted&&(this._lock=a=1,this.render(Be(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(P0(this,h?i:f,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var v=f<o;if(v!==this._inv){var T=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(v?-1:1)/T:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!m&&(xi(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;b&&b.render(i<0?i:b._dur*b._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&xf(this,i,r,a),xi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&xi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&xf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&nr(this,1),!r&&!(h&&!o)&&(d||o||_)&&(xi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,a,o,l){No||ai.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Ff(this,c),h=this._ease(c/this._dur),C1(this,i,r,a,o,h,c,l)?this.resetTo(i,r,a,o,1):(Lc(this,0),this.parent||A0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Eo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Qs&&Qs.vars.overwrite!==!0)._first||Eo(this),this.parent&&a!==this.timeline.totalDuration()&&Ma(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Ni(i):o,c=this._ptLookup,h=this._pt,d,f,u,p,g,m,_;if((!r||r==="all")&&a1(o,l))return r==="all"&&(this._pt=0),Eo(this);for(d=this._op=this._op||[],r!=="all"&&(hn(r)&&(g={},Yn(r,function(y){return g[y]=1}),r=g),r=P1(o,r)),_=o.length;_--;)if(~l.indexOf(o[_])){f=c[_],r==="all"?(d[_]=r,p=f,u={}):(u=d[_]=d[_]||{},p=r);for(g in p)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&yc(this,m,"_pt"),delete f[g]),u!=="all"&&(u[g]=1)}return this._initted&&!this._pt&&h&&Eo(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Ro(1,arguments)},t.delayedCall=function(i,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,r,a){return Ro(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,a){return ke.killTweensOf(i,r,a)},t})(Oo);vi(Ke.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(s){Ke[s]=function(){var t=new Un,e=yf.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});Bf=function(t,e,n){return t[e]=n},X0=function(t,e,n){return t[e](n)},D1=function(t,e,n,i){return t[e](i.fp,n)},N1=function(t,e,n){return t.setAttribute(e,n)},Mc=function(t,e){return We(t[e])?X0:_c(t[e])&&t.setAttribute?N1:Bf},q0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},O1=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},kf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},zf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},U1=function(t,e,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(t,e,n),r=a},F1=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?yc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},B1=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Gf=function(t){for(var e=t._pt,n,i,r,a;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=r},Zn=(function(){function s(e,n,i,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||q0,this.d=l||this,this.set=c||Bf,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=B1,this.m=n,this.mt=r,this.tween=i},s})();Yn(Rf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Af[s]=1});yi.TweenMax=yi.TweenLite=Ke;yi.TimelineLite=yi.TimelineMax=Un;ke=new Un({sortChildren:!1,defaults:Po,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});li.stringFilter=Df;Ur=[],cc={},k1=[],_0=0,z1=0,df=function(t){return(cc[t]||k1).map(function(e){return e()})},Uo=function(){var t=Date.now(),e=[];t-_0>2&&(df("matchMediaInit"),Ur.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=rs.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),df("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),_0=t,df("matchMedia"))},Y0=(function(){function s(e,n){this.selector=n&&vf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=z1++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){We(n)&&(r=i,i=n,n=We);var a=this,o=function(){var c=Oe,h=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=vf(r)),Oe=a,d=i.apply(a,arguments),We(d)&&a._r.push(d),Oe=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===We?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=Oe;Oe=null,n(this),Oe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Ke&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ke)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Ur.length;a--;)Ur[a].id===this.id&&Ur.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Uo):o.removeEventListener("change",Uo)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),G1=(function(){function s(e){this.contexts=[],this.scope=e,Oe&&Oe.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){os(n)||(n={matches:n});var a=new Y0(0,r||this.scope),o=a.conditions={},l,c,h;Oe&&!a.selector&&(a.selector=Oe.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=rs.matchMedia(n[c]),l&&(Ur.indexOf(a)<0&&Ur.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Uo):l.addEventListener("change",Uo),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),gc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return z0(i)})},timeline:function(t){return new Un(t)},getTweensOf:function(t,e){return ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){hn(t)&&(t=Ni(t)[0]);var r=er(t||{}).get,a=n?w0:E0;return n==="native"&&(n=""),t&&(e?a((ri[e]&&ri[e].get||r)(t,e,n,i)):function(o,l,c){return a((ri[o]&&ri[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Ni(t),t.length>1){var i=t.map(function(h){return Bn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}t=t[0]||{};var a=ri[e],o=er(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var d=new a;ya._pt=0,d.init(t,n?h+n:h,ya,0,[t]),d.render(1,d),ya._pt&&zf(1,ya)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,r=Bn.to(t,vi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Or(t.ease,Po.ease)),f0(Po,t||{})},config:function(t){return f0(li,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ri[o]&&!yi[o]&&Io(e+" effect requires "+o+" plugin.")}),cf[e]=function(o,l,c){return n(Ni(o),vi(l||{},r),c)},a&&(Un.prototype[e]=function(o,l,c){return this.add(cf[e](o,os(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){he[t]=Or(e)},parseEase:function(t,e){return arguments.length?Or(t,e):he},getById:function(t){return ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Un(t),i,r;for(n.smoothChildTiming=oi(t.smoothChildTiming),ke.remove(n),n._dp=0,n._time=n._tTime=ke._time,i=ke._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Ke&&i.vars.onComplete===i._targets[0]))&&as(n,i,i._start-i._delay),i=r;return as(ke,n,0),n},context:function(t,e){return t?new Y0(t,e):Oe},matchMedia:function(t){return new G1(t)},matchMediaRefresh:function(){return Ur.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Uo()},addEventListener:function(t,e){var n=cc[t]||(cc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=cc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:x1,wrapYoyo:y1,distribute:N0,random:U0,snap:O0,normalize:_1,getUnit:wn,clamp:d1,splitColor:G0,toArray:Ni,selector:vf,mapRange:B0,pipe:m1,unitize:g1,interpolate:v1,shuffle:D0},install:M0,effects:cf,ticker:ai,updateRoot:Un.updateRoot,plugins:ri,globalTimeline:ke,core:{PropTween:Zn,globals:S0,Tween:Ke,Timeline:Un,Animation:Oo,getCache:er,_removeLinkedListItem:yc,reverting:function(){return En},context:function(t){return t&&Oe&&(Oe.data.push(t),t._ctx=Oe),Oe},suppressOverwrites:function(t){return Sf=t}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return gc[s]=Ke[s]});ai.add(Un.updateRoot);ya=gc.to({},{duration:0});V1=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},H1=function(t,e){var n=t._targets,i,r,a;for(i in e)for(r=n.length;r--;)a=t._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=V1(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[r],i))},pf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(hn(r)&&(l={},Yn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}H1(o,r)}}}},Bn=gc.registerPlugin({name:"attr",init:function(t,e,n,i,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)En?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},pf("roundProps",Lf),pf("modifiers"),pf("snap",O0))||gc;Ke.version=Un.version=Bn.version="3.15.1";L0=1;bf()&&Sa();W1=he.Power0,X1=he.Power1,q1=he.Power2,Y1=he.Power3,Z1=he.Power4,J1=he.Linear,$1=he.Quad,K1=he.Cubic,j1=he.Quart,Q1=he.Quint,tx=he.Strong,ex=he.Elastic,nx=he.Back,ix=he.SteppedEase,sx=he.Bounce,rx=he.Sine,ax=he.Expo,ox=he.Circ});var Z0,sr,Ea,Zf,Hr,lx,J0,Jf,cx,Ts,Vr,wa,Ta,$0,$f,hx,ux,ls,Wf,fx,dx,px,mx,sm,rm,gx,_x,xx,yx,vx,Lx,ze,ci,Mx,am,Sx,om,lm,Xf,Li,K0,Aa,qf,j0,Q0,cm,hm,ar,rr,tm,bx,or,bs,Tx,em,Ex,wx,Sc,ko,um,fm,nm,Kf,Yf,zo,bc,Hf,Ax,zr,Bo,Gr,dm,Rx,Cx,im,Px,jf,pm=On(()=>{Vf();cx=function(){return typeof window<"u"},Ts={},Vr=180/Math.PI,wa=Math.PI/180,Ta=Math.atan2,$0=1e8,$f=/([A-Z])/g,hx=/(left|right|width|margin|padding|x)/i,ux=/[\s,\(]\S/,ls={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Wf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},fx=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},dx=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},px=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},mx=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},sm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},rm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},gx=function(t,e,n){return t.style[e]=n},_x=function(t,e,n){return t.style.setProperty(e,n)},xx=function(t,e,n){return t._gsap[e]=n},yx=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},vx=function(t,e,n,i,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Lx=function(t,e,n,i,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},ze="transform",ci=ze+"Origin",Mx=function s(t,e){var n=this,i=this.target,r=i.style,a=i._gsap;if(t in Ts&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ls[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=bs(i,o)}):this.tfm[t]=a.x?a[t]:bs(i,t),t===ci&&(this.tfm.zOrigin=a.zOrigin);else return ls.transform.split(",").forEach(function(o){return s.call(n,o,e)});if(this.props.indexOf(ze)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ci,e,"")),t=ze}(r||e)&&this.props.push(t,e,r[t])},am=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Sx=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace($f,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Jf(),(!r||!r.isStart)&&!n[ze]&&(am(n),i.zOrigin&&n[ci]&&(n[ci]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},om=function(t,e){var n={target:t,props:[],revert:Sx,save:Mx};return t._gsap||Bn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Xf=function(t,e){var n=sr.createElementNS?sr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):sr.createElement(t);return n&&n.style?n:sr.createElement(t)},Li=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace($f,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Aa(e)||e,1)||""},K0="O,Moz,ms,Ms,Webkit".split(","),Aa=function(t,e,n){var i=e||Hr,r=i.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(K0[a]+t in r););return a<0?null:(a===3?"ms":a>=0?K0[a]:"")+t},qf=function(){cx()&&window.document&&(Z0=window,sr=Z0.document,Ea=sr.documentElement,Hr=Xf("div")||{style:{}},lx=Xf("div"),ze=Aa(ze),ci=ze+"Origin",Hr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",lm=!!Aa("perspective"),Jf=Bn.core.reverting,Zf=1)},j0=function(t){var e=t.ownerSVGElement,n=Xf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ea.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ea.removeChild(n),r},Q0=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},cm=function(t){var e,n;try{e=t.getBBox()}catch{e=j0(t),n=1}return e&&(e.width||e.height)||n||(e=j0(t)),e&&!e.width&&!e.x&&!e.y?{x:+Q0(t,["x","cx","x1"])||0,y:+Q0(t,["y","cy","y1"])||0,width:0,height:0}:e},hm=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&cm(t))},ar=function(t,e){if(e){var n=t.style,i;e in Ts&&e!==ci&&(e=ze),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace($f,"-$1").toLowerCase())):n.removeAttribute(e)}},rr=function(t,e,n,i,r,a){var o=new Zn(t._pt,e,n,0,1,a?rm:sm);return t._pt=o,o.b=i,o.e=r,t._props.push(n),o},tm={deg:1,rad:1,turn:1},bx={grid:1,flex:1},or=function s(t,e,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Hr.style,l=hx.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",u=i==="%",p,g,m,_;if(i===a||!r||tm[i]||tm[a])return r;if(a!=="px"&&!f&&(r=s(t,e,n,"px")),_=t.getCTM&&hm(t),(u||a==="%")&&(Ts[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],Xe(u?r/p*d:r/100*p);if(o[l?"width":"height"]=d+(f?a:i),g=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===sr||!g.appendChild)&&(g=sr.body),m=g._gsap,m&&u&&m.width&&l&&m.time===ai.time&&!m.uncache)return Xe(r/m.width*d);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,p=t[h],y?t.style[e]=y:ar(t,e)}else(u||a==="%")&&!bx[Li(g,"display")]&&(o.position=Li(t,"position")),g===t&&(o.position="static"),g.appendChild(Hr),p=Hr[h],g.removeChild(Hr),o.position="absolute";return l&&u&&(m=er(g),m.time=ai.time,m.width=g[h]),Xe(f?p*r/d:p&&r?d/p*r:0)},bs=function(t,e,n,i){var r;return Zf||qf(),e in ls&&e!=="transform"&&(e=ls[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ts[e]&&e!=="transform"?(r=zo(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:bc(Li(t,ci))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Sc[e]&&Sc[e](t,e,n)||Li(t,e)||Pf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?or(t,e,r,n)+n:r},Tx=function(t,e,n,i){if(!n||n==="none"){var r=Aa(e,t,1),a=r&&Li(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=Li(t,"borderTopColor"))}var o=new Zn(this._pt,t.style,e,0,1,kf),l=0,c=0,h,d,f,u,p,g,m,_,y,b,v,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Li(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=t.style[e],t.style[e]=i,i=Li(t,e)||i,g?t.style[e]=g:ar(t,e)),h=[n,i],Df(h),n=h[0],i=h[1],f=n.match(Fr)||[],T=i.match(Fr)||[],T.length){for(;d=Fr.exec(i);)m=d[0],y=i.substring(l,d.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=f[c++]||"")&&(u=parseFloat(g)||0,v=g.substr((u+"").length),m.charAt(1)==="="&&(m=Br(u,m)+v),_=parseFloat(m),b=m.substr((_+"").length),l=Fr.lastIndex-b.length,b||(b=b||li.units[e]||v,l===i.length&&(i+=b,o.e+=b)),v!==b&&(u=or(t,e,g,b)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:u,c:_-u,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?rm:sm;return Ef.test(i)&&(o.e=0),this._pt=o,o},em={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ex=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=em[n]||n,e[1]=em[i]||i,e.join(" ")},wx=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Ts[o]&&(l=1,o=o==="transformOrigin"?ci:ze),ar(n,o);l&&(ar(n,ze),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",zo(n,1),a.uncache=1,am(i)))}},Sc={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var a=t._pt=new Zn(t._pt,e,n,0,0,wx);return a.u=i,a.pr=-10,a.tween=r,t._props.push(n),1}}},ko=[1,0,0,1,0,0],um={},fm=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},nm=function(t){var e=Li(t,ze);return fm(e)?ko:e.substr(7).match(Tf).map(Xe)},Kf=function(t,e){var n=t._gsap||er(t),i=t.style,r=nm(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ko:r):(r===ko&&!t.offsetParent&&t!==Ea&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Ea.appendChild(t)),r=nm(t),l?i.display=l:ar(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Ea.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Yf=function(t,e,n,i,r,a){var o=t._gsap,l=r||Kf(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,u=l[0],p=l[1],g=l[2],m=l[3],_=l[4],y=l[5],b=e.split(" "),v=parseFloat(b[0])||0,T=parseFloat(b[1])||0,E,x,M,C;n?l!==ko&&(x=u*m-p*g)&&(M=v*(m/x)+T*(-g/x)+(g*y-m*_)/x,C=v*(-p/x)+T*(u/x)-(u*y-p*_)/x,v=M,T=C):(E=cm(t),v=E.x+(~b[0].indexOf("%")?v/100*E.width:v),T=E.y+(~(b[1]||b[0]).indexOf("%")?T/100*E.height:T)),i||i!==!1&&o.smooth?(_=v-c,y=T-h,o.xOffset=d+(_*u+y*g)-_,o.yOffset=f+(_*p+y*m)-y):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[ci]="0px 0px",a&&(rr(a,o,"xOrigin",c,v),rr(a,o,"yOrigin",h,T),rr(a,o,"xOffset",d,o.xOffset),rr(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+T)},zo=function(t,e){var n=t._gsap||new Nf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Li(t,ci)||"0",h,d,f,u,p,g,m,_,y,b,v,T,E,x,M,C,w,N,D,V,P,G,F,O,K,k,R,$,rt,Ct,Y,lt;return h=d=f=g=m=_=y=b=v=0,u=p=1,n.svg=!!(t.getCTM&&hm(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ze]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ze]!=="none"?l[ze]:"")),i.scale=i.rotate=i.translate="none"),x=Kf(t,n.svg),n.svg&&(n.uncache?(K=t.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),Yf(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,E=n.yOrigin||0,x!==ko&&(N=x[0],D=x[1],V=x[2],P=x[3],h=G=x[4],d=F=x[5],x.length===6?(u=Math.sqrt(N*N+D*D),p=Math.sqrt(P*P+V*V),g=N||D?Ta(D,N)*Vr:0,y=V||P?Ta(V,P)*Vr+g:0,y&&(p*=Math.abs(Math.cos(y*wa))),n.svg&&(h-=T-(T*N+E*V),d-=E-(T*D+E*P))):(lt=x[6],Ct=x[7],R=x[8],$=x[9],rt=x[10],Y=x[11],h=x[12],d=x[13],f=x[14],M=Ta(lt,rt),m=M*Vr,M&&(C=Math.cos(-M),w=Math.sin(-M),O=G*C+R*w,K=F*C+$*w,k=lt*C+rt*w,R=G*-w+R*C,$=F*-w+$*C,rt=lt*-w+rt*C,Y=Ct*-w+Y*C,G=O,F=K,lt=k),M=Ta(-V,rt),_=M*Vr,M&&(C=Math.cos(-M),w=Math.sin(-M),O=N*C-R*w,K=D*C-$*w,k=V*C-rt*w,Y=P*w+Y*C,N=O,D=K,V=k),M=Ta(D,N),g=M*Vr,M&&(C=Math.cos(M),w=Math.sin(M),O=N*C+D*w,K=G*C+F*w,D=D*C-N*w,F=F*C-G*w,N=O,G=K),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),u=Xe(Math.sqrt(N*N+D*D+V*V)),p=Xe(Math.sqrt(F*F+lt*lt)),M=Ta(G,F),y=Math.abs(M)>2e-4?M*Vr:0,v=Y?1/(Y<0?-Y:Y):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!fm(Li(t,ze)),O&&t.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(u*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Xe(u),n.scaleY=Xe(p),n.rotation=Xe(g)+o,n.rotationX=Xe(m)+o,n.rotationY=Xe(_)+o,n.skewX=y+o,n.skewY=b+o,n.transformPerspective=v+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ci]=bc(c)),n.xOffset=n.yOffset=0,n.force3D=li.force3D,n.renderTransform=n.svg?Rx:lm?dm:Ax,n.uncache=0,n},bc=function(t){return(t=t.split(" "))[0]+" "+t[1]},Hf=function(t,e,n){var i=wn(e);return Xe(parseFloat(e)+parseFloat(or(t,"x",n+"px",i)))+i},Ax=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,dm(t,e)},zr="0deg",Bo="0px",Gr=") ",dm=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,y=n.target,b=n.zOrigin,v="",T=_==="auto"&&t&&t!==1||_===!0;if(b&&(d!==zr||h!==zr)){var E=parseFloat(h)*wa,x=Math.sin(E),M=Math.cos(E),C;E=parseFloat(d)*wa,C=Math.cos(E),a=Hf(y,a,x*C*-b),o=Hf(y,o,-Math.sin(E)*-b),l=Hf(y,l,M*C*-b+b)}m!==Bo&&(v+="perspective("+m+Gr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(T||a!==Bo||o!==Bo||l!==Bo)&&(v+=l!==Bo||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Gr),c!==zr&&(v+="rotate("+c+Gr),h!==zr&&(v+="rotateY("+h+Gr),d!==zr&&(v+="rotateX("+d+Gr),(f!==zr||u!==zr)&&(v+="skew("+f+", "+u+Gr),(p!==1||g!==1)&&(v+="scale("+p+", "+g+Gr),y.style[ze]=v||"translate(0, 0)"},Rx=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,y=n.forceCSS,b=parseFloat(a),v=parseFloat(o),T,E,x,M,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=wa,c*=wa,T=Math.cos(l)*d,E=Math.sin(l)*d,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=wa,C=Math.tan(c-h),C=Math.sqrt(1+C*C),x*=C,M*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),T*=C,E*=C)),T=Xe(T),E=Xe(E),x=Xe(x),M=Xe(M)):(T=d,M=f,E=x=0),(b&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(b=or(u,"x",a,"px"),v=or(u,"y",o,"px")),(p||g||m||_)&&(b=Xe(b+p-(p*T+g*x)+m),v=Xe(v+g-(p*E+g*M)+_)),(i||r)&&(C=u.getBBox(),b=Xe(b+i/100*C.width),v=Xe(v+r/100*C.height)),C="matrix("+T+","+E+","+x+","+M+","+b+","+v+")",u.setAttribute("transform",C),y&&(u.style[ze]=C)},Cx=function(t,e,n,i,r){var a=360,o=hn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Vr:1),c=l-i,h=i+c+"deg",d,f;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*$0)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*$0)%a-~~(c/a)*a)),t._pt=f=new Zn(t._pt,e,n,i,c,fx),f.e=h,f.u="deg",t._props.push(n),f},im=function(t,e){for(var n in e)t[n]=e[n];return t},Px=function(t,e,n){var i=im({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,f,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[ze]=e,o=zo(n,1),ar(n,ze),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ze],a[ze]=e,o=zo(n,1),a[ze]=c);for(l in Ts)c=i[l],h=o[l],c!==h&&r.indexOf(l)<0&&(u=wn(c),p=wn(h),d=u!==p?or(n,l,c,p):parseFloat(c),f=parseFloat(h),t._pt=new Zn(t._pt,o,l,d,f-d,Wf),t._pt.u=p||0,t._props.push(l));im(o,i)};Yn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",a=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(o){return t<2?s+o:"border"+o+s});Sc[t>1?"border"+s:s]=function(o,l,c,h,d){var f,u;if(arguments.length<4)return f=a.map(function(p){return bs(o,p,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},a.forEach(function(p,g){return u[p]=f[g]=f[g]||f[(g-1)/2|0]}),o.init(l,u,d)}});jf={name:"css",register:qf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var a=this._props,o=t.style,l=n.vars.startAt,c,h,d,f,u,p,g,m,_,y,b,v,T,E,x,M,C;Zf||qf(),this.styles=this.styles||om(t),M=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(ri[g]&&Uf(g,e,n,i,t,r)))){if(u=typeof h,p=Sc[g],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=ba(h)),p)p(this,t,g,h,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Ms.lastIndex=0,Ms.test(c)||(m=wn(c),_=wn(h),_?m!==_&&(c=or(t,g,c,_)+_):m&&(h+=m)),this.add(o,"setProperty",c,h,i,r,0,0,g),a.push(g),M.push(g,0,o[g]);else if(u!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,r):l[g],hn(c)&&~c.indexOf("random(")&&(c=ba(c)),wn(c+"")||c==="auto"||(c+=li.units[g]||wn(bs(t,g))||""),(c+"").charAt(1)==="="&&(c=bs(t,g))):c=bs(t,g),f=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),g in ls&&(g==="autoAlpha"&&(f===1&&bs(t,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),rr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=ls[g],~g.indexOf(",")&&(g=g.split(",")[0]))),b=g in Ts,b){if(this.styles.save(g),C=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=Li(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=h,h=Li(t,"perspective"),w?t.style.perspective=w:ar(t,"perspective")}d=parseFloat(h)}if(v||(T=t._gsap,T.renderTransform&&!e.parseTransform||zo(t,e.parseTransform),E=e.smoothOrigin!==!1&&T.smooth,v=this._pt=new Zn(this._pt,o,ze,0,1,T.renderTransform,T,0,-1),v.dep=1),g==="scale")this._pt=new Zn(this._pt,T,"scaleY",T.scaleY,(y?Br(T.scaleY,y+d):d)-T.scaleY||0,Wf),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(ci,0,o[ci]),h=Ex(h),T.svg?Yf(t,h,0,E,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==T.zOrigin&&rr(this,T,"zOrigin",T.zOrigin,_),rr(this,o,g,bc(c),bc(h)));continue}else if(g==="svgOrigin"){Yf(t,h,1,E,0,this);continue}else if(g in um){Cx(this,T,g,f,y?Br(f,y+h):h);continue}else if(g==="smoothOrigin"){rr(this,T,"smooth",T.smooth,h);continue}else if(g==="force3D"){T[g]=h;continue}else if(g==="transform"){Px(this,h,t);continue}}else g in o||(g=Aa(g)||g);if(b||(d||d===0)&&(f||f===0)&&!ux.test(h)&&g in o)m=(c+"").substr((f+"").length),d||(d=0),_=wn(h)||(g in li.units?li.units[g]:m),m!==_&&(f=or(t,g,c,_)),this._pt=new Zn(this._pt,b?T:o,g,f,(y?Br(f,y+d):d)-f,!b&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?mx:Wf),this._pt.u=_||0,b&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=px):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=dx);else if(g in o)Tx.call(this,t,g,c,y?y+h:h);else if(g in t)this.add(t,g,c||t[g],y?y+h:h,i,r);else if(g!=="parseTransform"){xc(g,h);continue}b||(g in o?M.push(g,0,o[g]):typeof t[g]=="function"?M.push(g,2,t[g]()):M.push(g,1,c||t[g])),a.push(g)}}x&&Gf(this)},render:function(t,e){if(e.tween._time||!Jf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:bs,aliases:ls,getSetter:function(t,e,n){var i=ls[e];return i&&i.indexOf(",")<0&&(e=i),e in Ts&&e!==ci&&(t._gsap.x||bs(t,"x"))?n&&J0===n?e==="scale"?yx:xx:(J0=n||{})&&(e==="scale"?vx:Lx):t.style&&!_c(t.style[e])?gx:~e.indexOf("-")?_x:Mc(t,e)},core:{_removeProperty:ar,_getMatrix:Kf}};Bn.utils.checkPrefix=Aa;Bn.core.getStyleSaver=om;(function(s,t,e,n){var i=Yn(s+","+t+","+e,function(r){Ts[r]=1});Yn(t,function(r){li.units[r]="deg",um[r]=1}),ls[i[13]]=s+","+t,Yn(n,function(r){var a=r.split(":");ls[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){li.units[s]="px"});Bn.registerPlugin(jf)});var qe,T2,Tc=On(()=>{Vf();pm();qe=Bn.registerPlugin(jf)||Bn,T2=qe.core.Tween});function mm(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Ix(s,t,e){return t&&mm(s.prototype,t),e&&mm(s,e),s}var An,Ac,Dx,hi,lr,cr,Ca,_m,Wr,Pa,xm,Es,qi,ym,vm,Lm,Ra,Qt,Yi,Vo,Qf,Nx,As,Ho,$n,Jn,Ec,wc,td,Rc,kn,sn,Kn,Ox,ws,Cc,Go,gm,Mm,Sm,Ye,bm=On(()=>{vm=function(){return An||typeof window<"u"&&(An=window.gsap)&&An.registerPlugin&&An},Lm=1,Ra=[],Qt=[],Yi=[],Vo=Date.now,Qf=function(t,e){return e},Nx=function(){var t=Pa.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Qt),i.push.apply(i,Yi),Qt=n,Yi=i,Qf=function(a,o){return e[a](o)}},As=function(t,e){return~Yi.indexOf(t)&&Yi[Yi.indexOf(t)+1][e]},Ho=function(t){return!!~xm.indexOf(t)},$n=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},Jn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ec="scrollLeft",wc="scrollTop",td=function(){return Es&&Es.isPressed||Qt.cache++},Rc=function(t,e){var n=function i(r){if(r||r===0){Lm&&hi.history.scrollRestoration!=="manual"&&(hi.history.scrollRestoration="manual");var a=Es&&Es.isPressed;r=i.v=Math.round(r)||(Es&&Es.iOS?1:0),t(r),i.cacheID=Qt.cache,a&&Qf("ss",r)}else(e||Qt.cache!==i.cacheID||Qf("ref"))&&(i.cacheID=Qt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},kn={s:Ec,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Rc(function(s){return arguments.length?hi.scrollTo(s,sn.sc()):hi.pageXOffset||lr[Ec]||cr[Ec]||Ca[Ec]||0})},sn={s:wc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:kn,sc:Rc(function(s){return arguments.length?hi.scrollTo(kn.sc(),s):hi.pageYOffset||lr[wc]||cr[wc]||Ca[wc]||0})},Kn=function(t,e){return(e&&e._ctx&&e._ctx.selector||An.utils.toArray)(t)[0]||(typeof t=="string"&&An.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ox=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},ws=function(t,e){var n=e.s,i=e.sc;Ho(t)&&(t=lr.scrollingElement||cr);var r=Qt.indexOf(t),a=i===sn.sc?1:2;!~r&&(r=Qt.push(t)-1),Qt[r+a]||$n(t,"scroll",td);var o=Qt[r+a],l=o||(Qt[r+a]=Rc(As(t,n),!0)||(Ho(t)?i:Rc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=An.getProperty(t,"scrollBehavior")==="smooth"),l},Cc=function(t,e,n){var i=t,r=t,a=Vo(),o=a,l=e||50,c=Math.max(500,l*3),h=function(p,g){var m=Vo();g||m-a>l?(r=i,i=p,o=a,a=m):n?i+=p:i=r+(p-r)/(m-o)*(a-o)},d=function(){r=i=n?0:i,o=a=0},f=function(p){var g=o,m=r,_=Vo();return(p||p===0)&&p!==i&&h(p),a===o||_-o>c?0:(i+(n?m:-m))/((n?_:a)-g)*1e3};return{update:h,reset:d,getVelocity:f}},Go=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},gm=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Mm=function(){Pa=An.core.globals().ScrollTrigger,Pa&&Pa.core&&Nx()},Sm=function(t){return An=t||vm(),!Ac&&An&&typeof document<"u"&&document.body&&(hi=window,lr=document,cr=lr.documentElement,Ca=lr.body,xm=[hi,lr,cr,Ca],Dx=An.utils.clamp,ym=An.core.context||function(){},Wr="onpointerenter"in Ca?"pointer":"mouse",_m=Ye.isTouch=hi.matchMedia&&hi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in hi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,qi=Ye.eventTypes=("ontouchstart"in cr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in cr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Lm=0},500),Ac=1),Pa||Mm(),Ac};kn.op=sn;Qt.cache=0;Ye=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Ac||Sm(An)||console.warn("Please gsap.registerPlugin(Observer)"),Pa||Mm();var i=n.tolerance,r=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,y=n.onDrag,b=n.onPress,v=n.onRelease,T=n.onRight,E=n.onLeft,x=n.onUp,M=n.onDown,C=n.onChangeX,w=n.onChangeY,N=n.onChange,D=n.onToggleX,V=n.onToggleY,P=n.onHover,G=n.onHoverEnd,F=n.onMove,O=n.ignoreCheck,K=n.isNormalizer,k=n.onGestureStart,R=n.onGestureEnd,$=n.onWheel,rt=n.onEnable,Ct=n.onDisable,Y=n.onClick,lt=n.scrollSpeed,yt=n.capture,Tt=n.allowClicks,at=n.lockAxis,Nt=n.onLockAxis;this.target=o=Kn(o)||cr,this.vars=n,u&&(u=An.utils.toArray(u)),i=i||1e-9,r=r||0,p=p||1,lt=lt||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(hi.getComputedStyle(Ca).lineHeight)||22);var ue,Pt,St,bt,Et,jt,Wt,Z=this,se=0,Qe=0,Ee=n.passive||!h&&n.passive!==!1,ce=ws(o,kn),Ge=ws(o,sn),$e=ce(),B=Ge(),me=~a.indexOf("touch")&&!~a.indexOf("pointer")&&qi[0]==="pointerdown",fe=Ho(o),Xt=o.ownerDocument||lr,pt=[0,0,0],pe=[0,0,0],Ft=0,Gt=function(){return Ft=Vo()},A=function(_t,st){return(Z.event=_t)&&u&&Ox(_t.target,u)||st&&me&&_t.pointerType!=="touch"||O&&O(_t,st)},L=function(){Z._vx.reset(),Z._vy.reset(),Pt.pause(),d&&d(Z)},W=function(){var _t=Z.deltaX=gm(pt),st=Z.deltaY=gm(pe),et=Math.abs(_t)>=i,vt=Math.abs(st)>=i;N&&(et||vt)&&N(Z,_t,st,pt,pe),et&&(T&&Z.deltaX>0&&T(Z),E&&Z.deltaX<0&&E(Z),C&&C(Z),D&&Z.deltaX<0!=se<0&&D(Z),se=Z.deltaX,pt[0]=pt[1]=pt[2]=0),vt&&(M&&Z.deltaY>0&&M(Z),x&&Z.deltaY<0&&x(Z),w&&w(Z),V&&Z.deltaY<0!=Qe<0&&V(Z),Qe=Z.deltaY,pe[0]=pe[1]=pe[2]=0),(bt||St)&&(F&&F(Z),St&&(m&&St===1&&m(Z),y&&y(Z),St=0),bt=!1),jt&&!(jt=!1)&&Nt&&Nt(Z),Et&&($(Z),Et=!1),ue=0},ot=function(_t,st,et){pt[et]+=_t,pe[et]+=st,Z._vx.update(_t),Z._vy.update(st),c?ue||(ue=requestAnimationFrame(W)):W()},it=function(_t,st){at&&!Wt&&(Z.axis=Wt=Math.abs(_t)>Math.abs(st)?"x":"y",jt=!0),Wt!=="y"&&(pt[2]+=_t,Z._vx.update(_t,!0)),Wt!=="x"&&(pe[2]+=st,Z._vy.update(st,!0)),c?ue||(ue=requestAnimationFrame(W)):W()},dt=function(_t){if(!A(_t,1)){_t=Go(_t,h);var st=_t.clientX,et=_t.clientY,vt=st-Z.x,nt=et-Z.y,At=Z.isDragging;Z.x=st,Z.y=et,(At||(vt||nt)&&(Math.abs(Z.startX-st)>=r||Math.abs(Z.startY-et)>=r))&&(St||(St=At?2:1),At||(Z.isDragging=!0),it(vt,nt))}},xt=Z.onPress=function(ct){A(ct,1)||ct&&ct.button||(Z.axis=Wt=null,Pt.pause(),Z.isPressed=!0,ct=Go(ct),se=Qe=0,Z.startX=Z.x=ct.clientX,Z.startY=Z.y=ct.clientY,Z._vx.reset(),Z._vy.reset(),$n(K?o:Xt,qi[1],dt,Ee,!0),Z.deltaX=Z.deltaY=0,b&&b(Z))},X=Z.onRelease=function(ct){if(!A(ct,1)){Jn(K?o:Xt,qi[1],dt,!0);var _t=!isNaN(Z.y-Z.startY),st=Z.isDragging,et=st&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),vt=Go(ct);!et&&_t&&(Z._vx.reset(),Z._vy.reset(),h&&Tt&&An.delayedCall(.08,function(){if(Vo()-Ft>300&&!ct.defaultPrevented){if(ct.target.click)ct.target.click();else if(Xt.createEvent){var nt=Xt.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,hi,1,vt.screenX,vt.screenY,vt.clientX,vt.clientY,!1,!1,!1,!1,0,null),ct.target.dispatchEvent(nt)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,d&&st&&!K&&Pt.restart(!0),St&&W(),_&&st&&_(Z),v&&v(Z,et)}},tt=function(_t){return _t.touches&&_t.touches.length>1&&(Z.isGesturing=!0)&&k(_t,Z.isDragging)},ut=function(){return(Z.isGesturing=!1)||R(Z)},I=function(_t){if(!A(_t)){var st=ce(),et=Ge();ot((st-$e)*lt,(et-B)*lt,1),$e=st,B=et,d&&Pt.restart(!0)}},Q=function(_t){if(!A(_t)){_t=Go(_t,h),$&&(Et=!0);var st=(_t.deltaMode===1?l:_t.deltaMode===2?hi.innerHeight:1)*p;ot(_t.deltaX*st,_t.deltaY*st,0),d&&!K&&Pt.restart(!0)}},j=function(_t){if(!A(_t)){var st=_t.clientX,et=_t.clientY,vt=st-Z.x,nt=et-Z.y;Z.x=st,Z.y=et,bt=!0,d&&Pt.restart(!0),(vt||nt)&&it(vt,nt)}},mt=function(_t){Z.event=_t,P(Z)},ht=function(_t){Z.event=_t,G(Z)},gt=function(_t){return A(_t)||Go(_t,h)&&Y(Z)};Pt=Z._dc=An.delayedCall(f||.25,L).pause(),Z.deltaX=Z.deltaY=0,Z._vx=Cc(0,50,!0),Z._vy=Cc(0,50,!0),Z.scrollX=ce,Z.scrollY=Ge,Z.isDragging=Z.isGesturing=Z.isPressed=!1,ym(this),Z.enable=function(ct){return Z.isEnabled||($n(fe?Xt:o,"scroll",td),a.indexOf("scroll")>=0&&$n(fe?Xt:o,"scroll",I,Ee,yt),a.indexOf("wheel")>=0&&$n(o,"wheel",Q,Ee,yt),(a.indexOf("touch")>=0&&_m||a.indexOf("pointer")>=0)&&($n(o,qi[0],xt,Ee,yt),$n(Xt,qi[2],X),$n(Xt,qi[3],X),Tt&&$n(o,"click",Gt,!0,!0),Y&&$n(o,"click",gt),k&&$n(Xt,"gesturestart",tt),R&&$n(Xt,"gestureend",ut),P&&$n(o,Wr+"enter",mt),G&&$n(o,Wr+"leave",ht),F&&$n(o,Wr+"move",j)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=bt=St=!1,Z._vx.reset(),Z._vy.reset(),$e=ce(),B=Ge(),ct&&ct.type&&xt(ct),rt&&rt(Z)),Z},Z.disable=function(){Z.isEnabled&&(Ra.filter(function(ct){return ct!==Z&&Ho(ct.target)}).length||Jn(fe?Xt:o,"scroll",td),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),Jn(K?o:Xt,qi[1],dt,!0)),Jn(fe?Xt:o,"scroll",I,yt),Jn(o,"wheel",Q,yt),Jn(o,qi[0],xt,yt),Jn(Xt,qi[2],X),Jn(Xt,qi[3],X),Jn(o,"click",Gt,!0),Jn(o,"click",gt),Jn(Xt,"gesturestart",tt),Jn(Xt,"gestureend",ut),Jn(o,Wr+"enter",mt),Jn(o,Wr+"leave",ht),Jn(o,Wr+"move",j),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Ct&&Ct(Z))},Z.kill=Z.revert=function(){Z.disable();var ct=Ra.indexOf(Z);ct>=0&&Ra.splice(ct,1),Es===Z&&(Es=0)},Ra.push(Z),K&&Ho(o)&&(Es=Z),Z.enable(g)},Ix(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Ye.version="3.15.1";Ye.create=function(s){return new Ye(s)};Ye.register=Sm;Ye.getAll=function(){return Ra.slice()};Ye.getById=function(s){return Ra.filter(function(t){return t.vars.id===s})[0]};vm()&&An.registerPlugin(Ye)});var It,Oa,ne,Se,bi,ve,pd,qc,nl,$o,Xo,Pc,zn,Jc,od,Qn,Tm,Em,Ua,Vm,ed,Hm,jn,ld,Wm,Xm,hr,cd,md,Fa,gd,ur,hd,nd,Ic,Gn,id,Fi,qo,wm,Am,Ux,Rm,Cm,cs,Yo,qm,Ym,$r,Zm,Jm,Fx,Bx,hs,Dc,Si,Vn,Zo,Xr,Wo,Ia,Da,$m,Km,_d,xd,Yr,Zr,Ko,jo,Qo,tl,rn,Oi,ka,yd,un,Ui,kx,Pm,Rs,Yc,jm,zx,vd,Gx,Nc,vn,yn,Oc,Im,Uc,Zc,Gc,Fc,Vc,ee,ud,il,Dm,Na,sd,Jo,Kr,Vx,Qm,jr,Mi,tg,eg,Ld,ng,ti,Jr,Nm,Hx,ig,Om,qr,fd,Hc,el,Cs,dd,Wc,Wx,rd,Xx,Ba,Bc,qx,Xc,Um,Yx,Fm,sg,kc,Bm,$t,km,ad,zc,Zx,rg,Jx,zm,Gm,$x,ag=On(()=>{bm();Ic=1,Gn=Date.now,id=Gn(),Fi=0,qo=0,wm=function(t,e,n){var i=Si(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Am=function(t,e){return e&&(!Si(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Ux=function s(){return qo&&requestAnimationFrame(s)},Rm=function(){return Jc=1},Cm=function(){return Jc=0},cs=function(t){return t},Yo=function(t){return Math.round(t*1e5)/1e5||0},qm=function(){return typeof window<"u"},Ym=function(){return It||qm()&&(It=window.gsap)&&It.registerPlugin&&It},$r=function(t){return!!~pd.indexOf(t)},Zm=function(t){return(t==="Height"?gd:ne["inner"+t])||bi["client"+t]||ve["client"+t]},Jm=function(t){return As(t,"getBoundingClientRect")||($r(t)?function(){return Xc.width=ne.innerWidth,Xc.height=gd,Xc}:function(){return Rs(t)})},Fx=function(t,e,n){var i=n.d,r=n.d2,a=n.a;return(a=As(t,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(e?Zm(r):t["client"+r])||0}},Bx=function(t,e){return!e||~Yi.indexOf(t)?Jm(t):function(){return Xc}},hs=function(t,e){var n=e.s,i=e.d2,r=e.d,a=e.a;return Math.max(0,(n="scroll"+i)&&(a=As(t,n))?a()-Jm(t)()[r]:$r(t)?(bi[n]||ve[n])-Zm(i):t[n]-t["offset"+i])},Dc=function(t,e){for(var n=0;n<Ua.length;n+=3)(!e||~e.indexOf(Ua[n+1]))&&t(Ua[n],Ua[n+1],Ua[n+2])},Si=function(t){return typeof t=="string"},Vn=function(t){return typeof t=="function"},Zo=function(t){return typeof t=="number"},Xr=function(t){return typeof t=="object"},Wo=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Ia=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Da=Math.abs,$m="left",Km="top",_d="right",xd="bottom",Yr="width",Zr="height",Ko="Right",jo="Left",Qo="Top",tl="Bottom",rn="padding",Oi="margin",ka="Width",yd="Height",un="px",Ui=function(t){return ne.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},kx=function(t){var e=Ui(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Pm=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Rs=function(t,e){var n=e&&Ui(t)[od]!=="matrix(1, 0, 0, 1, 0, 0)"&&It.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Yc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},jm=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},zx=function(t){return function(e){return It.utils.snap(jm(t),e)}},vd=function(t){var e=It.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,a){a===void 0&&(a=.001);var o;if(!r)return e(i);if(r>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,r,a){a===void 0&&(a=.001);var o=e(i);return!r||Math.abs(o-i)<a||o-i<0==r<0?o:e(r<0?i-t:i+t)}},Gx=function(t){return function(e,n){return vd(jm(t))(e,n.direction)}},Nc=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},vn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Oc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Im={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Uc={toggleActions:"play",anticipatePin:0},Zc={top:0,left:0,center:.5,bottom:1,right:1},Gc=function(t,e){if(Si(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Zc?Zc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Fc=function(t,e,n,i,r,a,o,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,p=Se.createElement("div"),g=$r(n)||As(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,_=g?ve:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,b=y?c:h,v="border-color:"+b+";font-size:"+d+";color:"+b+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(v+=(i===sn?_d:xd)+":"+(a+parseFloat(f))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=v,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],Vc(p,0,i,y),p},Vc=function(t,e,n,i){var r={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+a+ka]=1,r["border"+o+ka]=0,r[n.p]=e+"px",It.set(t,r)},ee=[],ud={},Dm=function(){return Gn()-Fi>34&&(il||(il=requestAnimationFrame(Cs)))},Na=function(){(!jn||!jn.isPressed||jn.startX>ve.clientWidth)&&(Qt.cache++,jn?il||(il=requestAnimationFrame(Cs)):Cs(),Fi||jr("scrollStart"),Fi=Gn())},sd=function(){Xm=ne.innerWidth,Wm=ne.innerHeight},Jo=function(t){Qt.cache++,(t===!0||!zn&&!Hm&&!Se.fullscreenElement&&!Se.webkitFullscreenElement&&(!ld||Xm!==ne.innerWidth||Math.abs(ne.innerHeight-Wm)>ne.innerHeight*.25))&&qc.restart(!0)},Kr={},Vx=[],Qm=function s(){return yn($t,"scrollEnd",s)||qr(!0)},jr=function(t){return Kr[t]&&Kr[t].map(function(e){return e()})||Vx},Mi=[],tg=function(t){for(var e=0;e<Mi.length;e+=5)(!t||Mi[e+4]&&Mi[e+4].query===t)&&(Mi[e].style.cssText=Mi[e+1],Mi[e].getBBox&&Mi[e].setAttribute("transform",Mi[e+2]||""),Mi[e+3].uncache=1)},eg=function(){Qt.cache++,Qt.forEach(function(t){return Vn(t)&&(t.rec=t())})},Ld=function(t,e){var n;for(Qn=0;Qn<ee.length;Qn++)n=ee[Qn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));ur=!0,e&&tg(e),e||jr("revert")},ng=function(t,e){Qt.cache++,(e||!ti)&&Qt.forEach(function(n){return Vn(n)&&n.cacheID++&&(n.rec=0)}),Si(t)&&(md=t,ne.history.scrollRestoration!==t&&(ne.history.scrollRestoration=t))},Jr=0,Hx=function(){if(Nm!==Jr){var t=Nm=Jr;requestAnimationFrame(function(){return t===Jr&&qr(!0)})}},ig=function(){ve.appendChild(Fa),gd=!jn&&Fa.offsetHeight||ne.innerHeight,ve.removeChild(Fa)},Om=function(t){return nl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},qr=function(t,e){if(bi=Se.documentElement,ve=Se.body,pd=[ne,Se,bi,ve],Fi&&!t&&!ur){vn($t,"scrollEnd",Qm);return}ig(),ti=$t.isRefreshing=!0,ur||eg();var n=jr("refreshInit");Vm&&$t.sort(),e||Ld(),Qt.forEach(function(i){Vn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ee.slice(0).forEach(function(i){return i.refresh()}),ur=!1,ee.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-a),i.refresh()}}),hd=1,Om(!0),ee.forEach(function(i){var r=hs(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>r,o=i._startClamp&&i.start>=r;(a||o)&&i.setPositions(o?r-1:i.start,a?Math.max(o?r:i.start+1,r):i.end,!0)}),Om(!1),hd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Qt.forEach(function(i){Vn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),ng(md,1),qc.pause(),Jr++,ti=2,Cs(2),ee.forEach(function(i){return Vn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ti=$t.isRefreshing=!1,jr("refresh")},fd=0,Hc=1,Cs=function(t){if(t===2||!ti&&!ur){$t.isUpdating=!0,el&&el.update(0);var e=ee.length,n=Gn(),i=n-id>=50,r=e&&ee[0].scroll();if(Hc=fd>r?-1:1,ti||(fd=r),i&&(Fi&&!Jc&&n-Fi>200&&(Fi=0,jr("scrollEnd")),Xo=id,id=n),Hc<0){for(Qn=e;Qn-- >0;)ee[Qn]&&ee[Qn].update(0,i);Hc=1}else for(Qn=0;Qn<e;Qn++)ee[Qn]&&ee[Qn].update(0,i);$t.isUpdating=!1}il=0},dd=[$m,Km,xd,_d,Oi+tl,Oi+Ko,Oi+Qo,Oi+jo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Wc=dd.concat([Yr,Zr,"boxSizing","max"+ka,"max"+yd,"position",Oi,rn,rn+Qo,rn+Ko,rn+tl,rn+jo]),Wx=function(t,e,n){Ba(n);var i=t._gsap;if(i.spacerIsNative)Ba(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},rd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=dd.length,a=e.style,o=t.style,l;r--;)l=dd[r],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[xd]=o[_d]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Yr]=Yc(t,kn)+un,a[Zr]=Yc(t,sn)+un,a[rn]=o[Oi]=o[Km]=o[$m]="0",Ba(i),o[Yr]=o["max"+ka]=n[Yr],o[Zr]=o["max"+yd]=n[Zr],o[rn]=n[rn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Xx=/([A-Z])/g,Ba=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,a;for((t.t._gsap||It.core.getCache(t.t)).uncache=1;i<n;i+=2)a=t[i+1],r=t[i],a?e[r]=a:e[r]&&e.removeProperty(r.replace(Xx,"-$1").toLowerCase())}},Bc=function(t){for(var e=Wc.length,n=t.style,i=[],r=0;r<e;r++)i.push(Wc[r],n[Wc[r]]);return i.t=t,i},qx=function(t,e,n){for(var i=[],r=t.length,a=n?8:0,o;a<r;a+=2)o=t[a],i.push(o,o in e?e[o]:t[a+1]);return i.t=t.t,i},Xc={left:0,top:0},Um=function(t,e,n,i,r,a,o,l,c,h,d,f,u,p){Vn(t)&&(t=t(l)),Si(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Gc("0"+t.substr(3),n):0));var g=u?u.time():0,m,_,y;if(u&&u.seek(0),isNaN(t)||(t=+t),Zo(t))u&&(t=It.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),o&&Vc(o,n,i,!0);else{Vn(e)&&(e=e(l));var b=(t||"0").split(" "),v,T,E,x;y=Kn(e,l)||ve,v=Rs(y)||{},(!v||!v.left&&!v.top)&&Ui(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Rs(y),x?y.style.display=x:y.style.removeProperty("display")),T=Gc(b[0],v[i.d]),E=Gc(b[1]||"0",n),t=v[i.p]-c[i.p]-h+T+r-E,o&&Vc(o,E,i,n-E<20||o._isStart&&E>20),n-=n-E}if(p&&(l[p]=t||-.001,t<0&&(t=0)),a){var M=t+n,C=a._isStart;m="scroll"+i.d2,Vc(a,M,i,C&&M>20||!C&&(d?Math.max(ve[m],bi[m]):a.parentNode[m])<=M+1),d&&(c=Rs(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+un))}return u&&y&&(m=Rs(y),u.seek(f),_=Rs(y),u._caScrollDist=m[i.p]-_[i.p],t=t/u._caScrollDist*f),u&&u.seek(g),u?t:Math.round(t)},Yx=/(webkit|moz|length|cssText|inset)/i,Fm=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,a,o;if(e===ve){t._stOrig=r.cssText,o=Ui(t);for(a in o)!+a&&!Yx.test(a)&&o[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=o[a]);r.top=n,r.left=i}else r.cssText=t._stOrig;It.core.getCache(t).uncache=1,e.appendChild(t)}},sg=function(t,e,n){var i=e,r=i;return function(a){var o=Math.round(t());return o!==i&&o!==r&&Math.abs(o-i)>3&&Math.abs(o-r)>3&&(a=o,n&&n()),r=i,i=Math.round(a),i}},kc=function(t,e,n){var i={};i[e.p]="+="+n,It.set(t,i)},Bm=function(t,e){var n=ws(t,e),i="_scroll"+e.p2,r=function a(o,l,c,h,d){var f=a.tween,u=l.onComplete,p={};c=c||n();var g=sg(n,c,function(){f.kill(),a.tween=0});return d=h&&d||0,h=h||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){Qt.cache++,a.tween&&Cs()},l.onComplete=function(){a.tween=0,u&&u.call(f)},f=a.tween=It.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},vn(t,"wheel",n.wheelHandler),$t.isTouch&&vn(t,"touchmove",n.wheelHandler),r},$t=(function(){function s(e,n){Oa||s.register(It)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),cd(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!qo){this.update=this.refresh=this.kill=cs;return}n=Pm(Si(n)||Zo(n)||n.nodeType?{trigger:n}:n,Uc);var r=n,a=r.onUpdate,o=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,p=r.pinSpacing,g=r.invalidateOnRefresh,m=r.anticipatePin,_=r.onScrubComplete,y=r.onSnapComplete,b=r.once,v=r.snap,T=r.pinReparent,E=r.pinSpacer,x=r.containerAnimation,M=r.fastScrollEnd,C=r.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?kn:sn,N=!d&&d!==0,D=Kn(n.scroller||ne),V=It.core.getCache(D),P=$r(D),G=("pinType"in n?n.pinType:As(D,"pinType")||P&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=N&&n.toggleActions.split(" "),K="markers"in n?n.markers:Uc.markers,k=P?0:parseFloat(Ui(D)["border"+w.p2+ka])||0,R=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(R)},rt=Fx(D,P,w),Ct=Bx(D,P),Y=0,lt=0,yt=0,Tt=ws(D,w),at,Nt,ue,Pt,St,bt,Et,jt,Wt,Z,se,Qe,Ee,ce,Ge,$e,B,me,fe,Xt,pt,pe,Ft,Gt,A,L,W,ot,it,dt,xt,X,tt,ut,I,Q,j,mt,ht;if(R._startClamp=R._endClamp=!1,R._dir=w,m*=45,R.scroller=D,R.scroll=x?x.time.bind(x):Tt,Pt=Tt(),ur&&Tt.rec==null&&(Tt.rec=Pt),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(Vm=1,n.refreshPriority===-9999&&(el=R)),V.tweenScroll=V.tweenScroll||{top:Bm(D,sn),left:Bm(D,kn)},R.tweenTo=at=V.tweenScroll[w.p],R.scrubDuration=function(et){tt=Zo(et)&&et,tt?X?X.duration(et):X=It.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:tt,paused:!0,onComplete:function(){return _&&_(R)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(d),dt=0,l||(l=i.vars.id)),v&&((!Xr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in ve.style&&It.set(P?[ve,bi]:D,{scrollBehavior:"auto"}),Qt.forEach(function(et){return Vn(et)&&et.target===(P?Se.scrollingElement||bi:D)&&(et.smooth=!1)}),ue=Vn(v.snapTo)?v.snapTo:v.snapTo==="labels"?zx(i):v.snapTo==="labelsDirectional"?Gx(i):v.directional!==!1?function(et,vt){return vd(v.snapTo)(et,Gn()-lt<500?0:vt.direction)}:It.utils.snap(v.snapTo),ut=v.duration||{min:.1,max:2},ut=Xr(ut)?$o(ut.min,ut.max):$o(ut,ut),I=It.delayedCall(v.delay||tt/2||.1,function(){var et=Tt(),vt=Gn()-lt<500,nt=at.tween;if((vt||Math.abs(R.getVelocity())<10)&&!nt&&!Jc&&Y!==et){var At=(et-bt)/ce,re=i&&!N?i.totalProgress():At,Zt=vt?0:(re-xt)/(Gn()-Xo)*1e3||0,De=It.utils.clamp(-At,1-At,Da(Zt/2)*Zt/.185),tn=At+(v.inertia===!1?0:De),Ne,we,ye=v,on=ye.onStart,Ae=ye.onInterrupt,In=ye.onComplete;if(Ne=ue(tn,R),Zo(Ne)||(Ne=tn),we=Math.max(0,Math.round(bt+Ne*ce)),et<=Et&&et>=bt&&we!==et){if(nt&&!nt._initted&&nt.data<=Da(we-et))return;v.inertia===!1&&(De=Ne-At),at(we,{duration:ut(Da(Math.max(Da(tn-re),Da(Ne-re))*.185/Zt/.05||0)),ease:v.ease||"power3",data:Da(we-et),onInterrupt:function(){return I.restart(!0)&&Ae&&Ia(R,Ae)},onComplete:function(){R.update(),Y=Tt(),i&&!N&&(X?X.resetTo("totalProgress",Ne,i._tTime/i._tDur):i.progress(Ne)),dt=xt=i&&!N?i.totalProgress():R.progress,y&&y(R),In&&Ia(R,In)}},et,De*ce,we-et-De*ce),on&&Ia(R,on,at.tween)}}else R.isActive&&Y!==et&&I.restart(!0)}).pause()),l&&(ud[l]=R),f=R.trigger=Kn(f||u!==!0&&u),ht=f&&f._gsap&&f._gsap.stRevert,ht&&(ht=ht(R)),u=u===!0?f:Kn(u),Si(o)&&(o={targets:f,className:o}),u&&(p===!1||p===Oi||(p=!p&&u.parentNode&&u.parentNode.style&&Ui(u.parentNode).display==="flex"?!1:rn),R.pin=u,Nt=It.core.getCache(u),Nt.spacer?Ge=Nt.pinState:(E&&(E=Kn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Nt.spacerIsNative=!!E,E&&(Nt.spacerState=Bc(E))),Nt.spacer=me=E||Se.createElement("div"),me.classList.add("pin-spacer"),l&&me.classList.add("pin-spacer-"+l),Nt.pinState=Ge=Bc(u)),n.force3D!==!1&&It.set(u,{force3D:!0}),R.spacer=me=Nt.spacer,it=Ui(u),Gt=it[p+w.os2],Xt=It.getProperty(u),pt=It.quickSetter(u,w.a,un),rd(u,me,it),B=Bc(u)),K){Qe=Xr(K)?Pm(K,Im):Im,Z=Fc("scroller-start",l,D,w,Qe,0),se=Fc("scroller-end",l,D,w,Qe,0,Z),fe=Z["offset"+w.op.d2];var gt=Kn(As(D,"content")||D);jt=this.markerStart=Fc("start",l,gt,w,Qe,fe,0,x),Wt=this.markerEnd=Fc("end",l,gt,w,Qe,fe,0,x),x&&(mt=It.quickSetter([jt,Wt],w.a,un)),!G&&!(Yi.length&&As(D,"fixedMarkers")===!0)&&(kx(P?ve:D),It.set([Z,se],{force3D:!0}),L=It.quickSetter(Z,w.a,un),ot=It.quickSetter(se,w.a,un))}if(x){var ct=x.vars.onUpdate,_t=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){R.update(0,0,1),ct&&ct.apply(x,_t||[])})}if(R.previous=function(){return ee[ee.indexOf(R)-1]},R.next=function(){return ee[ee.indexOf(R)+1]},R.revert=function(et,vt){if(!vt)return R.kill(!0);var nt=et!==!1||!R.enabled,At=zn;nt!==R.isReverted&&(nt&&(Q=Math.max(Tt(),R.scroll.rec||0),yt=R.progress,j=i&&i.progress()),jt&&[jt,Wt,Z,se].forEach(function(re){return re.style.display=nt?"none":"block"}),nt&&(zn=R,R.update(nt)),u&&(!T||!R.isActive)&&(nt?Wx(u,me,Ge):rd(u,me,Ui(u),A)),nt||R.update(nt),zn=At,R.isReverted=nt)},R.refresh=function(et,vt,nt,At){if(!((zn||!R.enabled)&&!vt)){if(u&&et&&Fi){vn(s,"scrollEnd",Qm);return}!ti&&$&&$(R),zn=R,at.tween&&!nt&&(at.tween.kill(),at.tween=0),X&&X.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(H){return H.vars.immediateRender&&H.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var re=rt(),Zt=Ct(),De=x?x.duration():hs(D,w),tn=ce<=.01||!ce,Ne=0,we=At||0,ye=Xr(nt)?nt.end:n.end,on=n.endTrigger||f,Ae=Xr(nt)?nt.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),In=R.pinnedContainer=n.pinnedContainer&&Kn(n.pinnedContainer,R),gi=f&&Math.max(0,ee.indexOf(R))||0,Ve=gi,en,ln,_i,xa,cn,He,Pi,To,sc,Ks,S,U,J;for(K&&Xr(nt)&&(U=It.getProperty(Z,w.p),J=It.getProperty(se,w.p));Ve-- >0;)He=ee[Ve],He.end||He.refresh(0,1)||(zn=R),Pi=He.pin,Pi&&(Pi===f||Pi===u||Pi===In)&&!He.isReverted&&(Ks||(Ks=[]),Ks.unshift(He),He.revert(!0,!0)),He!==ee[Ve]&&(gi--,Ve--);for(Vn(Ae)&&(Ae=Ae(R)),Ae=wm(Ae,"start",R),bt=Um(Ae,f,re,w,Tt(),jt,Z,R,Zt,k,G,De,x,R._startClamp&&"_startClamp")||(u?-.001:0),Vn(ye)&&(ye=ye(R)),Si(ye)&&!ye.indexOf("+=")&&(~ye.indexOf(" ")?ye=(Si(Ae)?Ae.split(" ")[0]:"")+ye:(Ne=Gc(ye.substr(2),re),ye=Si(Ae)?Ae:(x?It.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,bt):bt)+Ne,on=f)),ye=wm(ye,"end",R),Et=Math.max(bt,Um(ye||(on?"100% 0":De),on,re,w,Tt()+Ne,Wt,se,R,Zt,k,G,De,x,R._endClamp&&"_endClamp"))||-.001,Ne=0,Ve=gi;Ve--;)He=ee[Ve]||{},Pi=He.pin,Pi&&He.start-He._pinPush<=bt&&!x&&He.end>0&&(en=He.end-(R._startClamp?Math.max(0,He.start):He.start),(Pi===f&&He.start-He._pinPush<bt||Pi===In)&&isNaN(Ae)&&(Ne+=en*(1-He.progress)),Pi===u&&(we+=en));if(bt+=Ne,Et+=Ne,R._startClamp&&(R._startClamp+=Ne),R._endClamp&&!ti&&(R._endClamp=Et||-.001,Et=Math.min(Et,hs(D,w))),ce=Et-bt||(bt-=.01)&&.001,tn&&(yt=It.utils.clamp(0,1,It.utils.normalize(bt,Et,Q))),R._pinPush=we,jt&&Ne&&(en={},en[w.a]="+="+Ne,In&&(en[w.p]="-="+Tt()),It.set([jt,Wt],en)),u&&!(hd&&R.end>=hs(D,w)))en=Ui(u),xa=w===sn,_i=Tt(),pe=parseFloat(Xt(w.a))+we,!De&&Et>1&&(S=(P?Se.scrollingElement||bi:D).style,S={style:S,value:S["overflow"+w.a.toUpperCase()]},P&&Ui(ve)["overflow"+w.a.toUpperCase()]!=="scroll"&&(S.style["overflow"+w.a.toUpperCase()]="scroll")),rd(u,me,en),B=Bc(u),ln=Rs(u,!0),To=G&&ws(D,xa?kn:sn)(),p?(A=[p+w.os2,ce+we+un],A.t=me,Ve=p===rn?Yc(u,w)+ce+we:0,Ve&&(A.push(w.d,Ve+un),me.style.flexBasis!=="auto"&&(me.style.flexBasis=Ve+un)),Ba(A),In&&ee.forEach(function(H){H.pin===In&&H.vars.pinSpacing!==!1&&(H._subPinOffset=!0)}),G&&Tt(Q)):(Ve=Yc(u,w),Ve&&me.style.flexBasis!=="auto"&&(me.style.flexBasis=Ve+un)),G&&(cn={top:ln.top+(xa?_i-bt:To)+un,left:ln.left+(xa?To:_i-bt)+un,boxSizing:"border-box",position:"fixed"},cn[Yr]=cn["max"+ka]=Math.ceil(ln.width)+un,cn[Zr]=cn["max"+yd]=Math.ceil(ln.height)+un,cn[Oi]=cn[Oi+Qo]=cn[Oi+Ko]=cn[Oi+tl]=cn[Oi+jo]="0",cn[rn]=en[rn],cn[rn+Qo]=en[rn+Qo],cn[rn+Ko]=en[rn+Ko],cn[rn+tl]=en[rn+tl],cn[rn+jo]=en[rn+jo],$e=qx(Ge,cn,T),ti&&Tt(0)),i?(sc=i._initted,ed(1),i.render(i.duration(),!0,!0),Ft=Xt(w.a)-pe+ce+we,W=Math.abs(ce-Ft)>1,G&&W&&$e.splice($e.length-2,2),i.render(0,!0,!0),sc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),ed(0)):Ft=ce,S&&(S.value?S.style["overflow"+w.a.toUpperCase()]=S.value:S.style.removeProperty("overflow-"+w.a));else if(f&&Tt()&&!x)for(ln=f.parentNode;ln&&ln!==ve;)ln._pinOffset&&(bt-=ln._pinOffset,Et-=ln._pinOffset),ln=ln.parentNode;Ks&&Ks.forEach(function(H){return H.revert(!1,!0)}),R.start=bt,R.end=Et,Pt=St=ti?Q:Tt(),!x&&!ti&&!ur&&(Pt<Q&&Tt(Q),R.scroll.rec=0),R.revert(!1,!0),lt=Gn(),I&&(Y=-1,I.restart(!0)),zn=0,i&&N&&(i._initted||j)&&i.progress()!==j&&i.progress(j||0,!0).render(i.time(),!0,!0),(tn||yt!==R.progress||x||g||i&&!i._initted)&&(i&&!N&&(i._initted||yt||i.vars.immediateRender!==!1)&&i.totalProgress(x&&bt<-.001&&!yt?It.utils.normalize(bt,Et,0):yt,!0),R.progress=tn||(Pt-bt)/ce===yt?0:yt),u&&p&&(me._pinOffset=Math.round(R.progress*Ft)),X&&X.invalidate(),isNaN(U)||(U-=It.getProperty(Z,w.p),J-=It.getProperty(se,w.p),kc(Z,w,U),kc(jt,w,U-(At||0)),kc(se,w,J),kc(Wt,w,J-(At||0))),tn&&!ti&&R.update(),h&&!ti&&!Ee&&(Ee=!0,h(R),Ee=!1)}},R.getVelocity=function(){return(Tt()-St)/(Gn()-Xo)*1e3||0},R.endAnimation=function(){Wo(R.callbackAnimation),i&&(X?X.progress(1):i.paused()?N||Wo(i,R.direction<0,1):Wo(i,i.reversed()))},R.labelToScroll=function(et){return i&&i.labels&&(bt||R.refresh()||bt)+i.labels[et]/i.duration()*ce||0},R.getTrailing=function(et){var vt=ee.indexOf(R),nt=R.direction>0?ee.slice(0,vt).reverse():ee.slice(vt+1);return(Si(et)?nt.filter(function(At){return At.vars.preventOverlaps===et}):nt).filter(function(At){return R.direction>0?At.end<=bt:At.start>=Et})},R.update=function(et,vt,nt){if(!(x&&!nt&&!et)){var At=ti===!0?Q:R.scroll(),re=et?0:(At-bt)/ce,Zt=re<0?0:re>1?1:re||0,De=R.progress,tn,Ne,we,ye,on,Ae,In,gi;if(vt&&(St=Pt,Pt=x?Tt():At,v&&(xt=dt,dt=i&&!N?i.totalProgress():Zt)),m&&u&&!zn&&!Ic&&Fi&&(!Zt&&bt<At+(At-St)/(Gn()-Xo)*m?Zt=1e-4:Zt===1&&Et>At+(At-St)/(Gn()-Xo)*m&&(Zt=.9999)),Zt!==De&&R.enabled){if(tn=R.isActive=!!Zt&&Zt<1,Ne=!!De&&De<1,Ae=tn!==Ne,on=Ae||!!Zt!=!!De,R.direction=Zt>De?1:-1,R.progress=Zt,on&&!zn&&(we=Zt&&!De?0:Zt===1?1:De===1?2:3,N&&(ye=!Ae&&O[we+1]!=="none"&&O[we+1]||O[we],gi=i&&(ye==="complete"||ye==="reset"||ye in i))),C&&(Ae||gi)&&(gi||d||!i)&&(Vn(C)?C(R):R.getTrailing(C).forEach(function(_i){return _i.endAnimation()})),N||(X&&!zn&&!Ic?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",Zt,i._tTime/i._tDur):(X.vars.totalProgress=Zt,X.invalidate().restart())):i&&i.totalProgress(Zt,!!(zn&&(lt||et)))),u){if(et&&p&&(me.style[p+w.os2]=Gt),!G)pt(Yo(pe+Ft*Zt));else if(on){if(In=!et&&Zt>De&&Et+1>At&&At+1>=hs(D,w),T)if(!et&&(tn||In)){var Ve=Rs(u,!0),en=At-bt;Fm(u,ve,Ve.top+(w===sn?en:0)+un,Ve.left+(w===sn?0:en)+un)}else Fm(u,me);Ba(tn||In?$e:B),W&&Zt<1&&tn||pt(pe+(Zt===1&&!In?Ft:0))}}v&&!at.tween&&!zn&&!Ic&&I.restart(!0),o&&(Ae||b&&Zt&&(Zt<1||!nd))&&nl(o.targets).forEach(function(_i){return _i.classList[tn||b?"add":"remove"](o.className)}),a&&!N&&!et&&a(R),on&&!zn?(N&&(gi&&(ye==="complete"?i.pause().totalProgress(1):ye==="reset"?i.restart(!0).pause():ye==="restart"?i.restart(!0):i[ye]()),a&&a(R)),(Ae||!nd)&&(c&&Ae&&Ia(R,c),F[we]&&Ia(R,F[we]),b&&(Zt===1?R.kill(!1,1):F[we]=0),Ae||(we=Zt===1?1:3,F[we]&&Ia(R,F[we]))),M&&!tn&&Math.abs(R.getVelocity())>(Zo(M)?M:2500)&&(Wo(R.callbackAnimation),X?X.progress(1):Wo(i,ye==="reverse"?1:!Zt,1))):N&&a&&!zn&&a(R)}if(ot){var ln=x?At/x.duration()*(x._caScrollDist||0):At;L(ln+(Z._isFlipped?1:0)),ot(ln)}mt&&mt(-At/x.duration()*(x._caScrollDist||0))}},R.enable=function(et,vt){R.enabled||(R.enabled=!0,vn(D,"resize",Jo),P||vn(D,"scroll",Na),$&&vn(s,"refreshInit",$),et!==!1&&(R.progress=yt=0,Pt=St=Y=Tt()),vt!==!1&&R.refresh())},R.getTween=function(et){return et&&at?at.tween:X},R.setPositions=function(et,vt,nt,At){if(x){var re=x.scrollTrigger,Zt=x.duration(),De=re.end-re.start;et=re.start+De*et/Zt,vt=re.start+De*vt/Zt}R.refresh(!1,!1,{start:Am(et,nt&&!!R._startClamp),end:Am(vt,nt&&!!R._endClamp)},At),R.update()},R.adjustPinSpacing=function(et){if(A&&et){var vt=A.indexOf(w.d)+1;A[vt]=parseFloat(A[vt])+et+un,A[1]=parseFloat(A[1])+et+un,Ba(A)}},R.disable=function(et,vt){if(et!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,vt||X&&X.pause(),Q=0,Nt&&(Nt.uncache=1),$&&yn(s,"refreshInit",$),I&&(I.pause(),at.tween&&at.tween.kill()&&(at.tween=0)),!P)){for(var nt=ee.length;nt--;)if(ee[nt].scroller===D&&ee[nt]!==R)return;yn(D,"resize",Jo),P||yn(D,"scroll",Na)}},R.kill=function(et,vt){R.disable(et,vt),X&&!vt&&X.kill(),l&&delete ud[l];var nt=ee.indexOf(R);nt>=0&&ee.splice(nt,1),nt===Qn&&Hc>0&&Qn--,nt=0,ee.forEach(function(At){return At.scroller===R.scroller&&(nt=1)}),nt||ti||ur||(R.scroll.rec=0),i&&(i.scrollTrigger=null,et&&i.revert({kill:!1}),vt||i.kill()),jt&&[jt,Wt,Z,se].forEach(function(At){return At.parentNode&&At.parentNode.removeChild(At)}),el===R&&(el=0),u&&(Nt&&(Nt.uncache=1),nt=0,ee.forEach(function(At){return At.pin===u&&nt++}),nt||(Nt.spacer=0)),n.onKill&&n.onKill(R)},ee.push(R),R.enable(!1,!1),ht&&ht(R),i&&i.add&&!ce){var st=R.update;R.update=function(){R.update=st,Qt.cache++,bt||Et||R.refresh()},It.delayedCall(.01,R.update),ce=.01,bt=Et=0}else R.refresh();u&&Hx()},s.register=function(n){return Oa||(It=n||Ym(),qm()&&window.document&&s.enable(),Oa=qo),Oa},s.defaults=function(n){if(n)for(var i in n)Uc[i]=n[i];return Uc},s.disable=function(n,i){qo=0,ee.forEach(function(a){return a[i?"kill":"disable"](n)}),yn(ne,"wheel",Na),yn(Se,"scroll",Na),clearInterval(Pc),yn(Se,"touchcancel",cs),yn(ve,"touchstart",cs),Nc(yn,Se,"pointerdown,touchstart,mousedown",Rm),Nc(yn,Se,"pointerup,touchend,mouseup",Cm),qc.kill(),Dc(yn);for(var r=0;r<Qt.length;r+=3)Oc(yn,Qt[r],Qt[r+1]),Oc(yn,Qt[r],Qt[r+2])},s.enable=function(){if(ne=window,Se=document,bi=Se.documentElement,ve=Se.body,It){if(nl=It.utils.toArray,$o=It.utils.clamp,cd=It.core.context||cs,ed=It.core.suppressOverwrites||cs,md=ne.history.scrollRestoration||"auto",fd=ne.pageYOffset||0,It.core.globals("ScrollTrigger",s),ve){qo=1,Fa=document.createElement("div"),Fa.style.height="100vh",Fa.style.position="absolute",ig(),Ux(),Ye.register(It),s.isTouch=Ye.isTouch,hr=Ye.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ld=Ye.isTouch===1,vn(ne,"wheel",Na),pd=[ne,Se,bi,ve],It.matchMedia?(s.matchMedia=function(h){var d=It.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},It.addEventListener("matchMediaInit",function(){eg(),Ld()}),It.addEventListener("matchMediaRevert",function(){return tg()}),It.addEventListener("matchMedia",function(){qr(0,1),jr("matchMedia")}),It.matchMedia().add("(orientation: portrait)",function(){return sd(),sd})):console.warn("Requires GSAP 3.11.0 or later"),sd(),vn(Se,"scroll",Na);var n=ve.hasAttribute("style"),i=ve.style,r=i.borderTopStyle,a=It.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=Rs(ve),sn.m=Math.round(o.top+sn.sc())||0,kn.m=Math.round(o.left+kn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(ve.setAttribute("style",""),ve.removeAttribute("style")),Pc=setInterval(Dm,250),It.delayedCall(.5,function(){return Ic=0}),vn(Se,"touchcancel",cs),vn(ve,"touchstart",cs),Nc(vn,Se,"pointerdown,touchstart,mousedown",Rm),Nc(vn,Se,"pointerup,touchend,mouseup",Cm),od=It.utils.checkPrefix("transform"),Wc.push(od),Oa=Gn(),qc=It.delayedCall(.2,qr).pause(),Ua=[Se,"visibilitychange",function(){var h=ne.innerWidth,d=ne.innerHeight;Se.hidden?(Tm=h,Em=d):(Tm!==h||Em!==d)&&Jo()},Se,"DOMContentLoaded",qr,ne,"load",qr,ne,"resize",Jo],Dc(vn),ee.forEach(function(h){return h.enable(0,1)}),l=0;l<Qt.length;l+=3)Oc(yn,Qt[l],Qt[l+1]),Oc(yn,Qt[l],Qt[l+2])}else if(Se){var c=function h(){s.enable(),Se.removeEventListener("DOMContentLoaded",h)};Se.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(nd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Pc)||(Pc=i)&&setInterval(Dm,i),"ignoreMobileResize"in n&&(ld=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Dc(yn)||Dc(vn,n.autoRefreshEvents||"none"),Hm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Kn(n),a=Qt.indexOf(r),o=$r(r);~a&&Qt.splice(a,o?6:2),i&&(o?Yi.unshift(ne,i,ve,i,bi,i):Yi.unshift(r,i))},s.clearMatchMedia=function(n){ee.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var a=(Si(n)?Kn(n):n).getBoundingClientRect(),o=a[r?Yr:Zr]*i||0;return r?a.right-o>0&&a.left+o<ne.innerWidth:a.bottom-o>0&&a.top+o<ne.innerHeight},s.positionInViewport=function(n,i,r){Si(n)&&(n=Kn(n));var a=n.getBoundingClientRect(),o=a[r?Yr:Zr],l=i==null?o/2:i in Zc?Zc[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return r?(a.left+l)/ne.innerWidth:(a.top+l)/ne.innerHeight},s.killAll=function(n){if(ee.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Kr.killAll||[];Kr={},i.forEach(function(r){return r()})}},s})();$t.version="3.15.1";$t.saveStyles=function(s){return s?nl(s).forEach(function(t){if(t&&t.style){var e=Mi.indexOf(t);e>=0&&Mi.splice(e,5),Mi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),It.core.getCache(t),cd())}}):Mi};$t.revert=function(s,t){return Ld(!s,t)};$t.create=function(s,t){return new $t(s,t)};$t.refresh=function(s){return s?Jo(!0):(Oa||$t.register())&&qr(!0)};$t.update=function(s){return++Qt.cache&&Cs(s===!0?2:0)};$t.clearScrollMemory=ng;$t.maxScroll=function(s,t){return hs(s,t?kn:sn)};$t.getScrollFunc=function(s,t){return ws(Kn(s),t?kn:sn)};$t.getById=function(s){return ud[s]};$t.getAll=function(){return ee.filter(function(s){return s.vars.id!=="ScrollSmoother"})};$t.isScrolling=function(){return!!Fi};$t.snapDirectional=vd;$t.addEventListener=function(s,t){var e=Kr[s]||(Kr[s]=[]);~e.indexOf(t)||e.push(t)};$t.removeEventListener=function(s,t){var e=Kr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};$t.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,a=function(c,h){var d=[],f=[],u=It.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(p){d.length||u.restart(!0),d.push(p.trigger),f.push(p),r<=d.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&Vn(t[o])&&o!=="onRefreshInit"?a(o,t[o]):t[o];return Vn(r)&&(r=r(),vn($t,"refresh",function(){return r=t.batchMax()})),nl(s).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push($t.create(c))}),e};km=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},ad=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ye.isTouch?" pinch-zoom":""):"none",t===bi&&s(ve,e)},zc={auto:1,scroll:1},Zx=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,a=r._gsap||It.core.getCache(r),o=Gn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;r&&r!==ve&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(zc[(l=Ui(r)).overflowY]||zc[l.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==n&&!$r(r)&&(zc[(l=Ui(r)).overflowY]||zc[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},rg=function(t,e,n,i){return Ye.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Zx,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&vn(Se,Ye.eventTypes[0],Gm,!1,!0)},onDisable:function(){return yn(Se,Ye.eventTypes[0],Gm,!0)}})},Jx=/(input|label|select|textarea)/i,Gm=function(t){var e=Jx.test(t.target.tagName);(e||zm)&&(t._gsapAllow=!0,zm=e)},$x=function(t){Xr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,a=e.onRelease,o,l,c=Kn(t.target)||bi,h=It.core.globals().ScrollSmoother,d=h&&h.get(),f=hr&&(t.content&&Kn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=ws(c,sn),p=ws(c,kn),g=1,m=(Ye.isTouch&&ne.visualViewport?ne.visualViewport.scale*ne.visualViewport.width:ne.outerWidth)/ne.innerWidth,_=0,y=Vn(i)?function(){return i(o)}:function(){return i||2.8},b,v,T=rg(c,t.type,!0,r),E=function(){return v=!1},x=cs,M=cs,C=function(){l=hs(c,sn),M=$o(hr?1:0,l),n&&(x=$o(0,hs(c,kn))),b=Jr},w=function(){f._gsap.y=Yo(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},N=function(){if(v){requestAnimationFrame(E);var K=Yo(o.deltaY/2),k=M(u.v-K);if(f&&k!==u.v+u.offset){u.offset=k-u.v;var R=Yo((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",f._gsap.y=R+"px",u.cacheID=Qt.cache,Cs()}return!0}u.offset&&w(),v=!0},D,V,P,G,F=function(){C(),D.isActive()&&D.vars.scrollY>l&&(u()>l?D.progress(1)&&u(l):D.resetTo("scrollY",l))};return f&&It.set(f,{y:"+=0"}),t.ignoreCheck=function(O){return hr&&O.type==="touchmove"&&N(O)||g>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},t.onPress=function(){v=!1;var O=g;g=Yo((ne.visualViewport&&ne.visualViewport.scale||1)/m),D.pause(),O!==g&&ad(c,g>1.01?!0:n?!1:"x"),V=p(),P=u(),C(),b=Jr},t.onRelease=t.onGestureStart=function(O,K){if(u.offset&&w(),!K)G.restart(!0);else{Qt.cache++;var k=y(),R,$;n&&(R=p(),$=R+k*.05*-O.velocityX/.227,k*=km(p,R,$,hs(c,kn)),D.vars.scrollX=x($)),R=u(),$=R+k*.05*-O.velocityY/.227,k*=km(u,R,$,hs(c,sn)),D.vars.scrollY=M($),D.invalidate().duration(k).play(.01),(hr&&D.vars.scrollY>=l||R>=l-1)&&It.to({},{onUpdate:F,duration:k})}a&&a(O)},t.onWheel=function(){D._ts&&D.pause(),Gn()-_>1e3&&(b=0,_=Gn())},t.onChange=function(O,K,k,R,$){if(Jr!==b&&C(),K&&n&&p(x(R[2]===K?V+(O.startX-O.x):p()+K-R[1])),k){u.offset&&w();var rt=$[2]===k,Ct=rt?P+O.startY-O.y:u()+k-$[1],Y=M(Ct);rt&&Ct!==Y&&(P+=Y-Ct),u(Y)}(k||K)&&Cs()},t.onEnable=function(){ad(c,n?!1:"x"),$t.addEventListener("refresh",F),vn(ne,"resize",F),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),T.enable()},t.onDisable=function(){ad(c,!0),yn(ne,"resize",F),$t.removeEventListener("refresh",F),T.kill()},t.lockAxis=t.lockAxis!==!1,o=new Ye(t),o.iOS=hr,hr&&!u()&&u(1),hr&&It.ticker.add(cs),G=o._dc,D=It.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:sg(u,u(),function(){return D.pause()})},onUpdate:Cs,onComplete:G.vars.onComplete}),o};$t.sort=function(s){if(Vn(s))return ee.sort(s);var t=ne.pageYOffset||0;return $t.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ne.innerHeight}),ee.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};$t.observe=function(s){return new Ye(s)};$t.normalizeScroll=function(s){if(typeof s>"u")return jn;if(s===!0&&jn)return jn.enable();if(s===!1){jn&&jn.kill(),jn=s;return}var t=s instanceof Ye?s:$x(s);return jn&&jn.target===t.target&&jn.kill(),$r(t.target)&&(jn=t),t};$t.core={_getVelocityProp:Cc,_inputObserver:rg,_scrollers:Qt,_proxies:Yi,bridge:{ss:function(){Fi||jr("scrollStart"),Fi=Gn()},ref:function(){return zn}}};Ym()&&It.registerPlugin($t)});function Kx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function jx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function v_(){let s=gl("canvas");return s.style.display="block",s}function Lp(...s){let t="THREE."+s.shift();io?io("log",t,...s):console.log(t,...s)}function L_(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=L_(s);let t="THREE."+s.shift();if(io)io("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=L_(s);let t="THREE."+s.shift();if(io)io("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ia(...s){let t=s.join(" ");t in og||(og[t]=!0,kt(...s))}function M_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _o(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Mp(s,t){return(s%t+t)%t}function Qx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ty(s,t,e){return s!==t?(e-s)/(t-s):0}function fl(s,t,e){return(1-e)*s+e*t}function ey(s,t,e,n){return fl(s,t,1-Math.exp(-e*n))}function ny(s,t=1){return t-Math.abs(Mp(s,t*2)-t)}function iy(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function sy(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ry(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ay(s,t){return s+Math.random()*(t-s)}function oy(s){return s*(.5-Math.random())}function ly(s){s!==void 0&&(lg=s);let t=lg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cy(s){return s*ul}function hy(s){return s*so}function uy(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function fy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dy(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*u,o*c);break;case"YXY":s.set(l*u,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*u,o*h,o*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bp(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b_(s,t){if(t.constructor===Float32Array)return s;let e=bp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function T_(s,t){if(t.constructor===Float32Array)return s;let e=bp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function py(){let s={enabled:!0,workingColorSpace:pl,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(i.r=to(i.r),i.g=to(i.g),i.b=to(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ws?ml:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[pl]:{primaries:t,whitePoint:n,transfer:ml,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),s}function Us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function bd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}function wd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Od(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ta.fromArray(s,r);let o=i.x*Math.abs(ta.x)+i.y*Math.abs(ta.y)+i.z*Math.abs(ta.z),l=t.dot(ta),c=e.dot(ta),h=n.dot(ta);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Cy(s,t,e,n,i,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Er,o),l===null)return null;hh.copy(o),hh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(hh);return c<e.near||c>e.far?null:{distance:c,point:hh.clone(),object:s}}function uh(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,ah),s.getVertexPosition(l,oh),s.getVertexPosition(c,lh);let h=Cy(s,t,e,n,ah,oh,lh,Mg);if(h){let d=new z;_r.getBarycoord(Mg,ah,oh,lh,d),i&&(h.uv=_r.getInterpolatedAttribute(i,o,l,c,d,new zt)),r&&(h.uv1=_r.getInterpolatedAttribute(r,o,l,c,d,new zt)),a&&(h.normal=_r.getInterpolatedAttribute(a,o,l,c,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};_r.getNormal(ah,oh,lh,f.normal),h.face=f,h.barycoord=d}return h}function mh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Fh.fromBufferAttribute(o,i),Bh.fromBufferAttribute(o,r),e.distanceSqToSegment(Fh,Bh,Gd,wg)>n)return;Gd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Gd);if(!(c<t.near||c>t.far))return{distance:c,point:wg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}function Pg(s,t,e,n,i,r,a){let o=Yd.distanceSqToPoint(s);if(o<e){let l=new z;Yd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function fa(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Ig(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ig(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Xn(s){let t={};for(let e=0;e<s.length;e++){let n=fa(s[e]);for(let i in n)t[i]=n[i]}return t}function Ig(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Dy(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ep(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}function Ka(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function A_(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Uy(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Fy(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=A_(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Uy(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Dg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ng(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}function zg(s,t){return s.distance-t.distance}function Kd(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Kd(r[a],t,e,!0)}}function Rp(s,t,e,n){let i=qy(n);switch(e){case mp:return s*t;case cu:return s*t/i.components*i.byteLength;case hu:return s*t/i.components*i.byteLength;case wr:return s*t*2/i.components*i.byteLength;case uu:return s*t*2/i.components*i.byteLength;case gp:return s*t*3/i.components*i.byteLength;case ns:return s*t*4/i.components*i.byteLength;case fu:return s*t*4/i.components*i.byteLength;case zl:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pu:case gu:return Math.max(s,16)*Math.max(t,8)/4;case du:case mu:return Math.max(s,8)*Math.max(t,8)/2;case _u:case xu:case vu:case Lu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yu:case Wl:case Mu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Su:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bu:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tu:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wu:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Au:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cu:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pu:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Iu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Du:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ou:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Uu:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fu:case Bu:case ku:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zu:case Gu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xl:case Vu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qy(s){switch(s){case fi:case up:return{byteLength:1,components:1};case go:case fp:case es:return{byteLength:2,components:1};case ou:case lu:return{byteLength:2,components:4};case ts:case au:case Gi:return{byteLength:4,components:1};case dp:case pp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var br,Tr,Gg,Qd,Vg,Fl,Hg,fo,Er,Rn,gs,oa,po,Bl,tp,ep,Wg,la,Xg,qg,Yg,Zg,Jg,$g,Kg,jg,np,ip,Qg,t_,e_,n_,i_,s_,r_,a_,o_,Sh,bh,Th,eo,Eh,wh,Ah,Rh,nu,l_,c_,_s,sp,rp,ap,ca,op,lp,cp,hp,ha,mo,iu,su,Ch,fs,Ph,Sn,h_,kl,ei,ru,Vs,fi,up,fp,go,au,ts,Gi,es,ou,lu,ua,dp,pp,mp,gp,ns,Fs,Hs,cu,hu,wr,uu,fu,zl,Gl,Vl,Hl,du,pu,mu,gu,_u,xu,yu,vu,Lu,Wl,Mu,Su,bu,Tu,Eu,wu,Au,Ru,Cu,Pu,Iu,Du,Nu,Ou,Uu,Fu,Bu,ku,zu,Gu,Xl,Vu,dl,Ih,Lh,Hd,Wd,Xd,qd,u_,ql,f_,Ws,fn,pl,ml,Le,Mh,d_,p_,m_,g_,_p,__,x_,xp,yp,y_,vp,ki,no,og,io,S_,Ki,Hn,lg,ul,so,Tp,Cp,zt,Ai,Pp,z,Md,cg,Ip,qt,Sd,hg,ug,le,za,Dh,my,ro,gy,Td,ni,Dp,Ue,Nh,Ri,_l,Oh,eu,Me,Ga,Zi,_y,xy,fr,$c,Ti,fg,dg,ds,ao,yy,pg,Va,Ps,Kc,sl,vy,Ly,mg,gg,_g,xg,My,Ha,Ed,dn,_e,Sy,oo,E_,dr,jc,Vt,Wn,Bs,Ji,Is,Ad,Ds,Wa,Xa,yg,Rd,Cd,Pd,Id,Dd,Nd,_r,zi,Ns,$i,Qc,qa,Ya,Za,pr,mr,Qr,rl,th,eh,ta,an,nh,by,ui,xl,yl,Ze,Ty,al,Ud,ps,Ey,Bi,Fd,Ja,Ei,ol,Ln,ii,Bd,wy,Ay,wi,Ry,ji,Os,kd,ih,sh,ks,sa,vg,ea,rh,Lg,ah,oh,lh,zd,ch,Mg,hh,Kt,vl,Ll,$a,Sg,fh,bg,Py,ll,cl,Ml,na,Iy,dh,xr,Tg,Uh,Sl,Fh,Bh,Eg,hl,ph,Gd,wg,kh,Ag,Rg,zh,lo,Cg,Yd,gh,_h,bl,Tl,yr,zs,El,wl,si,vr,ra,Gs,w_,Ny,Oy,ms,Gh,bn,pn,Al,Vh,Hh,Lr,Wh,Xh,qh,Yh,Ci,Mr,Zh,Jh,$h,Rl,Sr,Kh,jh,R_,Qh,co,Vd,Og,Ug,Cl,yh,vh,us,Pl,gr,Fg,Bg,Mn,Zd,Qi,Il,Jd,aa,Dl,ja,Qa,ho,tu,wp,By,Ap,ky,zy,Gy,Vy,Hy,Wy,Xy,$d,Ie,C2,kg,Nl,uo,Np,jd,Ol,Ul,Op=On(()=>{br={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Tr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gg=0,Qd=1,Vg=2,Fl=1,Hg=2,fo=3,Er=0,Rn=1,gs=2,oa=0,po=1,Bl=2,tp=3,ep=4,Wg=5,la=100,Xg=101,qg=102,Yg=103,Zg=104,Jg=200,$g=201,Kg=202,jg=203,np=204,ip=205,Qg=206,t_=207,e_=208,n_=209,i_=210,s_=211,r_=212,a_=213,o_=214,Sh=0,bh=1,Th=2,eo=3,Eh=4,wh=5,Ah=6,Rh=7,nu=0,l_=1,c_=2,_s=0,sp=1,rp=2,ap=3,ca=4,op=5,lp=6,cp=7,hp=300,ha=301,mo=302,iu=303,su=304,Ch=1e3,fs=1001,Ph=1002,Sn=1003,h_=1004,kl=1005,ei=1006,ru=1007,Vs=1008,fi=1009,up=1010,fp=1011,go=1012,au=1013,ts=1014,Gi=1015,es=1016,ou=1017,lu=1018,ua=1020,dp=35902,pp=35899,mp=1021,gp=1022,ns=1023,Fs=1026,Hs=1027,cu=1028,hu=1029,wr=1030,uu=1031,fu=1033,zl=33776,Gl=33777,Vl=33778,Hl=33779,du=35840,pu=35841,mu=35842,gu=35843,_u=36196,xu=37492,yu=37496,vu=37488,Lu=37489,Wl=37490,Mu=37491,Su=37808,bu=37809,Tu=37810,Eu=37811,wu=37812,Au=37813,Ru=37814,Cu=37815,Pu=37816,Iu=37817,Du=37818,Nu=37819,Ou=37820,Uu=37821,Fu=36492,Bu=36494,ku=36495,zu=36283,Gu=36284,Xl=36285,Vu=36286,dl=2300,Ih=2301,Lh=2302,Hd=2303,Wd=2400,Xd=2401,qd=2402,u_=3200,ql=0,f_=1,Ws="",fn="srgb",pl="srgb-linear",ml="linear",Le="srgb",Mh=7680,d_=519,p_=512,m_=513,g_=514,_p=515,__=516,x_=517,xp=518,yp=519,y_=35044,vp="300 es",ki=2e3,no=2001;og={},io=null;S_={[Sh]:Sh,[Th]:Ah,[Eh]:Eh,[eo]:wh,[bh]:bh,[Ah]:Th,[Rh]:Rh,[wh]:eo},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lg=1234567,ul=Math.PI/180,so=180/Math.PI;Tp={DEG2RAD:ul,RAD2DEG:so,generateUUID:_o,clamp:ie,euclideanModulo:Mp,mapLinear:Qx,inverseLerp:ty,lerp:fl,damp:ey,pingpong:ny,smoothstep:iy,smootherstep:sy,randInt:ry,randFloat:ay,randFloatSpread:oy,seededRandom:ly,degToRad:cy,radToDeg:hy,isPowerOfTwo:uy,ceilPowerOfTwo:fy,floorPowerOfTwo:Sp,setQuaternionFromProperEuler:dy,normalize:T_,denormalize:b_},Cp=class Cp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;zt=Cp,Ai=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],p=r[a+2],g=r[a+3];if(d!==g||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*g;m<0&&(f=-f,u=-u,p=-p,g=-g,m=-m);let _=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);_=Math.sin(_*y)/b,o=Math.sin(o*y)/b,l=l*_+f*o,c=c*_+u*o,h=h*_+p*o,d=d*_+g*o}else{l=l*_+f*o,c=c*_+u*o,h=h*_+p*o,d=d*_+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),u=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pp=class Pp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Md.copy(this).projectOnVector(t),this.sub(Md)}reflect(t){return this.sub(Md.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pp.prototype.isVector3=!0;z=Pp,Md=new z,cg=new Ai,Ip=class Ip{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],g=i[0],m=i[3],_=i[6],y=i[1],b=i[4],v=i[7],T=i[2],E=i[5],x=i[8];return r[0]=a*g+o*y+l*T,r[3]=a*m+o*b+l*E,r[6]=a*_+o*v+l*x,r[1]=c*g+h*y+d*T,r[4]=c*m+h*b+d*E,r[7]=c*_+h*v+d*x,r[2]=f*g+u*y+p*T,r[5]=f*m+u*b+p*E,r[8]=f*_+u*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sd.makeScale(t,e)),this}rotate(t){return ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sd.makeRotation(-t)),this}translate(t,e){return ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ip.prototype.isMatrix3=!0;qt=Ip,Sd=new qt,hg=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le=py();Dh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{za===void 0&&(za=gl("canvas")),za.width=t.width,za.height=t.height;let i=za.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=za}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Us(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Us(e[n]/255)*255):e[n]=Us(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},my=0,ro=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(bd(i[a].image)):r.push(bd(i[a]))}else r=bd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};gy=0,Td=new z,ni=class s extends Ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=fs,i=fs,r=ei,a=Vs,o=ns,l=fi,c=s.DEFAULT_ANISOTROPY,h=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=_o(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Td).x}get height(){return this.source.getSize(Td).y}get depth(){return this.source.getSize(Td).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ch:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ch:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=hp;ni.DEFAULT_ANISOTROPY=1;Dp=class Dp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(u+1)/2,T=(_+1)/2,E=(h+f)/4,x=(d+g)/4,M=(p+m)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=x/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dp.prototype.isVector4=!0;Ue=Dp,Nh=class extends Ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ni({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends Nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_l=class extends ni{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Oh=class extends ni{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},eu=class eu{constructor(t,e,n,i,r,a,o,l,c,h,d,f,u,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,f,u,p,g,m)}set(t,e,n,i,r,a,o,l,c,h,d,f,u,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=f,_[3]=u,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ga.setFromMatrixColumn(t,0).length(),r=1/Ga.setFromMatrixColumn(t,1).length(),a=1/Ga.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f+g*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,g=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-g*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_y,t,xy)}lookAt(t,e,n){let i=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),fr.crossVectors(n,Ti),fr.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),fr.crossVectors(n,Ti)),fr.normalize(),$c.crossVectors(Ti,fr),i[0]=fr.x,i[4]=$c.x,i[8]=Ti.x,i[1]=fr.y,i[5]=$c.y,i[9]=Ti.y,i[2]=fr.z,i[6]=$c.z,i[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],g=n[6],m=n[10],_=n[14],y=n[3],b=n[7],v=n[11],T=n[15],E=i[0],x=i[4],M=i[8],C=i[12],w=i[1],N=i[5],D=i[9],V=i[13],P=i[2],G=i[6],F=i[10],O=i[14],K=i[3],k=i[7],R=i[11],$=i[15];return r[0]=a*E+o*w+l*P+c*K,r[4]=a*x+o*N+l*G+c*k,r[8]=a*M+o*D+l*F+c*R,r[12]=a*C+o*V+l*O+c*$,r[1]=h*E+d*w+f*P+u*K,r[5]=h*x+d*N+f*G+u*k,r[9]=h*M+d*D+f*F+u*R,r[13]=h*C+d*V+f*O+u*$,r[2]=p*E+g*w+m*P+_*K,r[6]=p*x+g*N+m*G+_*k,r[10]=p*M+g*D+m*F+_*R,r[14]=p*C+g*V+m*O+_*$,r[3]=y*E+b*w+v*P+T*K,r[7]=y*x+b*N+v*G+T*k,r[11]=y*M+b*D+v*F+T*R,r[15]=y*C+b*V+v*O+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],g=t[7],m=t[11],_=t[15],y=l*u-c*f,b=o*u-c*d,v=o*f-l*d,T=a*u-c*h,E=a*f-l*h,x=a*d-o*h;return e*(g*y-m*b+_*v)-n*(p*y-m*T+_*E)+i*(p*b-g*T+_*x)-r*(p*v-g*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],g=t[13],m=t[14],_=t[15],y=e*o-n*a,b=e*l-i*a,v=e*c-r*a,T=n*l-i*o,E=n*c-r*o,x=i*c-r*l,M=h*g-d*p,C=h*m-f*p,w=h*_-u*p,N=d*m-f*g,D=d*_-u*g,V=f*_-u*m,P=y*V-b*D+v*N+T*w-E*C+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return t[0]=(o*V-l*D+c*N)*G,t[1]=(i*D-n*V-r*N)*G,t[2]=(g*x-m*E+_*T)*G,t[3]=(f*E-d*x-u*T)*G,t[4]=(l*w-a*V-c*C)*G,t[5]=(e*V-i*w+r*C)*G,t[6]=(m*v-p*x-_*b)*G,t[7]=(h*x-f*v+u*b)*G,t[8]=(a*D-o*w+c*M)*G,t[9]=(n*w-e*D-r*M)*G,t[10]=(p*E-g*v+_*y)*G,t[11]=(d*v-h*E-u*y)*G,t[12]=(o*C-a*N-l*M)*G,t[13]=(e*N-n*C+i*M)*G,t[14]=(g*b-p*T-m*y)*G,t[15]=(h*T-d*b+f*y)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,g=a*h,m=a*d,_=o*d,y=l*c,b=l*h,v=l*d,T=n.x,E=n.y,x=n.z;return i[0]=(1-(g+_))*T,i[1]=(u+v)*T,i[2]=(p-b)*T,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(f+_))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(p+b)*x,i[9]=(m-y)*x,i[10]=(1-(f+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ga.set(i[0],i[1],i[2]).length(),o=Ga.set(i[4],i[5],i[6]).length(),l=Ga.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Zi.copy(this);let c=1/a,h=1/o,d=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=d,Zi.elements[9]*=d,Zi.elements[10]*=d,e.setFromRotationMatrix(Zi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===ki)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===no)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===ki)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===no)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};eu.prototype.isMatrix4=!0;Me=eu,Ga=new z,Zi=new Me,_y=new z(0,0,0),xy=new z(1,1,1),fr=new z,$c=new z,Ti=new z,fg=new Me,dg=new Ai,ds=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dg.setFromEuler(this),this.setFromQuaternion(dg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yy=0,pg=new z,Va=new Ai,Ps=new Me,Kc=new z,sl=new z,vy=new z,Ly=new Ai,mg=new z(1,0,0),gg=new z(0,1,0),_g=new z(0,0,1),xg={type:"added"},My={type:"removed"},Ha={type:"childadded",child:null},Ed={type:"childremoved",child:null},dn=class s extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new ds,n=new Ai,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Va.setFromAxisAngle(t,e),this.quaternion.multiply(Va),this}rotateOnWorldAxis(t,e){return Va.setFromAxisAngle(t,e),this.quaternion.premultiply(Va),this}rotateX(t){return this.rotateOnAxis(mg,t)}rotateY(t){return this.rotateOnAxis(gg,t)}rotateZ(t){return this.rotateOnAxis(_g,t)}translateOnAxis(t,e){return pg.copy(t).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mg,t)}translateY(t){return this.translateOnAxis(gg,t)}translateZ(t){return this.translateOnAxis(_g,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kc.copy(t):Kc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(sl,Kc,this.up):Ps.lookAt(Kc,sl,this.up),this.quaternion.setFromRotationMatrix(Ps),i&&(Ps.extractRotation(i.matrixWorld),Va.setFromRotationMatrix(Ps),this.quaternion.premultiply(Va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xg),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(My),Ed.child=t,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xg),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,t,vy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,Ly,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new z(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;_e=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sy={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},E_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},jc={h:0,s:0,l:0};Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Mp(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wd(a,r,t+1/3),this.g=wd(a,r,t),this.b=wd(a,r,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=E_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return le.workingToColorSpace(Wn.copy(this),t),Math.round(ie(Wn.r*255,0,255))*65536+Math.round(ie(Wn.g*255,0,255))*256+Math.round(ie(Wn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,i=Wn.g,r=Wn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=fn){le.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,i=Wn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(dr),this.setHSL(dr.h+t,dr.s+e,dr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dr),t.getHSL(jc);let n=fl(dr.h,jc.h,e),i=fl(dr.s,jc.s,e),r=fl(dr.l,jc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Vt;Vt.NAMES=E_;Bs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new z,Is=new z,Ad=new z,Ds=new z,Wa=new z,Xa=new z,yg=new z,Rd=new z,Cd=new z,Pd=new z,Id=new Ue,Dd=new Ue,Nd=new Ue,_r=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ji.subVectors(t,e),i.cross(Ji);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ji.subVectors(i,e),Is.subVectors(n,e),Ad.subVectors(t,e);let a=Ji.dot(Ji),o=Ji.dot(Is),l=Ji.dot(Ad),c=Is.dot(Is),h=Is.dot(Ad),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(a,Ds.y),l.addScaledVector(o,Ds.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Id.setScalar(0),Dd.setScalar(0),Nd.setScalar(0),Id.fromBufferAttribute(t,e),Dd.fromBufferAttribute(t,n),Nd.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Id,r.x),a.addScaledVector(Dd,r.y),a.addScaledVector(Nd,r.z),a}static isFrontFacing(t,e,n,i){return Ji.subVectors(n,e),Is.subVectors(t,e),Ji.cross(Is).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Ji.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Wa.subVectors(i,n),Xa.subVectors(r,n),Rd.subVectors(t,n);let l=Wa.dot(Rd),c=Xa.dot(Rd);if(l<=0&&c<=0)return e.copy(n);Cd.subVectors(t,i);let h=Wa.dot(Cd),d=Xa.dot(Cd);if(h>=0&&d<=h)return e.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Wa,a);Pd.subVectors(t,r);let u=Wa.dot(Pd),p=Xa.dot(Pd);if(p>=0&&u<=p)return e.copy(r);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Xa,o);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return yg.subVectors(r,i),o=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(yg,o);let _=1/(m+g+f);return a=g*_,o=f*_,e.copy(n).addScaledVector(Wa,a).addScaledVector(Xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qc.copy(n.boundingBox)),Qc.applyMatrix4(t.matrixWorld),this.union(Qc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rl),th.subVectors(this.max,rl),qa.subVectors(t.a,rl),Ya.subVectors(t.b,rl),Za.subVectors(t.c,rl),pr.subVectors(Ya,qa),mr.subVectors(Za,Ya),Qr.subVectors(qa,Za);let e=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Qr.z,Qr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Qr.z,0,-Qr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Qr.y,Qr.x,0];return!Od(e,qa,Ya,Za,th)||(e=[1,0,0,0,1,0,0,0,1],!Od(e,qa,Ya,Za,th))?!1:(eh.crossVectors(pr,mr),e=[eh.x,eh.y,eh.z],Od(e,qa,Ya,Za,th))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ns=[new z,new z,new z,new z,new z,new z,new z,new z],$i=new z,Qc=new zi,qa=new z,Ya=new z,Za=new z,pr=new z,mr=new z,Qr=new z,rl=new z,th=new z,eh=new z,ta=new z;an=new z,nh=new zt,by=0,ui=class extends Ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:by++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=y_,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=t!==void 0?bp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nh.fromBufferAttribute(this,e),nh.applyMatrix3(t),this.setXY(e,nh.x,nh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):T_(t,this.array)}},xl=class extends ui{constructor(t,e,n){super(new Uint16Array(t),e,n)}},yl=class extends ui{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ze=class extends ui{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ty=new zi,al=new z,Ud=new z,ps=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ty.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;al.subVectors(t,this.center);let e=al.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(al,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ud.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(al.copy(t.center).add(Ud)),this.expandByPoint(al.copy(t.center).sub(Ud))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ey=0,Bi=new Me,Fd=new dn,Ja=new z,Ei=new zi,ol=new zi,Ln=new z,ii=class s extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kx(t)?yl:xl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,n){return Bi.makeTranslation(t,e,n),this.applyMatrix4(Bi),this}scale(t,e,n){return Bi.makeScale(t,e,n),this.applyMatrix4(Bi),this}lookAt(t){return Fd.lookAt(t),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ol.setFromBufferAttribute(o),this.morphTargetsRelative?(Ln.addVectors(Ei.min,ol.min),Ei.expandByPoint(Ln),Ln.addVectors(Ei.max,ol.max),Ei.expandByPoint(Ln)):(Ei.expandByPoint(ol.min),Ei.expandByPoint(ol.max))}Ei.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ln.fromBufferAttribute(o,c),l&&(Ja.fromBufferAttribute(t,c),Ln.add(Ja)),i=Math.max(i,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ui(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;let h=new z,d=new z,f=new z,u=new zt,p=new zt,g=new zt,m=new z,_=new z;function y(C,w,N){c[C]=c[w]=c[N]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,w),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,N),d.sub(h),f.sub(h),p.sub(u),g.sub(u);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),_.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(D),o[C].add(m),o[w].add(m),o[N].add(m),l[C].add(_),l[w].add(_),l[N].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,w=b.length;C<w;++C){let N=b[C],D=N.start,V=N.count;for(let P=D,G=D+V;P<G;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new z,T=new z,E=new z,x=new z;function M(C){E.fromBufferAttribute(i,C),x.copy(E);let w=o[C];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),T.crossVectors(x,w);let D=T.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,w=n.count;C<w;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*h;for(let _=0;_<h;_++)f[p++]=c[u++]}return new ui(f,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bd=new z,wy=new z,Ay=new qt,wi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bd.subVectors(n,e).cross(wy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Bd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ay.getNormalMatrix(t),i=this.coplanarPoint(Bd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ry=0,ji=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=po,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=np,this.blendDst=ip,this.blendEquation=la,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=new z,kd=new z,ih=new z,sh=new z,ks=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kd.copy(t).add(e).multiplyScalar(.5),ih.copy(e).sub(t).normalize(),sh.copy(this.origin).sub(kd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ih),o=sh.dot(this.direction),l=-sh.dot(ih),c=sh.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(kd).addScaledVector(ih,f),u}intersectSphere(t,e){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let n=Os.dot(this.direction),i=Os.dot(Os)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,_=n.x-a.x,y=n.y-a.y,b=n.z-a.z,v=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,M,C,w,N,D,V,P,G,F,O,K;if(v>=T&&v>=E?(C=l,D=d,G=p,K=_,l>=0?(x=c,M=h,w=f,N=u,V=g,P=m,F=y,O=b):(x=h,M=c,w=u,N=f,V=m,P=g,F=b,O=y)):T>=E?(C=c,D=f,G=g,K=y,c>=0?(x=h,M=l,w=u,N=d,V=m,P=p,F=b,O=_):(x=l,M=h,w=d,N=u,V=p,P=m,F=_,O=b)):(C=h,D=u,G=m,K=b,h>=0?(x=l,M=c,w=d,N=f,V=p,P=g,F=_,O=y):(x=c,M=l,w=f,N=d,V=g,P=p,F=y,O=_)),C===0)return null;let k=x/C,R=M/C,$=1/C,rt=w-k*D,Ct=N-R*D,Y=V-k*G,lt=P-R*G,yt=F-k*K,Tt=O-R*K,at=yt*lt-Tt*Y,Nt=rt*Tt-Ct*yt,ue=Y*Ct-lt*rt;if(i){if(at<0||Nt<0||ue<0)return null}else if((at<0||Nt<0||ue<0)&&(at>0||Nt>0||ue>0))return null;let Pt=at+Nt+ue;if(Pt===0)return null;let St=$*(at*D+Nt*G+ue*K);return(Pt>0?St<0:St>0)?null:this.at(St/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vg=new Me,ea=new ks,rh=new ps,Lg=new z,ah=new z,oh=new z,lh=new z,zd=new z,ch=new z,Mg=new z,hh=new z,Kt=class extends dn{constructor(t=new ii,e=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ch.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(zd.fromBufferAttribute(d,t),a?ch.addScaledVector(zd,h):ch.addScaledVector(zd.sub(e),h))}e.add(ch)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rh.copy(n.boundingSphere),rh.applyMatrix4(r),ea.copy(t.ray).recast(t.near),!(rh.containsPoint(ea.origin)===!1&&(ea.intersectSphere(rh,Lg)===null||ea.origin.distanceToSquared(Lg)>(t.far-t.near)**2))&&(vg.copy(r).invert(),ea.copy(t.ray).applyMatrix4(vg),!(n.boundingBox!==null&&ea.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ea)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=a[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=b;v<T;v+=3){let E=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);i=uh(this,_,t,n,c,h,d,E,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let y=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=uh(this,a,t,n,c,h,d,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=a[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=b;v<T;v+=3){let E=v,x=v+1,M=v+2;i=uh(this,_,t,n,c,h,d,E,x,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let y=m,b=m+1,v=m+2;i=uh(this,a,t,n,c,h,d,y,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};vl=class extends ni{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Sn,h=Sn,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ll=class extends ui{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$a=new Me,Sg=new Me,fh=[],bg=new zi,Py=new Me,ll=new Kt,cl=new ps,Ml=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Py)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$a),bg.copy(t.boundingBox).applyMatrix4($a),this.boundingBox.union(bg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$a),cl.copy(t.boundingSphere).applyMatrix4($a),this.boundingSphere.union(cl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(n),t.ray.intersectsSphere(cl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$a),Sg.multiplyMatrices(n,$a),ll.matrixWorld=Sg,ll.raycast(t,fh);for(let a=0,o=fh.length;a<o;a++){let l=fh[a];l.instanceId=r,l.object=this,e.push(l)}fh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(i*this.count),i,this.count,cu,Gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},na=new ps,Iy=new zt(.5,.5),dh=new z,xr=class{constructor(t=new wi,e=new wi,n=new wi,i=new wi,r=new wi,a=new wi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],g=r[9],m=r[10],_=r[11],y=r[12],b=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-a,u-h,_-p,T-y).normalize(),i[1].setComponents(c+a,u+h,_+p,T+y).normalize(),i[2].setComponents(c+o,u+d,_+g,T+b).normalize(),i[3].setComponents(c-o,u-d,_-g,T-b).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,u-f,_-m,T-v).normalize();else if(i[4].setComponents(c-l,u-f,_-m,T-v).normalize(),e===ki)i[5].setComponents(c+l,u+f,_+m,T+v).normalize();else if(e===no)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(t){na.center.set(0,0,0);let e=Iy.distanceTo(t.center);return na.radius=.7071067811865476+e,na.applyMatrix4(t.matrixWorld),this.intersectsSphere(na)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(dh.x=i.normal.x>0?t.max.x:t.min.x,dh.y=i.normal.y>0?t.max.y:t.min.y,dh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(dh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tg=new Me,Uh=class s{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Tg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xr),n[i].setFromProjectionMatrix(Tg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new xr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}},Sl=class extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fh=new z,Bh=new z,Eg=new Me,hl=new ks,ph=new ps,Gd=new z,wg=new z,kh=class extends dn{constructor(t=new ii,e=new Sl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Fh.fromBufferAttribute(e,i-1),Bh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fh.distanceTo(Bh);t.setAttribute("lineDistance",new Ze(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ph.copy(n.boundingSphere),ph.applyMatrix4(i),ph.radius+=r,t.ray.intersectsSphere(ph)===!1)return;Eg.copy(i).invert(),hl.copy(t.ray).applyMatrix4(Eg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,m=p-1;g<m;g+=c){let _=h.getX(g),y=h.getX(g+1),b=mh(this,t,hl,l,_,y,g);b&&e.push(b)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(u),_=mh(this,t,hl,l,g,m,p-1);_&&e.push(_)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,m=p-1;g<m;g+=c){let _=mh(this,t,hl,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=mh(this,t,hl,l,p-1,u,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ag=new z,Rg=new z,zh=class extends kh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ag.fromBufferAttribute(e,i),Rg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ag.distanceTo(Rg);t.setAttribute("lineDistance",new Ze(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lo=class extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cg=new Me,Yd=new ks,gh=new ps,_h=new z,bl=class extends dn{constructor(t=new ii,e=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gh.copy(n.boundingSphere),gh.applyMatrix4(i),gh.radius+=r,t.ray.intersectsSphere(gh)===!1)return;Cg.copy(i).invert(),Yd.copy(t.ray).applyMatrix4(Cg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,g=u;p<g;p++){let m=c.getX(p);_h.fromBufferAttribute(d,m),Pg(_h,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,g=u;p<g;p++)_h.fromBufferAttribute(d,p),Pg(_h,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Tl=class extends ni{constructor(t=[],e=ha,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends ni{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends ni{constructor(t,e,n=ts,i,r,a,o=Sn,l=Sn,c,h=Fs,d=1){if(h!==Fs&&h!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},El=class extends zs{constructor(t,e=ts,n=ha,i,r,a=Sn,o=Sn,l,c=Fs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wl=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},si=class s extends ii{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function p(g,m,_,y,b,v,T,E,x,M,C){let w=v/x,N=T/M,D=v/2,V=T/2,P=E/2,G=x+1,F=M+1,O=0,K=0,k=new z;for(let R=0;R<F;R++){let $=R*N-V;for(let rt=0;rt<G;rt++){let Ct=rt*w-D;k[g]=Ct*y,k[m]=$*b,k[_]=P,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[_]=E>0?1:-1,h.push(k.x,k.y,k.z),d.push(rt/x),d.push(1-R/M),O+=1}}for(let R=0;R<M;R++)for(let $=0;$<x;$++){let rt=f+$+G*R,Ct=f+$+G*(R+1),Y=f+($+1)+G*(R+1),lt=f+($+1)+G*R;l.push(rt,Ct,lt),l.push(Ct,Y,lt),K+=6}o.addGroup(u,K,C),u+=K,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class s extends ii{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,g=[],m=n/2,_=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(u,2));function y(){let v=new z,T=new z,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let C=[],w=M/r,N=w*(e-t)+t;for(let D=0;D<=i;D++){let V=D/i,P=V*l+o,G=Math.sin(P),F=Math.cos(P);T.x=N*G,T.y=-w*n+m,T.z=N*F,d.push(T.x,T.y,T.z),v.set(G,x,F).normalize(),f.push(v.x,v.y,v.z),u.push(V,1-w),C.push(p++)}g.push(C)}for(let M=0;M<i;M++)for(let C=0;C<r;C++){let w=g[C][M],N=g[C+1][M],D=g[C+1][M+1],V=g[C][M+1];(t>0||C!==0)&&(h.push(w,N,V),E+=3),(e>0||C!==r-1)&&(h.push(N,D,V),E+=3)}c.addGroup(_,E,0),_+=E}function b(v){let T=p,E=new zt,x=new z,M=0,C=v===!0?t:e,w=v===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*w,0),f.push(0,w,0),u.push(.5,.5),p++;let N=p;for(let D=0;D<=i;D++){let P=D/i*l+o,G=Math.cos(P),F=Math.sin(P);x.x=C*F,x.y=m*w,x.z=C*G,d.push(x.x,x.y,x.z),f.push(0,w,0),E.x=G*.5+.5,E.y=F*.5*w+.5,u.push(E.x,E.y),p++}for(let D=0;D<i;D++){let V=T+D,P=N+D;v===!0?h.push(P,P+1,V):h.push(P+1,P,V),M+=3}c.addGroup(_,M,v===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class s extends ii{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*f-a;for(let b=0;b<c;b++){let v=b*d-r;p.push(v,-y,0),g.push(0,0,1),m.push(b/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let b=y+c*_,v=y+c*(_+1),T=y+1+c*(_+1),E=y+1+c*_;u.push(b,v,E),u.push(v,T,E)}this.setIndex(u),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Gs=class s extends ii{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],f=new z,u=new z,p=new z;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let _=0;_<=i;_++){let y=_/i*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(_/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let _=(i+1)*g+m-1,y=(i+1)*(g-1)+m-1,b=(i+1)*(g-1)+m,v=(i+1)*g+m;l.push(_,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};w_={clone:fa,merge:Xn},Ny=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ms=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ny,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fa(t.uniforms),this.uniformsGroups=Dy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gh=class extends ms{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pn=class extends bn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ia('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ia('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Al=class extends ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=nu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vh=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hh=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Lr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wh=class extends Lr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xd:r=t,o=2*e-n;break;case qd:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xd:a=t,l=2*n-e;break;case qd:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,_=-f*m+2*f*g-f*p,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,b=(-1-u)*m+(1.5+u)*g+.5*p,v=u*m-u*g;for(let T=0;T!==o;++T)r[T]=_*a[h+T]+y*a[c+T]+b*a[l+T]+v*a[d+T];return r}},Xh=class extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},qh=class extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Yh=class extends Lr{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],_=u*f+p*2,y=d[_],b=d[_+1],v=t*f+p*2,T=h[v],E=h[v+1],x=Fy(n,e,y,T,i);r[p]=A_(x,g,b,E,m)}return r}};Ci=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ka(e,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ka(t.times,Array),values:Ka(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),xh(t.settings)&&(n.settings={inTangents:Ka(t.settings.inTangents,Array),outTangents:Ka(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dl:e=this.InterpolantFactoryMethodDiscrete;break;case Ih:e=this.InterpolantFactoryMethodLinear;break;case Lh:e=this.InterpolantFactoryMethodSmooth;break;case Hd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dl;case this.InterpolantFactoryMethodLinear:return Ih;case this.InterpolantFactoryMethodSmooth:return Lh;case this.InterpolantFactoryMethodBezier:return Hd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;xh(this.settings)&&(Dg(this.settings.inTangents,t),Dg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;xh(this.settings)&&(Ng(this.settings.inTangents,t),Ng(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&jx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lh,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let g=e[d+p];if(g!==e[f+p]||g!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,xh(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Ih;Mr=class extends Ci{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=dl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;Zh=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}};Zh.prototype.ValueTypeName="color";Jh=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}};Jh.prototype.ValueTypeName="number";$h=class extends Lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rl=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new $h(this.times,this.values,this.getValueSize(),t)}};Rl.prototype.ValueTypeName="quaternion";Rl.prototype.InterpolantFactoryMethodSmooth=void 0;Sr=class extends Ci{constructor(t,e,n){super(t,e,n)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=dl;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;Kh=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}};Kh.prototype.ValueTypeName="vector";jh=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R_=new jh,Qh=class{constructor(t){this.manager=t!==void 0?t:R_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qh.DEFAULT_MATERIAL_NAME="__DEFAULT";co=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vd=new Me,Og=new z,Ug=new z,Cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Og.setFromMatrixPosition(t.matrixWorld),e.position.copy(Og),Ug.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ug),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===no||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yh=new z,vh=new Ai,us=new z,Pl=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yh,vh,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yh,vh,us.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yh,vh,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yh,vh,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gr=new z,Fg=new zt,Bg=new zt,Mn=class extends Pl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gr.x,gr.y).multiplyScalar(-t/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-t/gr.z)}getViewSize(t,e){return this.getViewBounds(t,Fg,Bg),e.subVectors(Bg,Fg)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zd=class extends Cl{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends co{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Il=class extends Pl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jd=class extends Cl{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Jd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Dl=class extends co{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},ja=-90,Qa=1,ho=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mn(ja,Qa,t,e);i.layers=this.layers,this.add(i);let r=new Mn(ja,Qa,t,e);r.layers=this.layers,this.add(r);let a=new Mn(ja,Qa,t,e);a.layers=this.layers,this.add(a);let o=new Mn(ja,Qa,t,e);o.layers=this.layers,this.add(o);let l=new Mn(ja,Qa,t,e);l.layers=this.layers,this.add(l);let c=new Mn(ja,Qa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tu=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wp="\\[\\]\\.:\\/",By=new RegExp("["+wp+"]","g"),Ap="[^"+wp+"]",ky="[^"+wp.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",Ap),Gy=/(WCOD+)?/.source.replace("WCOD",ky),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ap),Hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ap),Wy=new RegExp("^"+zy+Gy+Vy+Hy+"$"),Xy=["material","materials","bones","map"],$d=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(By,"")}static parseTrackName(t){let e=Wy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Xy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=$d;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];C2=new Float32Array(1),kg=new Me,Nl=class{constructor(t,e,n=0,i=1/0){this.ray=new ks(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kg),this}intersectObject(t,e=!0,n=[]){return Kd(t,this,n,e),n.sort(zg),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Kd(t[i],this,n,e);return n.sort(zg),n}};uo=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Np=class Np{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Np.prototype.isMatrix2=!0;jd=Np,Ol=class extends zh{constructor(t=10,e=10,n=4473924,i=8947848){n=new Vt(n),i=new Vt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,u=0,p=-o;f<=e;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let g=f===r?n:i;g.toArray(c,u),u+=3,g.toArray(c,u),u+=3,g.toArray(c,u),u+=3,g.toArray(c,u),u+=3}let h=new ii;h.setAttribute("position",new Ze(l,3)),h.setAttribute("color",new Ze(c,3));let d=new Sl({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ul=class extends Ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function K_(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zy(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}function RM(s,t,e,n,i,r){let a=new Vt(0),o=i===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(y){let b=!1,v=u(y);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,b){let v=u(b);v&&v.isCubeTexture?(c===void 0&&(c=new Kt(new si(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:fa(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j_),c.material.toneMapped=le.getTransfer(v.colorSpace)!==Le,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Kt(new ra(2,2),new ms({name:"BackgroundMaterial",uniforms:fa(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(Hu,Ep(s)),e.buffers.color.setClear(Hu.r,Hu.g,Hu.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:g,dispose:_}}function CM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(N,D,V,P,G){let F=!1,O=d(N,P,V,D);r!==O&&(r=O,c(r.object)),F=u(N,P,V,G),F&&p(N,P,V,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(N,D,V,P),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function d(N,D,V,P){let G=P.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let O=N.isInstancedMesh===!0?N.id:0,K=F[O];K===void 0&&(K={},F[O]=K);let k=K[V.id];k===void 0&&(k={},K[V.id]=k);let R=k[G];return R===void 0&&(R=f(l()),k[G]=R),R}function f(N){let D=[],V=[],P=[];for(let G=0;G<e;G++)D[G]=0,V[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:P,object:N,attributes:{},index:null}}function u(N,D,V,P){let G=r.attributes,F=D.attributes,O=0,K=V.getAttributes();for(let k in K)if(K[k].location>=0){let $=G[k],rt=F[k];if(rt===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor)),$===void 0||$.attribute!==rt||rt&&$.data!==rt.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function p(N,D,V,P){let G={},F=D.attributes,O=0,K=V.getAttributes();for(let k in K)if(K[k].location>=0){let $=F[k];$===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let rt={};rt.attribute=$,$&&$.data&&(rt.data=$.data),G[k]=rt,O++}r.attributes=G,r.attributesNum=O,r.index=P}function g(){let N=r.newAttributes;for(let D=0,V=N.length;D<V;D++)N[D]=0}function m(N){_(N,0)}function _(N,D){let V=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;V[N]=1,P[N]===0&&(s.enableVertexAttribArray(N),P[N]=1),G[N]!==D&&(s.vertexAttribDivisor(N,D),G[N]=D)}function y(){let N=r.newAttributes,D=r.enabledAttributes;for(let V=0,P=D.length;V<P;V++)D[V]!==N[V]&&(s.disableVertexAttribArray(V),D[V]=0)}function b(N,D,V,P,G,F,O){O===!0?s.vertexAttribIPointer(N,D,V,G,F):s.vertexAttribPointer(N,D,V,P,G,F)}function v(N,D,V,P){g();let G=P.attributes,F=V.getAttributes(),O=D.defaultAttributeValues;for(let K in F){let k=F[K];if(k.location>=0){let R=G[K];if(R===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(R=N.instanceColor)),R!==void 0){let $=R.normalized,rt=R.itemSize,Ct=t.get(R);if(Ct===void 0)continue;let Y=Ct.buffer,lt=Ct.type,yt=Ct.bytesPerElement,Tt=lt===s.INT||lt===s.UNSIGNED_INT||R.gpuType===au;if(R.isInterleavedBufferAttribute){let at=R.data,Nt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ue=R.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Pt=0;Pt<k.locationSize;Pt++)_(k.location+Pt,at.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Pt=0;Pt<k.locationSize;Pt++)b(k.location+Pt,rt/k.locationSize,lt,$,Nt*yt,(ue+rt/k.locationSize*Pt)*yt,Tt)}else{if(R.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)_(k.location+at,R.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let at=0;at<k.locationSize;at++)m(k.location+at);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let at=0;at<k.locationSize;at++)b(k.location+at,rt/k.locationSize,lt,$,rt*yt,rt/k.locationSize*at*yt,Tt)}}else if(O!==void 0){let $=O[K];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(k.location,$);break;case 3:s.vertexAttrib3fv(k.location,$);break;case 4:s.vertexAttrib4fv(k.location,$);break;default:s.vertexAttrib1fv(k.location,$)}}}}y()}function T(){C();for(let N in n){let D=n[N];for(let V in D){let P=D[V];for(let G in P){let F=P[G];for(let O in F)h(F[O].object),delete F[O];delete P[G]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let V in D){let P=D[V];for(let G in P){let F=P[G];for(let O in F)h(F[O].object),delete F[O];delete P[G]}}delete n[N.id]}function x(N){for(let D in n){let V=n[D];for(let P in V){let G=V[P];if(G[N.id]===void 0)continue;let F=G[N.id];for(let O in F)h(F[O].object),delete F[O];delete G[N.id]}}}function M(N){for(let D in n){let V=n[D],P=N.isInstancedMesh===!0?N.id:0,G=V[P];if(G!==void 0){for(let F in G){let O=G[F];for(let K in O)h(O[K].object),delete O[K];delete G[F]}delete V[P],Object.keys(V).length===0&&delete n[D]}}}function C(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function PM(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function IM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==ns&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fi&&x!==Gi&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:E}}function DM(s){let t=this,e=null,n=0,i=!1,r=!1,a=new wi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,v=_.clippingState||null;l.value=v,v=h(p,f,b,u);for(let T=0;T!==b;++T)v[T]=e[T];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=u+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let b=0,v=u;b!==g;++b,v+=4)a.copy(d[b]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function P_(s,t,e){return new Jl(s,{minFilter:Vs,generateMipmaps:t,type:es,colorSpace:pl,depthBuffer:e})}function $l(s,t,e){return new ms({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Rn,blending:oa,depthTest:!1,depthWrite:!1})}function kM(){return $l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q_}u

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
	`)}function zM(){return $l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t3}},`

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
	`)}function GM(){return $l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OM}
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
	`)}function I_(){return $l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function D_(){return $l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function VM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===iu||u===su)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Jl(p.height);return g.fromEquirectangularTexture(s,f),t.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===iu||u===su,g=u===ha||u===mo;if(p||g){let m=e.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Ar(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new Ar(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===iu?f.mapping=ha:u===su&&(f.mapping=mo),f}function l(f){let u=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function HM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ia("WebGLRenderer: "+n+" extension not supported."),i}}}function WM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.array.length:m.array.length/3-1,b=m.count>=65535?yl:xl,v=new b(Math.ceil(y/3)*6,1),T=v.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,C=0;M<y;M+=3){let w=x[M+0],N=x[M+1],D=x[M+2];T[C++]=w,T[C++]=N,T[C++]=N,T[C++]=D,T[C++]=D,T[C++]=w}}else{_=m.version;for(let x=0,M=0;x<y;x+=3){let C=x+0,w=x+1,N=x+2;T[M++]=C,T[M++]=w,T[M++]=w,T[M++]=N,T[M++]=N,T[M++]=C}}v.version=_;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function XM(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let g=0;for(let m=0;m<u;m++)g+=f[m];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function YM(s,t,e){let n=new WeakMap,i=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let v=o.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*d),x=new _l(E,v,T,d);x.type=Gi,x.needsUpdate=!0;let M=b*4;for(let w=0;w<d;w++){let N=m[w],D=_[w],V=y[w],P=v*T*4*w;for(let G=0;G<N.count;G++){let F=G*M;u===!0&&(i.fromBufferAttribute(N,G),E[P+F+0]=i.x,E[P+F+1]=i.y,E[P+F+2]=i.z,E[P+F+3]=0),p===!0&&(i.fromBufferAttribute(D,G),E[P+F+4]=i.x,E[P+F+5]=i.y,E[P+F+6]=i.z,E[P+F+7]=0),g===!0&&(i.fromBufferAttribute(V,G),E[P+F+8]=i.x,E[P+F+9]=i.y,E[P+F+10]=i.z,E[P+F+11]=V.itemSize===4?i.w:1)}}f={count:d,texture:x,size:new zt(v,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ZM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function $M(s,t,e,n,i,r){let a=new Ri(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ii;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new Gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Kt(h,d),u=new Il(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,b=[],v=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(T,E)}},this.setEffects=function(T){b=T,v=b.length>0&&b[0].isRenderPass===!0;let E=a.width,x=a.height;b.length>0&&o===null&&(o=new Ri(E,x,{type:es,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(E,x,{type:es,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&b.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new zs(E,x),r===!0&&(c.format=Hs,c.type=ua)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<b.length;C++){let w=b[C];w.setSize&&w.setSize(E,x),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===_s&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return v===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=_s,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=_,m=!0;let x=a,M=o;for(let C=0;C<b.length;C++){let w=b[C];w.enabled!==!1&&(w.render(T,M,x,E),w.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(p!==T.outputColorSpace||g!==T.toneMapping){p=T.outputColorSpace,g=T.toneMapping,d.defines={},le.getTransfer(p)===Le&&(d.defines.SRGB_TRANSFER="");let C=JM[g];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function vo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=N_[i];if(r===void 0&&(r=new Float32Array(i),N_[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function mn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function gn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Xu(s,t){let e=O_[t];e===void 0&&(e=new Int32Array(t),O_[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function KM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;s.uniform2fv(this.addr,t),gn(e,t)}}function QM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;s.uniform3fv(this.addr,t),gn(e,t)}}function tS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;s.uniform4fv(this.addr,t),gn(e,t)}}function eS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;B_.set(n),s.uniformMatrix2fv(this.addr,!1,B_),gn(e,n)}}function nS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;F_.set(n),s.uniformMatrix3fv(this.addr,!1,F_),gn(e,n)}}function iS(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;U_.set(n),s.uniformMatrix4fv(this.addr,!1,U_),gn(e,n)}}function sS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;s.uniform2iv(this.addr,t),gn(e,t)}}function aS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;s.uniform3iv(this.addr,t),gn(e,t)}}function oS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;s.uniform4iv(this.addr,t),gn(e,t)}}function lS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;s.uniform2uiv(this.addr,t),gn(e,t)}}function hS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;s.uniform3uiv(this.addr,t),gn(e,t)}}function uS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;s.uniform4uiv(this.addr,t),gn(e,t)}}function qu(s){return s.version===0&&(s.compareFunction=yp,s.needsUpdate=!0),s}function fS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=qu(n3):r=e3,e.setTexture2D(t||r,i)}function dS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||r3,i)}function pS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qu(i3):r=a3,e.setTextureCube(t||r,i)}function mS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||s3,i)}function gS(s){switch(s){case 5126:return KM;case 35664:return jM;case 35665:return QM;case 35666:return tS;case 35674:return eS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return rS;case 35668:case 35672:return aS;case 35669:case 35673:return oS;case 5125:return lS;case 36294:return cS;case 36295:return hS;case 36296:return uS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}function _S(s,t){s.uniform1fv(this.addr,t)}function xS(s,t){let e=vo(t,this.size,2);s.uniform2fv(this.addr,e)}function yS(s,t){let e=vo(t,this.size,3);s.uniform3fv(this.addr,e)}function vS(s,t){let e=vo(t,this.size,4);s.uniform4fv(this.addr,e)}function LS(s,t){let e=vo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function MS(s,t){let e=vo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function SS(s,t){let e=vo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bS(s,t){s.uniform1iv(this.addr,t)}function TS(s,t){s.uniform2iv(this.addr,t)}function ES(s,t){s.uniform3iv(this.addr,t)}function wS(s,t){s.uniform4iv(this.addr,t)}function AS(s,t){s.uniform1uiv(this.addr,t)}function RS(s,t){s.uniform2uiv(this.addr,t)}function CS(s,t){s.uniform3uiv(this.addr,t)}function PS(s,t){s.uniform4uiv(this.addr,t)}function IS(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=qu(n3):a=e3;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function DS(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||r3,r[a])}function NS(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=qu(i3):a=a3;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function OS(s,t,e){let n=this.cache,i=t.length,r=Xu(e,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||s3,r[a])}function US(s){switch(s){case 5126:return _S;case 35664:return xS;case 35665:return yS;case 35666:return vS;case 35674:return LS;case 35675:return MS;case 35676:return SS;case 5124:case 35670:return bS;case 35667:case 35671:return TS;case 35668:case 35672:return ES;case 35669:case 35673:return wS;case 5125:return AS;case 36294:return RS;case 36295:return CS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return IS;case 35679:case 36299:case 36307:return DS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return OS}}function k_(s,t){s.seq.push(t),s.map[t.id]=t}function FS(s,t,e){let n=s.name,i=n.length;for(Up.lastIndex=0;;){let r=Up.exec(n),a=Up.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){k_(e,c===void 0?new Bp(o,s,t):new kp(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new zp(o),k_(e,d)),e=d}}}function z_(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function zS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function GS(s){le._getMatrix(G_,le.workingColorSpace,s);let t=`mat3( ${G_.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case ml:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function V_(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zS(s.getShaderSource(t),o)}else return r}function VS(s,t){let e=GS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function WS(s,t){let e=HS[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function XS(){le.getLuminanceCoefficients(Wu);let s=Wu.x.toFixed(4),t=Wu.y.toFixed(4),e=Wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zl).join(`
`)}function YS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ZS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zl(s){return s!==""}function H_(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function W_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Gp(s){return s.replace(JS,$S)}function $S(s,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gp(e)}function X_(s){return s.replace(KS,jS)}function jS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function q_(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function tb(s){return QS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function sb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ib[s.combine]||"ENVMAP_BLENDING_NONE"}function rb(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nb(e),d=sb(e),f=qS(e),u=YS(r),p=i.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Zl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Zl).join(`
`),m.length>0&&(m+=`
`)):(g=[q_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zl).join(`
`),m=[q_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?te.tonemapping_pars_fragment:"",e.toneMapping!==_s?WS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,VS("linearToOutputTexel",e.outputColorSpace),XS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zl).join(`
`)),a=Gp(a),a=H_(a,e),a=W_(a,e),o=Gp(o),o=H_(o,e),o=W_(o,e),a=X_(a),o=X_(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+a,b=_+m+o,v=z_(i,i.VERTEX_SHADER,y),T=z_(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(w){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(v)||"",V=i.getShaderInfoLog(T)||"",P=N.trim(),G=D.trim(),F=V.trim(),O=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,T);else{let k=V_(i,v,"vertex"),R=V_(i,T,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+k+`
`+R)}else P!==""?kt("WebGLProgram: Program Info Log:",P):(G===""||F==="")&&(K=!1);K&&(w.diagnostics={runnable:O,programLog:P,vertexShader:{log:G,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(v),i.deleteShader(T),x=new xo(i,p),M=ZS(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,BS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}function ob(s){return s===wr||s===Wl||s===Xl}function lb(s,t,e,n,i,r){let a=new ao,o=new Vp,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,w,N,D){let V=w.fog,P=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||G,F),K=f[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&kt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let R=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=R!==void 0?R.length:0,rt=0;P.morphAttributes.position!==void 0&&(rt=1),P.morphAttributes.normal!==void 0&&(rt=2),P.morphAttributes.color!==void 0&&(rt=3);let Ct,Y,lt,yt;if(K){let nt=ys[K];Ct=nt.vertexShader,Y=nt.fragmentShader}else{Ct=x.vertexShader,Y=x.fragmentShader;let nt=o.getVertexShaderStage(x),At=o.getFragmentShaderStage(x);o.update(x,nt,At),lt=nt.id,yt=At.id}let Tt=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,Pt=!!x.map,St=!!x.matcap,bt=!!O,Et=bt&&O.isPMREMTexture===!0,jt=!!x.aoMap,Wt=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,se=!!x.normalMap,Qe=!!x.displacementMap,Ee=!!x.emissiveMap,ce=!!x.metalnessMap,Ge=!!x.roughnessMap,$e=x.anisotropy>0,B=x.clearcoat>0,me=x.diffuseRoughness>0,fe=x.dispersion>0,Xt=x.retroreflectivity>0,pt=x.iridescence>0,pe=x.sheen>0,Ft=x.transmission>0,Gt=$e&&!!x.anisotropyMap,A=B&&!!x.clearcoatMap,L=B&&!!x.clearcoatNormalMap,W=B&&!!x.clearcoatRoughnessMap,ot=me&&!!x.diffuseRoughnessMap,it=pt&&!!x.iridescenceMap,dt=pt&&!!x.iridescenceThicknessMap,xt=pe&&!!x.sheenColorMap,X=pe&&!!x.sheenRoughnessMap,tt=!!x.specularMap,ut=!!x.specularColorMap,I=!!x.specularIntensityMap,Q=Ft&&!!x.transmissionMap,j=Ft&&!!x.thicknessMap,mt=!!x.gradientMap,ht=!!x.alphaMap,gt=x.alphaTest>0,ct=!!x.alphaHash,_t=!!x.extensions,st=_s;x.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(st=s.toneMapping);let et=Et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,vt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:Y,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:St,envMap:bt,envMapMode:bt&&O.mapping,envMapPMREM:Et,envMapMaxLod:Et?et.length-1:null,envMapSize:Et?et[0].width:null,aoMap:jt,lightMap:Wt,bumpMap:Z,normalMap:se,displacementMap:Qe,emissiveMap:Ee,normalMapObjectSpace:se&&x.normalMapType===f_,normalMapTangentSpace:se&&x.normalMapType===ql,packedNormalMap:se&&x.normalMapType===ql&&ob(x.normalMap.format),metalnessMap:ce,roughnessMap:Ge,anisotropy:$e,anisotropyMap:Gt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:L,clearcoatRoughnessMap:W,diffuseRoughness:me,diffuseRoughnessMap:ot,dispersion:fe,retroreflection:Xt,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:pe,sheenColorMap:xt,sheenRoughnessMap:X,specularMap:tt,specularColorMap:ut,specularIntensityMap:I,transmission:Ft,transmissionMap:Q,thicknessMap:j,gradientMap:mt,opaque:x.transparent===!1&&x.blending===po&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:ct,combine:x.combine,mapUv:Pt&&u(x.map.channel),aoMapUv:jt&&u(x.aoMap.channel),lightMapUv:Wt&&u(x.lightMap.channel),bumpMapUv:Z&&u(x.bumpMap.channel),normalMapUv:se&&u(x.normalMap.channel),displacementMapUv:Qe&&u(x.displacementMap.channel),emissiveMapUv:Ee&&u(x.emissiveMap.channel),metalnessMapUv:ce&&u(x.metalnessMap.channel),roughnessMapUv:Ge&&u(x.roughnessMap.channel),anisotropyMapUv:Gt&&u(x.anisotropyMap.channel),clearcoatMapUv:A&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:L&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&u(x.sheenRoughnessMap.channel),specularMapUv:tt&&u(x.specularMap.channel),specularColorMapUv:ut&&u(x.specularColorMap.channel),specularIntensityMapUv:I&&u(x.specularIntensityMap.channel),transmissionMapUv:Q&&u(x.transmissionMap.channel),thicknessMapUv:j&&u(x.thicknessMap.channel),alphaMapUv:ht&&u(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(se||$e),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Pt||ht),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:Ee&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gs,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&x.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(M,x),_(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=f[x.type],C;if(M){let w=ys[M];C=w_.clone(w.uniforms)}else C=x.uniforms;return C}function b(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new rb(s,M,x,i),c.push(C),h.set(M,C)),C}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:E}}function cb(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Y_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Z_(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,g,m,_){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:_},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=a(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=m,y.group=_),t++,y}function l(f,u,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let b=o(f,u,p,g,m,_);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(f,u,p,g,m,_){let y=o(f,u,p,g,m,_);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||hb),n.length>1&&n.sort(u||Y_),i.length>1&&i.sort(u||Y_)}function d(){for(let f=t,u=s.length;f<u;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function ub(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Z_,s.set(n,[a])):i>=r.length?(a=new Z_,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function fb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function db(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function mb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gb(s){let t=new fb,e=db(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,r=new Me,a=new Me;function o(c){let h=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,p=0,g=0,m=0,_=0,y=0,b=0,v=0,T=0,E=0,x=0,M=0,C=0,w=0;c.sort(mb);for(let D=0,V=c.length;D<V;D++){let P=c[D],G=P.color,F=P.intensity,O=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===wr?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*F,d+=G.g*F,f+=G.b*F;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],F);w++}else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let R=P.shadow,$=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=K;let rt=R.getViewportCount();for(let Ct=0;Ct<rt;Ct++)n.sunShadowMatrix[g+Ct]=R.getMatrix(Ct),n.sunShadowCascade[g+Ct]=R._cascadeData[Ct];g+=rt,p++}n.sun[u]=k,u++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let R=P.shadow,$=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=k,m++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(G).multiplyScalar(F),k.distance=O,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[y]=k;let R=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,R.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=R.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=K,x++}y++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(G).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=k,b++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let R=P.shadow,$=e.get(P);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,$.shadowCameraNear=R.camera.near,$.shadowCameraFar=R.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=P.shadow.matrix,E++}n.point[_]=k,_++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[v]=k,v++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.sunLength!==u||N.directionalLength!==m||N.pointLength!==_||N.spotLength!==y||N.rectAreaLength!==b||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==M||N.numLightProbes!==w)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,N.sunLength=u,N.directionalLength=m,N.pointLength=_,N.spotLength=y,N.rectAreaLength=b,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=w,n.version=pb++)}function l(c,h){let d=0,f=0,u=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(_),d++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),f++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function J_(s){let t=new gb(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _b(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new J_(s),t.set(i,[o])):r>=a.length?(o=new J_(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Mb(s,t,e){let n=new xr,i=new zt,r=new zt,a=new Ue,o=new Vh,l=new Hh,c={},h=e.maxTextureSize,d={[Er]:Rn,[Rn]:Er,[gs]:gs},f=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:xb,fragmentShader:yb}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new ii;p.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fl;let _=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Hg&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fl);let C=s.getRenderTarget(),w=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),D=s.state;D.setBlending(oa),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=_!==this.type;V&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){let F=E[P],O=F.shadow;if(O===void 0){kt("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let K=O.getFrameExtents();i.multiply(K),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,O.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===fo){if(F.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ri(i.x,i.y,{format:wr,type:es,minFilter:ei,magFilter:ei,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new zs(i.x,i.y,Gi),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=Fs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Sn,O.map.depthTexture.magFilter=Sn}else F.isPointLight?(O.map=new Jl(i.x),O.map.depthTexture=new El(i.x,ts)):(O.map=new Ri(i.x,i.y),O.map.depthTexture=new zs(i.x,i.y,ts)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=Fs,this.type===Fl?(O.map.depthTexture.compareFunction=k?xp:_p,O.map.depthTexture.minFilter=ei,O.map.depthTexture.magFilter=ei):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Sn,O.map.depthTexture.magFilter=Sn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let R=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,M);let $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let rt=0;rt<R;rt++){let Ct=O.getCamera(rt);if(F.isPointLight){let Y=O.camera,lt=O.matrix,yt=F.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),Yl.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Yl),Fp.copy(Y.position),Fp.add(vb[rt]),Y.up.copy(Lb[rt]),Y.lookAt(Fp),Y.updateMatrixWorld(),lt.makeTranslation(-Yl.x,-Yl.y,-Yl.z),$_.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix($_,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,rt),s.clear();else{rt===0&&(s.setRenderTarget(O.map),s.clear());let Y=O.getViewport(rt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}n=O.getFrustum(rt),v(x,M,Ct,F,$,this.type)}O.isPointLightShadow!==!0&&this.type===fo&&y(O,M),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(C,w,N)};function y(E,x){let M=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ri(i.x,i.y,{format:wr,type:es}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,M,f,g,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,M,u,g,null)}function b(E,x,M,C){let w=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)w=N;else if(w=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=w.uuid,V=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let G=P[V];G===void 0&&(G=w.clone(),P[V]=G,x.addEventListener("dispose",T)),w=G}if(w.visible=x.visible,w.wireframe=x.wireframe,C===fo?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:d[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=M}return w}function v(E,x,M,C,w,N){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===fo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=t.update(E),G=E.material;if(Array.isArray(G)){let F=P.groups;for(let O=0,K=F.length;O<K;O++){let k=F[O],R=G[k.materialIndex];if(R&&R.visible){let $=b(E,R,C,N);E.onBeforeShadow(s,E,x,M,P,$,k),s.renderBufferDirect(M,null,P,$,E,k),E.onAfterShadow(s,E,x,M,P,$,k)}}}else if(G.visible){let F=b(E,G,C,N);E.onBeforeShadow(s,E,x,M,P,F,null),s.renderBufferDirect(M,null,P,F,E,null),E.onAfterShadow(s,E,x,M,P,F,null)}}let V=E.children;for(let P=0,G=V.length;P<G;P++)v(V[P],x,M,C,w,N)}function T(E){E.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],w=E.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function Sb(s,t){function e(){let I=!1,Q=new Ue,j=null,mt=new Ue(0,0,0,0);return{setMask:function(ht){j!==ht&&!I&&(s.colorMask(ht,ht,ht,ht),j=ht)},setLocked:function(ht){I=ht},setClear:function(ht,gt,ct,_t,st){st===!0&&(ht*=_t,gt*=_t,ct*=_t),Q.set(ht,gt,ct,_t),mt.equals(Q)===!1&&(s.clearColor(ht,gt,ct,_t),mt.copy(Q))},reset:function(){I=!1,j=null,mt.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,j=null,mt=null,ht=null;return{setReversed:function(gt){if(Q!==gt){let ct=t.get("EXT_clip_control");gt?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),Q=gt;let _t=ht;ht=null,this.setClear(_t)}},getReversed:function(){return Q},setTest:function(gt){gt?at(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(gt){j!==gt&&!I&&(s.depthMask(gt),j=gt)},setFunc:function(gt){if(Q&&(gt=S_[gt]),mt!==gt){switch(gt){case Sh:s.depthFunc(s.NEVER);break;case bh:s.depthFunc(s.ALWAYS);break;case Th:s.depthFunc(s.LESS);break;case eo:s.depthFunc(s.LEQUAL);break;case Eh:s.depthFunc(s.EQUAL);break;case wh:s.depthFunc(s.GEQUAL);break;case Ah:s.depthFunc(s.GREATER);break;case Rh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}mt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){ht!==gt&&(ht=gt,Q&&(gt=1-gt),s.clearDepth(gt))},reset:function(){I=!1,j=null,mt=null,ht=null,Q=!1}}}function i(){let I=!1,Q=null,j=null,mt=null,ht=null,gt=null,ct=null,_t=null,st=null;return{setTest:function(et){I||(et?at(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(et){Q!==et&&!I&&(s.stencilMask(et),Q=et)},setFunc:function(et,vt,nt){(j!==et||mt!==vt||ht!==nt)&&(s.stencilFunc(et,vt,nt),j=et,mt=vt,ht=nt)},setOp:function(et,vt,nt){(gt!==et||ct!==vt||_t!==nt)&&(s.stencilOp(et,vt,nt),gt=et,ct=vt,_t=nt)},setLocked:function(et){I=et},setClear:function(et){st!==et&&(s.clearStencil(et),st=et)},reset:function(){I=!1,Q=null,j=null,mt=null,ht=null,gt=null,ct=null,_t=null,st=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],g=null,m=!1,_=null,y=null,b=null,v=null,T=null,E=null,x=null,M=new Vt(0,0,0),C=0,w=!1,N=null,D=null,V=null,P=null,G=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=K>=2);let R=null,$={},rt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Y=new Ue().fromArray(rt),lt=new Ue().fromArray(Ct);function yt(I,Q,j,mt){let ht=new Uint8Array(4),gt=s.createTexture();s.bindTexture(I,gt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<j;ct++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(Q+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return gt}let Tt={};Tt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(eo),Z(!1),se(Qd),at(s.CULL_FACE),jt(oa);function at(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Nt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function ue(I,Q){return f[I]!==Q?(s.bindFramebuffer(I,Q),f[I]=Q,I===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),I===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Pt(I,Q){let j=p,mt=!1;if(I){j=u.get(Q),j===void 0&&(j=[],u.set(Q,j));let ht=I.textures;if(j.length!==ht.length||j[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,ct=ht.length;gt<ct;gt++)j[gt]=s.COLOR_ATTACHMENT0+gt;j.length=ht.length,mt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,mt=!0);mt&&s.drawBuffers(j)}function St(I){return g!==I?(s.useProgram(I),g=I,!0):!1}let bt={[la]:s.FUNC_ADD,[Xg]:s.FUNC_SUBTRACT,[qg]:s.FUNC_REVERSE_SUBTRACT};bt[Yg]=s.MIN,bt[Zg]=s.MAX;let Et={[Jg]:s.ZERO,[$g]:s.ONE,[Kg]:s.SRC_COLOR,[np]:s.SRC_ALPHA,[i_]:s.SRC_ALPHA_SATURATE,[e_]:s.DST_COLOR,[Qg]:s.DST_ALPHA,[jg]:s.ONE_MINUS_SRC_COLOR,[ip]:s.ONE_MINUS_SRC_ALPHA,[n_]:s.ONE_MINUS_DST_COLOR,[t_]:s.ONE_MINUS_DST_ALPHA,[s_]:s.CONSTANT_COLOR,[r_]:s.ONE_MINUS_CONSTANT_COLOR,[a_]:s.CONSTANT_ALPHA,[o_]:s.ONE_MINUS_CONSTANT_ALPHA};function jt(I,Q,j,mt,ht,gt,ct,_t,st,et){if(I===oa){m===!0&&(Nt(s.BLEND),m=!1);return}if(m===!1&&(at(s.BLEND),m=!0),I!==Wg){if(I!==_||et!==w){if((y!==la||T!==la)&&(s.blendEquation(s.FUNC_ADD),y=la,T=la),et)switch(I){case po:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bl:s.blendFunc(s.ONE,s.ONE);break;case tp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ep:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case po:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tp:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ep:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}b=null,v=null,E=null,x=null,M.set(0,0,0),C=0,_=I,w=et}return}ht=ht||Q,gt=gt||j,ct=ct||mt,(Q!==y||ht!==T)&&(s.blendEquationSeparate(bt[Q],bt[ht]),y=Q,T=ht),(j!==b||mt!==v||gt!==E||ct!==x)&&(s.blendFuncSeparate(Et[j],Et[mt],Et[gt],Et[ct]),b=j,v=mt,E=gt,x=ct),(_t.equals(M)===!1||st!==C)&&(s.blendColor(_t.r,_t.g,_t.b,st),M.copy(_t),C=st),_=I,w=!1}function Wt(I,Q){I.side===gs?Nt(s.CULL_FACE):at(s.CULL_FACE);let j=I.side===Rn;Q&&(j=!j),Z(j),I.blending===po&&I.transparent===!1?jt(oa):jt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let mt=I.stencilWrite;o.setTest(mt),mt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function se(I){I!==Gg?(at(s.CULL_FACE),I!==D&&(I===Qd?s.cullFace(s.BACK):I===Vg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),D=I}function Qe(I){I!==V&&(O&&s.lineWidth(I),V=I)}function Ee(I,Q,j){I?(at(s.POLYGON_OFFSET_FILL),(P!==Q||G!==j)&&(P=Q,G=j,a.getReversed()&&(Q=-Q,j=-j),s.polygonOffset(Q,j))):Nt(s.POLYGON_OFFSET_FILL)}function ce(I){I?at(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Ge(I){I===void 0&&(I=s.TEXTURE0+F-1),R!==I&&(s.activeTexture(I),R=I)}function $e(I,Q,j){j===void 0&&(R===null?j=s.TEXTURE0+F-1:j=R);let mt=$[j];mt===void 0&&(mt={type:void 0,texture:void 0},$[j]=mt),(mt.type!==I||mt.texture!==Q)&&(R!==j&&(s.activeTexture(j),R=j),s.bindTexture(I,Q||Tt[I]),mt.type=I,mt.texture=Q)}function B(){let I=$[R];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function me(){try{s.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Xt(){try{s.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function pt(){try{s.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Ft(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Gt(){try{s.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function L(){try{s.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function W(){try{s.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ot(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function it(I,Q){d[I]!==Q&&(s.pixelStorei(I,Q),d[I]=Q)}function dt(I){Y.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function xt(I){lt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function X(I,Q){let j=c.get(Q);j===void 0&&(j=new WeakMap,c.set(Q,j));let mt=j.get(I);mt===void 0&&(mt=s.getUniformBlockIndex(Q,I.name),s.uniformBlockBinding(Q,mt,mt),j.set(I,mt))}function tt(I,Q,j){let ht=c.get(Q).get(I);l[ht]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,j),l[ht]=j)}function ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},R=null,$={},f={},l={},u=new WeakMap,p=[],g=null,m=!1,_=null,y=null,b=null,v=null,T=null,E=null,x=null,M=new Vt(0,0,0),C=0,w=!1,N=null,D=null,V=null,P=null,G=null,Y.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Nt,bindFramebuffer:ue,drawBuffers:Pt,useProgram:St,setBlending:jt,setMaterial:Wt,setFlipSided:Z,setCullFace:se,setLineWidth:Qe,setPolygonOffset:Ee,setScissorTest:ce,activeTexture:Ge,bindTexture:$e,unbindTexture:B,compressedTexImage2D:me,compressedTexImage3D:fe,texImage2D:L,texImage3D:W,pixelStorei:it,getParameter:ot,updateUBOMapping:X,uniformBlockBinding:tt,texStorage2D:Gt,texStorage3D:A,texSubImage2D:Xt,texSubImage3D:pt,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ft,scissor:dt,viewport:xt,reset:ut}}function bb(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,g=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,L){return m?new OffscreenCanvas(A,L):gl("canvas")}function y(A,L,W){let ot=1,it=Gt(A);if((it.width>W||it.height>W)&&(ot=W/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(ot*it.width),xt=Math.floor(ot*it.height);f===void 0&&(f=_(dt,xt));let X=L?_(dt,xt):f;return X.width=dt,X.height=xt,X.getContext("2d").drawImage(A,0,0,dt,xt),kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+xt+")."),X}else return"data"in A&&kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function b(A){return A.generateMipmaps}function v(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,L,W,ot,it,dt=!1){if(A!==null){if(s[A]!==void 0)return s[A];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=L;if(L===s.RED&&(W===s.FLOAT&&(X=s.R32F),W===s.HALF_FLOAT&&(X=s.R16F),W===s.UNSIGNED_BYTE&&(X=s.R8),W===s.UNSIGNED_SHORT&&xt&&(X=xt.R16_EXT),W===s.SHORT&&xt&&(X=xt.R16_SNORM_EXT)),L===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.R8UI),W===s.UNSIGNED_SHORT&&(X=s.R16UI),W===s.UNSIGNED_INT&&(X=s.R32UI),W===s.BYTE&&(X=s.R8I),W===s.SHORT&&(X=s.R16I),W===s.INT&&(X=s.R32I)),L===s.RG&&(W===s.FLOAT&&(X=s.RG32F),W===s.HALF_FLOAT&&(X=s.RG16F),W===s.UNSIGNED_BYTE&&(X=s.RG8),W===s.UNSIGNED_SHORT&&xt&&(X=xt.RG16_EXT),W===s.SHORT&&xt&&(X=xt.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RG8UI),W===s.UNSIGNED_SHORT&&(X=s.RG16UI),W===s.UNSIGNED_INT&&(X=s.RG32UI),W===s.BYTE&&(X=s.RG8I),W===s.SHORT&&(X=s.RG16I),W===s.INT&&(X=s.RG32I)),L===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGB8UI),W===s.UNSIGNED_SHORT&&(X=s.RGB16UI),W===s.UNSIGNED_INT&&(X=s.RGB32UI),W===s.BYTE&&(X=s.RGB8I),W===s.SHORT&&(X=s.RGB16I),W===s.INT&&(X=s.RGB32I)),L===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),W===s.UNSIGNED_INT&&(X=s.RGBA32UI),W===s.BYTE&&(X=s.RGBA8I),W===s.SHORT&&(X=s.RGBA16I),W===s.INT&&(X=s.RGBA32I)),L===s.RGB&&(W===s.UNSIGNED_SHORT&&xt&&(X=xt.RGB16_EXT),W===s.SHORT&&xt&&(X=xt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),L===s.RGBA){let tt=dt?ml:le.getTransfer(it);W===s.FLOAT&&(X=s.RGBA32F),W===s.HALF_FLOAT&&(X=s.RGBA16F),W===s.UNSIGNED_BYTE&&(X=tt===Le?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&xt&&(X=xt.RGBA16_EXT),W===s.SHORT&&xt&&(X=xt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(A,L){let W;return A?L===null||L===ts||L===ua?W=s.DEPTH24_STENCIL8:L===Gi?W=s.DEPTH32F_STENCIL8:L===go&&(W=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ts||L===ua?W=s.DEPTH_COMPONENT24:L===Gi?W=s.DEPTH_COMPONENT32F:L===go&&(W=s.DEPTH_COMPONENT16),W}function M(A,L){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Sn&&A.minFilter!==ei?Math.log2(Math.max(L.width,L.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?L.mipmaps.length:1}function C(A){let L=new WeakRef(A);n.get(A).__ref=L,p.add(L),g.register(A,L,L)}function w(A){let L=n.get(A).__ref;L!==void 0&&(p.delete(L),g.unregister(L))}function N(A){V(A.target)}function D(A){P(A.target)}function V(A){A.removeEventListener("dispose",N),w(A),F(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",D),w(A),K(A)}function G(){for(let A of p){let L=A.deref();L!==void 0&&(L.isRenderTarget===!0?P(L):V(L))}p.clear(),d.clear()}function F(A){let L=n.get(A);if(L.__webglInit===void 0)return;let W=A.source,ot=u.get(W);if(ot){let it=ot[L.__cacheKey];it.usedTimes--,it.usedTimes===0&&O(A),Object.keys(ot).length===0&&u.delete(W)}n.remove(A)}function O(A){let L=n.get(A);s.deleteTexture(L.__webglTexture);let W=A.source,ot=u.get(W);delete ot[L.__cacheKey],a.memory.textures--}function K(A){let L=n.get(A);L.__depthDisposeCallback&&L.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&V(W),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(L.__webglFramebuffer[it]))for(let dt=0;dt<L.__webglFramebuffer[it].length;dt++)s.deleteFramebuffer(L.__webglFramebuffer[it][dt]);else s.deleteFramebuffer(L.__webglFramebuffer[it]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[it])}else{if(Array.isArray(L.__webglFramebuffer))for(let it=0;it<L.__webglFramebuffer.length;it++)s.deleteFramebuffer(L.__webglFramebuffer[it]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let it=0;it<L.__webglColorRenderbuffer.length;it++)L.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[it]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ot=A.textures;for(let it=0,dt=ot.length;it<dt;it++){let xt=n.get(ot[it]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(A)}let k=0;function R(){k=0}function $(){return k}function rt(A){k=A}function Ct(){let A=k;return A>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,A}function Y(A){let L=[];return L.push(A.wrapS),L.push(A.wrapT),L.push(A.wrapR||0),L.push(A.magFilter),L.push(A.minFilter),L.push(A.anisotropy),L.push(A.internalFormat),L.push(A.format),L.push(A.type),L.push(A.generateMipmaps),L.push(A.mipmapsAutoUpdate),L.push(A.premultiplyAlpha),L.push(A.flipY),L.push(A.unpackAlignment),L.push(A.colorSpace),L.join()}function lt(A,L){let W=n.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let ot=A.image;if(ot===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(W,A,L);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+L)}function yt(A,L){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Wt(W,A,L);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+L)}function Tt(A,L){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Wt(W,A,L);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+L)}function at(A,L){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Z(W,A,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+L)}let Nt={[Ch]:s.REPEAT,[fs]:s.CLAMP_TO_EDGE,[Ph]:s.MIRRORED_REPEAT},ue={[Sn]:s.NEAREST,[h_]:s.NEAREST_MIPMAP_NEAREST,[kl]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[ru]:s.LINEAR_MIPMAP_NEAREST,[Vs]:s.LINEAR_MIPMAP_LINEAR},Pt={[p_]:s.NEVER,[yp]:s.ALWAYS,[m_]:s.LESS,[_p]:s.LEQUAL,[g_]:s.EQUAL,[xp]:s.GEQUAL,[__]:s.GREATER,[x_]:s.NOTEQUAL};function St(A,L){if(L.type===Gi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===ei||L.magFilter===ru||L.magFilter===kl||L.magFilter===Vs||L.minFilter===ei||L.minFilter===ru||L.minFilter===kl||L.minFilter===Vs)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Nt[L.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Nt[L.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Nt[L.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ue[L.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ue[L.minFilter]),L.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Sn||L.minFilter!==kl&&L.minFilter!==Vs||L.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function bt(A,L){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,L.addEventListener("dispose",N),C(L));let ot=L.source,it=u.get(ot);it===void 0&&(it={},u.set(ot,it));let dt=Y(L);if(dt!==A.__cacheKey){it[dt]===void 0&&(it[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[dt].usedTimes++;let xt=it[A.__cacheKey];xt!==void 0&&(it[A.__cacheKey].usedTimes--,xt.usedTimes===0&&O(L)),A.__cacheKey=dt,A.__webglTexture=it[dt].texture}return W}function Et(A,L,W){return Math.floor(Math.floor(A/W)/L)}function jt(A,L,W,ot){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,W,ot,L.data);else{dt.sort((I,Q)=>I.start-Q.start);let xt=0;for(let I=1;I<dt.length;I++){let Q=dt[xt],j=dt[I],mt=Q.start+Q.count,ht=Et(j.start,L.width,4),gt=Et(Q.start,L.width,4);j.start<=mt+1&&ht===gt&&Et(j.start+j.count-1,L.width,4)===ht?Q.count=Math.max(Q.count,j.start+j.count-Q.start):(++xt,dt[xt]=j)}dt.length=xt+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let I=0,Q=dt.length;I<Q;I++){let j=dt[I],mt=Math.floor(j.start/4),ht=Math.ceil(j.count/4),gt=mt%L.width,ct=Math.floor(mt/L.width),_t=ht,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(s.TEXTURE_2D,0,gt,ct,_t,st,W,ot,L.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function Wt(A,L,W){let ot=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ot=s.TEXTURE_3D);let it=bt(A,L),dt=L.source;e.bindTexture(ot,A.__webglTexture,s.TEXTURE0+W);let xt=n.get(dt);if(dt.version!==xt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let st=le.getPrimaries(le.workingColorSpace),et=L.colorSpace===Ws?null:le.getPrimaries(L.colorSpace),vt=L.colorSpace===Ws||st===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let tt=y(L.image,!1,i.maxTextureSize);tt=Ft(L,tt);let ut=r.convert(L.format,L.colorSpace),I=r.convert(L.type),Q=E(L.internalFormat,ut,I,L.normalized,L.colorSpace,L.isVideoTexture);St(ot,L);let j,mt=L.mipmaps,ht=L.isVideoTexture!==!0,gt=xt.__version===void 0||it===!0,ct=dt.dataReady,_t=M(L,tt);if(L.isDepthTexture)Q=x(L.format===Hs,L.type),gt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,Q,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Q,tt.width,tt.height,0,ut,I,null));else if(L.isDataTexture)if(mt.length>0){ht&&gt&&e.texStorage2D(s.TEXTURE_2D,_t,Q,mt[0].width,mt[0].height);for(let st=0,et=mt.length;st<et;st++)j=mt[st],ht?ct&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,j.width,j.height,ut,I,j.data):e.texImage2D(s.TEXTURE_2D,st,Q,j.width,j.height,0,ut,I,j.data);L.generateMipmaps=!1}else ht?(gt&&e.texStorage2D(s.TEXTURE_2D,_t,Q,tt.width,tt.height),ct&&jt(L,tt,ut,I)):e.texImage2D(s.TEXTURE_2D,0,Q,tt.width,tt.height,0,ut,I,tt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ht&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Q,mt[0].width,mt[0].height,tt.depth);for(let st=0,et=mt.length;st<et;st++)if(j=mt[st],L.format!==ns)if(ut!==null)if(ht){if(ct)if(L.layerUpdates.size>0){let vt=Rp(j.width,j.height,L.format,L.type);for(let nt of L.layerUpdates){let At=j.data.subarray(nt*vt/j.data.BYTES_PER_ELEMENT,(nt+1)*vt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,nt,j.width,j.height,1,ut,At)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,tt.depth,ut,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Q,j.width,j.height,tt.depth,0,j.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,tt.depth,ut,I,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Q,j.width,j.height,tt.depth,0,ut,I,j.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{ht&&gt&&e.texStorage2D(s.TEXTURE_2D,_t,Q,mt[0].width,mt[0].height);for(let st=0,et=mt.length;st<et;st++)j=mt[st],L.format!==ns?ut!==null?ht?ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,j.width,j.height,ut,j.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Q,j.width,j.height,0,j.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?ct&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,j.width,j.height,ut,I,j.data):e.texImage2D(s.TEXTURE_2D,st,Q,j.width,j.height,0,ut,I,j.data)}else if(L.isDataArrayTexture)if(ht){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Q,tt.width,tt.height,tt.depth),ct)if(L.layerUpdates.size>0){let st=Rp(tt.width,tt.height,L.format,L.type);for(let et of L.layerUpdates){let vt=tt.data.subarray(et*st/tt.data.BYTES_PER_ELEMENT,(et+1)*st/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,tt.width,tt.height,1,ut,I,vt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,I,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,tt.width,tt.height,tt.depth,0,ut,I,tt.data);else if(L.isData3DTexture)ht?(gt&&e.texStorage3D(s.TEXTURE_3D,_t,Q,tt.width,tt.height,tt.depth),ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,I,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Q,tt.width,tt.height,tt.depth,0,ut,I,tt.data);else if(L.isFramebufferTexture){if(gt)if(ht)e.texStorage2D(s.TEXTURE_2D,_t,Q,tt.width,tt.height);else{let st=tt.width,et=tt.height;for(let vt=0;vt<_t;vt++)e.texImage2D(s.TEXTURE_2D,vt,Q,st,et,0,ut,I,null),st>>=1,et>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),tt.parentNode!==st){st.appendChild(tt),d.add(L),st.onpaint=et=>{let vt=et.changedElements;for(let nt of d)vt.includes(nt.image)&&(nt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let vt=s.RGBA,nt=s.RGBA,At=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,vt,nt,At,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ht&&gt){let st=Gt(mt[0]);e.texStorage2D(s.TEXTURE_2D,_t,Q,st.width,st.height)}for(let st=0,et=mt.length;st<et;st++)j=mt[st],ht?ct&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ut,I,j):e.texImage2D(s.TEXTURE_2D,st,Q,ut,I,j);L.generateMipmaps=!1}else if(ht){if(gt){let st=Gt(tt);e.texStorage2D(s.TEXTURE_2D,_t,Q,st.width,st.height)}ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,I,tt)}else e.texImage2D(s.TEXTURE_2D,0,Q,ut,I,tt);b(L)&&L.mipmapsAutoUpdate===!0&&v(ot),xt.__version=dt.version,L.onUpdate&&L.onUpdate(L)}A.__version=L.version}function Z(A,L,W){if(L.image.length!==6)return;let ot=bt(A,L),it=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+W);let dt=n.get(it);if(it.version!==dt.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);let xt=le.getPrimaries(le.workingColorSpace),X=L.colorSpace===Ws?null:le.getPrimaries(L.colorSpace),tt=L.colorSpace===Ws||xt===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ut=L.isCompressedTexture||L.image[0].isCompressedTexture,I=L.image[0]&&L.image[0].isDataTexture,Q=[];for(let nt=0;nt<6;nt++)!ut&&!I?Q[nt]=y(L.image[nt],!0,i.maxCubemapSize):Q[nt]=I?L.image[nt].image:L.image[nt],Q[nt]=Ft(L,Q[nt]);let j=Q[0],mt=r.convert(L.format,L.colorSpace),ht=r.convert(L.type),gt=E(L.internalFormat,mt,ht,L.normalized,L.colorSpace),ct=L.isVideoTexture!==!0,_t=dt.__version===void 0||ot===!0,st=it.dataReady,et=M(L,j);St(s.TEXTURE_CUBE_MAP,L);let vt;if(L.isDepthTexture){if(gt=x(L.format===Hs,L.type),_t)if(ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,j.width,j.height);else for(let nt=0;nt<6;nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,gt,j.width,j.height,0,mt,ht,null)}else if(ut){ct&&_t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,et,gt,j.width,j.height);for(let nt=0;nt<6;nt++){vt=Q[nt].mipmaps;for(let At=0;At<vt.length;At++){let re=vt[At];L.format!==ns?mt!==null?ct?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,0,0,re.width,re.height,mt,re.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,gt,re.width,re.height,0,re.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,0,0,re.width,re.height,mt,ht,re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,gt,re.width,re.height,0,mt,ht,re.data)}}}else{if(vt=L.mipmaps,ct&&_t){vt.length>0&&et++;let nt=Gt(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,et,gt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(I){ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Q[nt].width,Q[nt].height,mt,ht,Q[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,gt,Q[nt].width,Q[nt].height,0,mt,ht,Q[nt].data);for(let At=0;At<vt.length;At++){let Zt=vt[At].image[nt].image;ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,0,0,Zt.width,Zt.height,mt,ht,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,gt,Zt.width,Zt.height,0,mt,ht,Zt.data)}}else{ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,mt,ht,Q[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,gt,mt,ht,Q[nt]);for(let At=0;At<vt.length;At++){let re=vt[At];ct?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,0,0,mt,ht,re.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,gt,mt,ht,re.image[nt])}}}b(L)&&L.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),dt.__version=it.version,L.onUpdate&&L.onUpdate(L)}A.__version=L.version}function se(A,L,W,ot,it,dt){let xt=r.convert(W.format,W.colorSpace),X=r.convert(W.type),tt=E(W.internalFormat,xt,X,W.normalized,W.colorSpace),ut=n.get(L),I=n.get(W);if(I.__renderTarget=L,!ut.__hasExternalTextures){let Q=Math.max(1,L.width>>dt),j=Math.max(1,L.height>>dt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,dt,tt,Q,j,L.depth,0,xt,X,null):e.texImage2D(it,dt,tt,Q,j,0,xt,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),pt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,it,I.__webglTexture,0,Xt(L)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,it,I.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(A,L,W){if(s.bindRenderbuffer(s.RENDERBUFFER,A),L.depthBuffer){let ot=L.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,dt=x(L.stencilBuffer,it),xt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt(L),dt,L.width,L.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt(L),dt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,dt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{let ot=L.textures;for(let it=0;it<ot.length;it++){let dt=ot[it],xt=r.convert(dt.format,dt.colorSpace),X=r.convert(dt.type),tt=E(dt.internalFormat,xt,X,dt.normalized,dt.colorSpace);pt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt(L),tt,L.width,L.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt(L),tt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,tt,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(A,L,W){let ot=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(L.depthTexture);it.__renderTarget=L;let dt=ot?L.depthTexture.image[0]:L.depthTexture.image;(!it.__webglTexture||dt.width!==L.width||dt.height!==L.height)&&(dt.width=L.width,dt.height=L.height,L.depthTexture.needsUpdate=!0),ot?at(L.depthTexture,0):lt(L.depthTexture,0);let xt=it.__webglTexture,X=Xt(L),tt=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ut=L.depthTexture.format===Hs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===Fs)pt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,tt,xt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ut,tt,xt,0);else if(L.depthTexture.format===Hs)pt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,tt,xt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,ut,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(A){let L=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ot){let it=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),L.__depthDisposeCallback=it}L.__boundDepthTexture=ot}if(A.depthTexture&&!L.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ee(L.__webglFramebuffer[ot],A,ot);else A.texture.mipmaps.length>0?Ee(L.__webglFramebuffer[0],A,0):Ee(L.__webglFramebuffer,A,0);else if(W){L.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[ot]),L.__webglDepthbuffer[ot]===void 0)L.__webglDepthbuffer[ot]=s.createRenderbuffer(),Qe(L.__webglDepthbuffer[ot],A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),Qe(L.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(A,L,W){let ot=n.get(A);L!==void 0&&se(ot.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ce(A)}function $e(A){let L=A.texture,W=n.get(A),ot=n.get(L);A.addEventListener("dispose",D),C(A);let it=A.textures,dt=A.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=L.version,a.memory.textures++),dt){W.__webglFramebuffer=[];for(let X=0;X<6;X++)if(L.mipmaps.length>0){W.__webglFramebuffer[X]=[];for(let tt=0;tt<L.mipmaps.length;tt++)W.__webglFramebuffer[X][tt]=s.createFramebuffer()}else W.__webglFramebuffer[X]=s.createFramebuffer()}else{if(L.mipmaps.length>0){W.__webglFramebuffer=[];for(let X=0;X<L.mipmaps.length;X++)W.__webglFramebuffer[X]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(xt)for(let X=0,tt=it.length;X<tt;X++){let ut=n.get(it[X]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let X=0;X<it.length;X++){let tt=it[X];W.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[X]);let ut=r.convert(tt.format,tt.colorSpace),I=r.convert(tt.type),Q=E(tt.internalFormat,ut,I,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),j=Xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,Q,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,W.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),St(s.TEXTURE_CUBE_MAP,L);for(let X=0;X<6;X++)if(L.mipmaps.length>0)for(let tt=0;tt<L.mipmaps.length;tt++)se(W.__webglFramebuffer[X][tt],A,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,tt);else se(W.__webglFramebuffer[X],A,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(L)?v(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let X=0,tt=it.length;X<tt;X++){let ut=it[X],I=n.get(ut),Q=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,I.__webglTexture),St(Q,ut),se(W.__webglFramebuffer,A,ut,s.COLOR_ATTACHMENT0+X,Q,0),b(ut)&&v(Q)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,ot.__webglTexture),St(X,L),L.mipmaps.length>0)for(let tt=0;tt<L.mipmaps.length;tt++)se(W.__webglFramebuffer[tt],A,L,s.COLOR_ATTACHMENT0,X,tt);else se(W.__webglFramebuffer,A,L,s.COLOR_ATTACHMENT0,X,0);b(L)?v(X):L.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ce(A)}function B(A){let L=A.textures;for(let W=0,ot=L.length;W<ot;W++){let it=L[W];if(b(it)&&it.mipmapsAutoUpdate===!0){let dt=T(A),xt=n.get(it).__webglTexture;e.bindTexture(dt,xt),v(dt),e.unbindTexture()}}}let me=[];function fe(A){if(A.samples>0){if(pt(A)===!1){let L=A.textures,W=A.width,ot=A.height,it=s.COLOR_BUFFER_BIT,dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(A),X=L.length>1;if(X)for(let ut=0;ut<L.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ut=0;ut<L.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ut]);let I=n.get(L[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,W,ot,0,0,W,ot,it,s.NEAREST),l===!0&&(me.length=0,me.push(s.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&me.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let ut=0;ut<L.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ut]);let I=n.get(L[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let L=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function Xt(A){return Math.min(i.maxSamples,A.samples)}function pt(A){let L=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function pe(A){let L=a.render.frame;h.get(A)!==L&&(h.set(A,L),A.update())}function Ft(A,L){let W=A.colorSpace,ot=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==pl&&W!==Ws&&(le.getTransfer(W)===Le?(ot!==ns||it!==fi)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",W)),L}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=R,this.getTextureUnits=$,this.setTextureUnits=rt,this.setTexture2D=lt,this.setTexture2DArray=yt,this.setTexture3D=Tt,this.setTextureCube=at,this.rebindTextures=Ge,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pt,this.dispose=G}function Tb(s,t){function e(n,i=Ws){let r,a=le.getTransfer(i);if(n===fi)return s.UNSIGNED_BYTE;if(n===ou)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===up)return s.BYTE;if(n===fp)return s.SHORT;if(n===go)return s.UNSIGNED_SHORT;if(n===au)return s.INT;if(n===ts)return s.UNSIGNED_INT;if(n===Gi)return s.FLOAT;if(n===es)return s.HALF_FLOAT;if(n===mp)return s.ALPHA;if(n===gp)return s.RGB;if(n===ns)return s.RGBA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Hs)return s.DEPTH_STENCIL;if(n===cu)return s.RED;if(n===hu)return s.RED_INTEGER;if(n===wr)return s.RG;if(n===uu)return s.RG_INTEGER;if(n===fu)return s.RGBA_INTEGER;if(n===zl||n===Gl||n===Vl||n===Hl)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===du||n===pu||n===mu||n===gu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===du)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_u||n===xu||n===yu||n===vu||n===Lu||n===Wl||n===Mu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_u||n===xu)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vu)return r.COMPRESSED_R11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wl)return r.COMPRESSED_RG11_EAC;if(n===Mu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Su||n===bu||n===Tu||n===Eu||n===wu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Du||n===Nu||n===Ou||n===Uu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Su)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Au)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ru)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Iu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Du)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uu)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fu||n===Bu||n===ku)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fu)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ku)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===Gu||n===Xl||n===Vu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ua?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function Rb(s,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Ep(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,y,b,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&u(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,b):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Rn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Rn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=t.get(_),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ab.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(o3),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,b){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=b*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function u(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Rn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cb(s,t,e,n){let i={},r={};function a(y,b){let v=b.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,b){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=s.createBuffer(),v=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,v,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,x=v.length;E<x;E++){let M=v[E];if(Array.isArray(M))for(let C=0,w=M.length;C<w;C++)h(M[C],E,C,T);else h(M,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,v,T){if(f(y,b,v,T)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let w=x[C],N=g(w,!0);d(w,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function d(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function f(y,b,v,T){let E=y.value,x=b+"_"+v;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let M=T[x],C=!1;for(let w=0;w<E.length;w++)u(E[w],M,w)===!0&&(C=!0);return C}return u(E,T,x)}function u(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let T=b[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,T=16;for(let x=0,M=b.length;x<M;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,N=C.length;w<N;w++){let D=C[w],V=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(b[x])||Array.isArray(D.value),G=v;for(let O=0,K=V.length;O<K;O++){let k=V[O],R=g(k,P),$=v%T,rt=$%R.boundary,Ct=$+rt;v+=rt,Ct!==0&&T-Ct<R.storage&&(v+=T-Ct),O===0&&(G=v),v+=R.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((v-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let E=v%T;return E>0&&(v+=T-E),y.__size=v,y.__cache={},this}function g(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function _(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:_}}function Ib(){return xs===null&&(xs=new vl(Pb,16,16,wr,es),xs.name="DFG_LUT",xs.minFilter=ei,xs.magFilter=ei,xs.wrapS=fs,xs.wrapT=fs,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var Jy,$y,Ky,jy,Qy,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,_v,xv,yv,vv,Lv,Mv,Sv,bv,Tv,Ev,wv,Av,Rv,Cv,Pv,Iv,Dv,Nv,Ov,Uv,Fv,Bv,kv,zv,Gv,Vv,Hv,Wv,Xv,qv,Yv,Zv,Jv,$v,Kv,jv,Qv,tL,eL,nL,iL,sL,rL,aL,oL,lL,cL,hL,uL,fL,dL,pL,mL,gL,_L,xL,yL,vL,LL,ML,SL,bL,TL,EL,wL,AL,RL,CL,PL,IL,DL,NL,OL,UL,FL,BL,kL,zL,GL,VL,HL,WL,XL,qL,YL,ZL,JL,$L,KL,jL,QL,tM,eM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,fM,dM,pM,mM,gM,_M,xM,yM,vM,LM,MM,SM,bM,TM,EM,wM,te,wt,ys,Hu,AM,j_,Jl,C_,NM,OM,Q_,t3,UM,FM,BM,Ar,JM,e3,n3,i3,s3,r3,a3,N_,O_,U_,F_,B_,Bp,kp,zp,Up,xo,BS,kS,G_,HS,Wu,JS,KS,QS,eb,ib,ab,Vp,Hp,pb,xb,yb,vb,Lb,$_,Yl,Fp,Eb,wb,Wp,Xp,Ab,o3,Pb,xs,yo,Lo=On(()=>{Op();Op();Jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$y=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iv=`#ifdef USE_BATCHING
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
#endif`,sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,cv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xv=`#define PI 3.141592653589793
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
} // validated`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ev=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xv=`PhysicalMaterial material;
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
#endif`,qv=`uniform sampler2D dfgLUT;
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
}`,Yv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$v=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eL=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nL=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iL=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sL=`#if defined( USE_POINTS_UV )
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
#endif`,rL=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aL=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oL=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lL=`#if defined( USE_MORPHCOLORS )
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
#endif`,cL=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hL=`#ifdef USE_MORPHTARGETS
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
#endif`,uL=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fL=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dL=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mL=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gL=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_L=`#ifdef USE_NORMALMAP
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
#endif`,xL=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yL=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vL=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LL=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ML=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SL=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bL=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TL=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EL=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wL=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AL=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RL=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DL=`float getShadowMask() {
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
}`,NL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OL=`#ifdef USE_SKINNING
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
#endif`,UL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FL=`#ifdef USE_SKINNING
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
#endif`,BL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VL=`#ifdef USE_TRANSMISSION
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
#endif`,HL=`#ifdef USE_TRANSMISSION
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
#endif`,WL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ZL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JL=`uniform sampler2D t2D;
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
}`,$L=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KL=`uniform float backgroundBlurriness;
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
}`,jL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,eM=`#if DEPTH_PACKING == 3200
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
}`,nM=`#define DISTANCE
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
}`,iM=`#define DISTANCE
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,uM=`#define LAMBERT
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
}`,fM=`#define MATCAP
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
}`,dM=`#define MATCAP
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
}`,pM=`#define NORMAL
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
}`,mM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,xM=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,vM=`#define TOON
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
}`,LM=`#define TOON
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
}`,MM=`uniform float size;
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
}`,SM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,TM=`uniform vec3 color;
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
}`,EM=`uniform float rotation;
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
}`,wM=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Jy,alphahash_pars_fragment:$y,alphamap_fragment:Ky,alphamap_pars_fragment:jy,alphatest_fragment:Qy,alphatest_pars_fragment:tv,aomap_fragment:ev,aomap_pars_fragment:nv,batching_pars_vertex:iv,batching_vertex:sv,begin_vertex:rv,beginnormal_vertex:av,bsdfs:ov,iridescence_fragment:lv,bumpmap_pars_fragment:cv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:fv,clipping_planes_vertex:dv,color_fragment:pv,color_pars_fragment:mv,color_pars_vertex:gv,color_vertex:_v,common:xv,defaultnormal_vertex:yv,displacementmap_pars_vertex:vv,displacementmap_vertex:Lv,emissivemap_fragment:Mv,emissivemap_pars_fragment:Sv,colorspace_fragment:bv,colorspace_pars_fragment:Tv,envmap_fragment:Ev,envmap_common_pars_fragment:wv,envmap_pars_fragment:Av,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:zv,envmap_vertex:Cv,fog_vertex:Pv,fog_pars_vertex:Iv,fog_fragment:Dv,fog_pars_fragment:Nv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Uv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Bv,lights_pars_begin:kv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Vv,lights_phong_fragment:Hv,lights_phong_pars_fragment:Wv,lights_physical_fragment:Xv,lights_physical_pars_fragment:qv,lights_fragment_begin:Yv,lights_fragment_maps:Zv,lights_fragment_end:Jv,lightprobes_pars_fragment:$v,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:jv,logdepthbuf_pars_vertex:Qv,logdepthbuf_vertex:tL,map_fragment:eL,map_pars_fragment:nL,map_particle_fragment:iL,map_particle_pars_fragment:sL,metalnessmap_fragment:rL,metalnessmap_pars_fragment:aL,morphinstance_vertex:oL,morphcolor_vertex:lL,morphnormal_vertex:cL,morphtarget_pars_vertex:hL,morphtarget_vertex:uL,normal_fragment_begin:fL,normal_fragment_maps:dL,normal_pars_fragment:pL,normal_pars_vertex:mL,normal_vertex:gL,normalmap_pars_fragment:_L,clearcoat_normal_fragment_begin:xL,clearcoat_normal_fragment_maps:yL,clearcoat_pars_fragment:vL,iridescence_pars_fragment:LL,opaque_fragment:ML,packing:SL,premultiplied_alpha_fragment:bL,project_vertex:TL,dithering_fragment:EL,dithering_pars_fragment:wL,roughnessmap_fragment:AL,roughnessmap_pars_fragment:RL,shadowmap_pars_fragment:CL,shadowmap_pars_vertex:PL,shadowmap_vertex:IL,shadowmask_pars_fragment:DL,skinbase_vertex:NL,skinning_pars_vertex:OL,skinning_vertex:UL,skinnormal_vertex:FL,specularmap_fragment:BL,specularmap_pars_fragment:kL,tonemapping_fragment:zL,tonemapping_pars_fragment:GL,transmission_fragment:VL,transmission_pars_fragment:HL,uv_pars_fragment:WL,uv_pars_vertex:XL,uv_vertex:qL,worldpos_vertex:YL,background_vert:ZL,background_frag:JL,backgroundCube_vert:$L,backgroundCube_frag:KL,cube_vert:jL,cube_frag:QL,depth_vert:tM,depth_frag:eM,distance_vert:nM,distance_frag:iM,equirect_vert:sM,equirect_frag:rM,linedashed_vert:aM,linedashed_frag:oM,meshbasic_vert:lM,meshbasic_frag:cM,meshlambert_vert:hM,meshlambert_frag:uM,meshmatcap_vert:fM,meshmatcap_frag:dM,meshnormal_vert:pM,meshnormal_frag:mM,meshphong_vert:gM,meshphong_frag:_M,meshphysical_vert:xM,meshphysical_frag:yM,meshtoon_vert:vM,meshtoon_frag:LM,points_vert:MM,points_frag:SM,shadow_vert:bM,shadow_frag:TM,sprite_vert:EM,sprite_frag:wM},wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},ys={basic:{uniforms:Xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Xn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Xn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Xn([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Xn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Xn([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Xn([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Xn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Xn([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ys.physical={uniforms:Xn([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};Hu={r:0,b:0,g:0},AM=new Me,j_=new qt;j_.set(-1,0,0,0,1,0,0,0,1);Jl=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Tl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new si(5,5,5),r=new ms({name:"CubemapFromEquirect",uniforms:fa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:oa});r.uniforms.tEquirect.value=e;let a=new Kt(i,r),o=e.minFilter;return e.minFilter===Vs&&(e.minFilter=ei),new ho(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},C_=256,NM=3,OM=20,Q_=256,t3=16,UM=3,FM=new z,BM=new Vt,Ar=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new Kt(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=FM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(BM));let m=new ho(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(C_,Sp(t))}_fromTexture(t,e){t.mapping===ha||t.mapping===mo?this._setSize(t.image.length===0?C_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=P_(t,!1,!1),n=Math.log2(t)-NM;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=P_(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ha||t.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=D_()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I_()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kM(),this._integrationMaterial=zM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/t3);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-UM)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Q_*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=GM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};JM={[sp]:"LINEAR_TONE_MAPPING",[rp]:"REINHARD_TONE_MAPPING",[ap]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[lp]:"AGX_TONE_MAPPING",[cp]:"NEUTRAL_TONE_MAPPING",[op]:"CUSTOM_TONE_MAPPING"};e3=new ni,n3=new zs(1,1),i3=new El(1),s3=new _l,r3=new Oh,a3=new Tl,N_=[],O_=[],U_=new Float32Array(16),F_=new Float32Array(9),B_=new Float32Array(4);Bp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gS(e.type)}},kp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=US(e.type)}},zp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Up=/(\w+)(\])?(\[|\.)?/g;xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);FS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};BS=37297,kS=0;G_=new qt;HS={[sp]:"Linear",[rp]:"Reinhard",[ap]:"Cineon",[ca]:"ACESFilmic",[lp]:"AgX",[cp]:"Neutral",[op]:"Custom"};Wu=new z;JS=/^[ \t]*#include +<([\w\d./]+)>/gm;KS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;QS={[Fl]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};eb={[mo]:"ENVMAP_MODE_REFRACTION"};ib={[nu]:"ENVMAP_BLENDING_MULTIPLY",[l_]:"ENVMAP_BLENDING_MIX",[c_]:"ENVMAP_BLENDING_ADD"};ab=0,Vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hp(t),e.set(t,n)),n}},Hp=class{constructor(t){this.id=ab++,this.code=t,this.usedTimes=0}};pb=0;xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yb=`uniform sampler2D shadow_pass;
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
}`,vb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Lb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],$_=new Me,Yl=new z,Fp=new z;Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wb=`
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

}`,Wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ms({vertexShader:Eb,fragmentShader:wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xp=class extends Ki{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new Wp,_={},y=e.getContextAttributes(),b=null,v=null,T=[],E=[],x=new zt,M=null,C=null,w=new Mn;w.viewport=new Ue;let N=new Mn;N.viewport=new Ue;let D=[w,N],V=new tu,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=T[Y];return lt===void 0&&(lt=new oo,T[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=T[Y];return lt===void 0&&(lt=new oo,T[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=T[Y];return lt===void 0&&(lt=new oo,T[Y]=lt),lt.getHandSpace()};function F(Y){let lt=E.indexOf(Y.inputSource);if(lt===-1)return;let yt=T[lt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",K);for(let Y=0;Y<T.length;Y++){let lt=E[Y];lt!==null&&(E[Y]=null,T[Y].disconnect(lt))}P=null,G=null,m.reset();for(let Y in _)delete _[Y];if(t.setRenderTarget(b),u=null,f=null,d=null,i=null,v=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Tt=null,at=null;y.depth&&(at=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?Hs:Fs,Tt=y.stencil?ua:ts);let Nt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Nt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ri(f.textureWidth,f.textureHeight,{format:ns,type:fi,depthTexture:new zs(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Ri(u.framebufferWidth,u.framebufferHeight,{format:ns,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let lt=0;lt<Y.removed.length;lt++){let yt=Y.removed[lt],Tt=E.indexOf(yt);Tt>=0&&(E[Tt]=null,T[Tt].disconnect(yt))}for(let lt=0;lt<Y.added.length;lt++){let yt=Y.added[lt],Tt=E.indexOf(yt);if(Tt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=E.length){E.push(yt),Tt=Nt;break}else if(E[Nt]===null){E[Nt]=yt,Tt=Nt;break}if(Tt===-1)break}let at=T[Tt];at&&at.connect(yt)}}function k(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let lt=Y.near,yt=Y.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),V.near=N.near=w.near=lt,V.far=N.far=w.far=yt,(P!==V.near||G!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,G=V.far),V.layers.mask=Y.layers.mask|6,w.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let Tt=Y.parent,at=V.cameras;k(V,Tt);for(let Nt=0;Nt<at.length;Nt++)k(at[Nt],Tt);V.projectionMatrix.copy(w.projectionMatrix),V.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),R(Y,V,Tt)};function R(Y,lt,yt){yt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=so*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Y){return _[Y]};let $=null;function rt(Y,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let yt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Tt=!1;yt.length!==V.cameras.length&&(V.cameras.length=0,Tt=!0);for(let Pt=0;Pt<yt.length;Pt++){let St=yt[Pt],bt=null;if(u!==null)bt=u.getViewport(St);else{let jt=d.getViewSubImage(f,St);bt=jt.viewport,Pt===0&&(t.setRenderTargetTextures(v,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(v))}let Et=D[Pt];Et===void 0&&(Et=new Mn,Et.layers.enable(Pt),Et.viewport=new Ue,D[Pt]=Et),Et.matrix.fromArray(St.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(St.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(bt.x,bt.y,bt.width,bt.height),Pt===0&&(V.matrix.copy(Et.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Tt===!0&&V.cameras.push(Et)}let at=i.enabledFeatures;if(at&&at.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Pt=d.getDepthInformation(yt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,i.renderState)}if(at&&at.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Pt=0;Pt<yt.length;Pt++){let St=yt[Pt].camera;if(St){let bt=_[St];bt||(bt=new wl,_[St]=bt);let Et=d.getCameraImage(St);bt.sourceTexture=Et}}}}for(let yt=0;yt<T.length;yt++){let Tt=E[yt],at=T[yt];Tt!==null&&at!==void 0&&at.update(Tt,lt,c||a)}$&&$(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Ct=new K_;Ct.setAnimationLoop(rt),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},Ab=new Me,o3=new qt;o3.set(-1,0,0,0,1,0,0,0,1);Pb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;yo=class{constructor(t={}){let{canvas:e=v_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=fi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=u,m=new Set([fu,uu,hu]),_=new Set([fi,ts,go,ua,ou,lu]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,D=null,V=null,P=null,G=null;this._outputColorSpace=fn;let F=0,O=0,K=null,k=-1,R=null,$=new Ue,rt=new Ue,Ct=null,Y=new Vt(0),lt=0,yt=e.width,Tt=e.height,at=1,Nt=null,ue=null,Pt=new Ue(0,0,yt,Tt),St=new Ue(0,0,yt,Tt),bt=!1,Et=new xr,jt=new Uh,Wt=!1,Z=!1,se=new Me,Qe=new z,Ee=new Ue,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function $e(){return K===null?at:1}let B=n;function me(S,U){return e.getContext(S,U)}let fe,Xt,pt,pe,Ft,Gt,A,L,W,ot,it,dt,xt,X,tt,ut,I,Q,j,mt,ht,gt,ct;try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),B===null){let U="webgl2";if(B=me(U,S),B===null)throw me(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(S){throw e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Ht("WebGLRenderer: "+S.message),S}function _t(){fe=new HM(B),fe.init(),ht=new Tb(B,fe),Xt=new IM(B,fe,t,ht),pt=new Sb(B,fe),Xt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),V=B.createFramebuffer(),P=B.createFramebuffer(),G=B.createFramebuffer(),pe=new qM(B),Ft=new cb,Gt=new bb(B,fe,pt,Ft,Xt,ht,pe),A=new VM(w),L=new Zy(B),gt=new CM(B,L),W=new WM(B,L,pe,gt),ot=new ZM(B,W,L,gt,pe),Q=new YM(B,Xt,Gt),tt=new DM(Ft),it=new lb(w,A,fe,Xt,gt,tt),dt=new Rb(w,Ft),xt=new ub,X=new _b(fe),I=new RM(w,A,pt,ot,p,l),ut=new Mb(w,ot,Xt),ct=new Cb(B,pe,Xt,pt),j=new PM(B,fe,pe),mt=new XM(B,fe,pe),pe.programs=it.programs,w.capabilities=Xt,w.extensions=fe,w.properties=Ft,w.renderLists=xt,w.shadowMap=ut,w.state=pt,w.info=pe}g!==fi&&(C=new $M(g,e.width,e.height,o,i,r));let st=new Xp(w,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(S){S!==void 0&&(at=S,this.setSize(yt,Tt,!1))},this.getSize=function(S){return S.set(yt,Tt)},this.setSize=function(S,U,J=!0){if(st.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=S,Tt=U,e.width=Math.floor(S*at),e.height=Math.floor(U*at),J===!0&&(e.style.width=S+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(yt*at,Tt*at).floor()},this.setDrawingBufferSize=function(S,U,J){yt=S,Tt=U,at=J,e.width=Math.floor(S*J),e.height=Math.floor(U*J),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(g===fi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy($)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,U,J,H){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,U,J,H),pt.viewport($.copy(Pt).multiplyScalar($e()).round())},this.getScissor=function(S){return S.copy(St)},this.setScissor=function(S,U,J,H){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,U,J,H),pt.scissor(rt.copy(St).multiplyScalar($e()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(S){pt.setScissorTest(bt=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){ue=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,J=!0){let H=0;if(S){let q=!1;if(K!==null){let Mt=K.texture.format;q=m.has(Mt)}if(q){let Mt=K.texture.type,Dt=_.has(Mt),Lt=I.getClearColor(),Rt=I.getClearAlpha(),Bt=Lt.r,Jt=Lt.g,ae=Lt.b;Dt?(y[0]=Bt,y[1]=Jt,y[2]=ae,y[3]=Rt,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=Bt,b[1]=Jt,b[2]=ae,b[3]=Rt,B.clearBufferiv(B.COLOR,0,b))}else H|=B.COLOR_BUFFER_BIT}U&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),I.dispose(),xt.dispose(),X.dispose(),Gt.dispose(),Ft.dispose(),A.dispose(),ot.dispose(),W.dispose(),gt.dispose(),ct.dispose(),it.dispose(),st.dispose(),st.removeEventListener("sessionstart",we),st.removeEventListener("sessionend",ye),on.stop()};function et(S){S.preventDefault(),Lp("WebGLRenderer: Context Lost."),N=!0}function vt(){Lp("WebGLRenderer: Context Restored."),N=!1;let S=pe.autoReset,U=ut.enabled,J=ut.autoUpdate,H=ut.needsUpdate,q=ut.type;_t(),pe.autoReset=S,ut.enabled=U,ut.autoUpdate=J,ut.needsUpdate=H,ut.type=q}function nt(S){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function At(S){let U=S.target;U.removeEventListener("dispose",At),re(U)}function re(S){Zt(S),Ft.remove(S)}function Zt(S){let U=Ft.get(S).programs;U!==void 0&&(U.forEach(function(J){it.releaseProgram(J)}),S.isShaderMaterial&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,J,H,q,Mt){U===null&&(U=ce);let Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Lt=Pi(S,U,J,H,q);pt.setMaterial(H,Dt);let Rt=J.index,Bt=1;if(H.wireframe===!0){if(Rt=W.getWireframeAttribute(J),Rt===void 0)return;Bt=2}let Jt=J.drawRange,ae=J.attributes.position,Ot=Jt.start*Bt,oe=(Jt.start+Jt.count)*Bt;Mt!==null&&(Ot=Math.max(Ot,Mt.start*Bt),oe=Math.min(oe,(Mt.start+Mt.count)*Bt)),Rt!==null?(Ot=Math.max(Ot,0),oe=Math.min(oe,Rt.count)):ae!=null&&(Ot=Math.max(Ot,0),oe=Math.min(oe,ae.count));let nn=oe-Ot;if(nn<0||nn===1/0)return;gt.setup(q,H,Lt,J,Rt);let Pe,Re=j;if(Rt!==null&&(Pe=L.get(Rt),Re=mt,Re.setIndex(Pe)),q.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*$e()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(q.isLine){let Dn=H.linewidth;Dn===void 0&&(Dn=1),pt.setLineWidth(Dn*$e()),q.isLineSegments?Re.setMode(B.LINES):q.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else q.isPoints?Re.setMode(B.POINTS):q.isSprite&&Re.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Dn=q._multiDrawStarts,Ut=q._multiDrawCounts,qn=q._multiDrawCount,ge=Rt?L.get(Rt).bytesPerElement:1,Ir=Ft.get(H).currentProgram.getUniforms();for(let Nn=0;Nn<qn;Nn++)Ir.setValue(B,"_gl_DrawID",Nn),Re.render(Dn[Nn]/ge,Ut[Nn])}else if(q.isInstancedMesh)Re.renderInstances(Ot,nn,q.count);else if(J.isInstancedBufferGeometry){let Dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Dn);Re.renderInstances(Ot,nn,Ut)}else Re.render(Ot,nn)};function De(S,U,J,H){D!==null&&S.isNodeMaterial&&D.setObject(H,S),Wt===!0&&tt.setState(S,J,!1),S.transparent===!0&&S.side===gs&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,_i(S,U,H),S.side=Er,S.needsUpdate=!0,_i(S,U,H),S.side=gs):_i(S,U,H)}this.compile=function(S,U,J=null){J===null&&(J=S),D!==null&&D.renderStart(S,U,J),E=X.get(J),E.init(U),M.push(E),J.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),S!==J&&S.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Z=this.localClippingEnabled,Wt=tt.init(this.clippingPlanes,Z),Wt===!0&&tt.setGlobalState(this.clippingPlanes,U),D!==null&&ut.render(E.state.shadowsArray,J,U);let H=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let Lt=Mt[Dt];De(Lt,J,U,q),H.add(Lt)}else De(Mt,J,U,q),H.add(Mt)}),E=M.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(S,U,J=null){let H=this.compile(S,U,J);return new Promise(q=>{function Mt(){if(H.forEach(function(Dt){let Rt=Ft.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&H.delete(Dt)}),H.size===0){q(S);return}setTimeout(Mt,10)}fe.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let tn=null;function Ne(S){tn&&tn(S)}function we(){on.stop()}function ye(){on.start()}let on=new K_;on.setAnimationLoop(Ne),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(S){tn=S,st.setAnimationLoop(S),S===null?on.stop():on.start()},st.addEventListener("sessionstart",we),st.addEventListener("sessionend",ye),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(S,U);let J=st.enabled===!0&&st.isPresenting===!0,H=C!==null&&(K===null||J)&&C.begin(w,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,U,K),E=X.get(S,M.length),E.init(U),E.state.textureUnits=Gt.getTextureUnits(),M.push(E),se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?jt.setFromArrayCamera(U):Et.setFromProjectionMatrix(se,ki,U.reversedDepth),Z=this.localClippingEnabled,Wt=tt.init(this.clippingPlanes,Z),T=xt.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Dt=w.xr.getDepthSensingMesh();Dt!==null&&Ae(Dt,U,-1/0,w.sortObjects)}Ae(S,U,0,w.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),w.sortObjects===!0&&T.sort(Nt,ue),Ge=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ge&&I.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&tt.beginShadows();let q=E.state.shadowsArray;if(ut.render(q,S,U),Wt===!0&&tt.endShadows(),(H&&C.hasRenderPass())===!1){let Dt=T.opaque,Lt=T.transmissive;if(E.setupLights(),U.isArrayCamera){let Rt=U.cameras;if(Lt.length>0)for(let Bt=0,Jt=Rt.length;Bt<Jt;Bt++){let ae=Rt[Bt];gi(Dt,Lt,S,ae)}Ge&&I.render(S);for(let Bt=0,Jt=Rt.length;Bt<Jt;Bt++){let ae=Rt[Bt];In(T,S,ae,ae.viewport)}}else Lt.length>0&&gi(Dt,Lt,S,U),Ge&&I.render(S),In(T,S,U)}K!==null&&O===0&&(Gt.updateMultisampleRenderTarget(K),Gt.updateRenderTargetMipmap(K)),H&&C.end(w),S.isScene===!0&&S.onAfterRender(w,S,U),gt.resetDefaultState(),k=-1,R=null,M.pop(),M.length>0?(E=M[M.length-1],Gt.setTextureUnits(E.state.textureUnits),Wt===!0&&tt.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function Ae(S,U,J,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Dt=U.isArrayCamera?jt:Et;if(!S.frustumCulled||S.intersectsFrustum(Dt)){H&&Ee.setFromMatrixPosition(S.matrixWorld).applyMatrix4(se);let Lt=ot.update(S),Rt=S.material;Rt.visible&&T.push(S,Lt,Rt,J,Ee.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Dt=U.isArrayCamera?jt:Et;if(!S.frustumCulled||S.intersectsFrustum(Dt)){let Lt=ot.update(S),Rt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ee.copy(S.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ee.copy(Lt.boundingSphere.center)),Ee.applyMatrix4(S.matrixWorld).applyMatrix4(se)),Array.isArray(Rt)){let Bt=Lt.groups;for(let Jt=0,ae=Bt.length;Jt<ae;Jt++){let Ot=Bt[Jt],oe=Rt[Ot.materialIndex];oe&&oe.visible&&T.push(S,Lt,oe,J,Ee.z,Ot,U)}}else Rt.visible&&T.push(S,Lt,Rt,J,Ee.z,null,U)}}}let Mt=S.children;for(let Dt=0,Lt=Mt.length;Dt<Lt;Dt++)Ae(Mt[Dt],U,J,H)}function In(S,U,J,H){let{opaque:q,transmissive:Mt,transparent:Dt}=S;E.setupLightsView(J),Wt===!0&&tt.setGlobalState(w.clippingPlanes,J),H&&pt.viewport($.copy(H)),q.length>0&&Ve(q,U,J),Mt.length>0&&Ve(Mt,U,J),Dt.length>0&&Ve(Dt,U,J),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function gi(S,U,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Ot=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Ri(1,1,{generateMipmaps:!0,type:Ot?es:fi,minFilter:Vs,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[H.id],Dt=H.viewport||$;Mt.setSize(Dt.z*w.transmissionResolutionScale,Dt.w*w.transmissionResolutionScale);let Lt=w.getRenderTarget(),Rt=w.getActiveCubeFace(),Bt=w.getActiveMipmapLevel();w.setRenderTarget(Mt),w.getClearColor(Y),lt=w.getClearAlpha(),lt<1&&w.setClearColor(16777215,.5),w.clear(),Ge&&I.render(J);let Jt=w.toneMapping;w.toneMapping=_s;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Wt===!0&&tt.setGlobalState(w.clippingPlanes,H),Ve(S,J,H),Gt.updateMultisampleRenderTarget(Mt),Gt.updateRenderTargetMipmap(Mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let oe=0,nn=U.length;oe<nn;oe++){let Pe=U[oe],{object:Re,geometry:Dn,material:Ut,group:qn}=Pe;if(Ut.side===gs&&Re.layers.test(H.layers)){let ge=Ut.side;Ut.side=Rn,Ut.needsUpdate=!0,en(Re,J,H,Dn,Ut,qn),Ut.side=ge,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(Gt.updateMultisampleRenderTarget(Mt),Gt.updateRenderTargetMipmap(Mt))}w.setRenderTarget(Lt,Rt,Bt),w.setClearColor(Y,lt),ae!==void 0&&(H.viewport=ae),w.toneMapping=Jt}function Ve(S,U,J){let H=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Mt=S.length;q<Mt;q++){let Dt=S[q],{object:Lt,geometry:Rt,group:Bt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&H!==null&&(Jt=H),Lt.layers.test(J.layers)&&en(Lt,U,J,Rt,Jt,Bt)}}function en(S,U,J,H,q,Mt){D!==null&&q.isNodeMaterial&&D.setObject(S,q),S.onBeforeRender(w,U,J,H,q,Mt),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(w,U,J,H,S,Mt),q.transparent===!0&&q.side===gs&&q.forceSinglePass===!1?(q.side=Rn,q.needsUpdate=!0,w.renderBufferDirect(J,U,H,q,S,Mt),q.side=Er,q.needsUpdate=!0,w.renderBufferDirect(J,U,H,q,S,Mt),q.side=gs):w.renderBufferDirect(J,U,H,q,S,Mt),S.onAfterRender(w,U,J,H,q,Mt)}function ln(S){let U=0;for(let J of S)J.texture!==null&&U++;return U}function _i(S,U,J){U.isScene!==!0&&(U=ce);let H=Ft.get(S),q=E.state.lights,Mt=E.state.shadowsArray,Dt=q.state.version,Lt=it.getParameters(S,q.state,Mt,U,J,E.state.lightProbeGridArray),Rt=it.getProgramCacheKey(Lt),Bt=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Jt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=A.get(S.envMap||H.environment,Jt),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",At),Bt=new Map,H.programs=Bt,H.programVariants=new Map);let ae=Bt.get(Rt);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===Dt)return He(S,Lt),ae}else Lt.uniforms=it.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,J,Lt),S.onBeforeCompile(Lt,w),ae=it.acquireProgram(Lt,Rt),Bt.set(Rt,ae),H.uniforms=Lt.uniforms;let Ot=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),He(S,Lt),H.needsLights=sc(S),H.lightsStateVersion=Dt,H.needsLights&&(Ot.ambientLightColor.value=q.state.ambient,Ot.lightProbe.value=q.state.probe,Ot.sunLights.value=q.state.sun,Ot.sunLightShadows.value=q.state.sunShadow,Ot.directionalLights.value=q.state.directional,Ot.directionalLightShadows.value=q.state.directionalShadow,Ot.spotLights.value=q.state.spot,Ot.spotLightShadows.value=q.state.spotShadow,Ot.rectAreaLights.value=q.state.rectArea,Ot.ltc_1.value=q.state.rectAreaLTC1,Ot.ltc_2.value=q.state.rectAreaLTC2,Ot.pointLights.value=q.state.point,Ot.pointLightShadows.value=q.state.pointShadow,Ot.hemisphereLights.value=q.state.hemi,Ot.sunShadowMatrix.value=q.state.sunShadowMatrix,Ot.sunShadowCascade.value=q.state.sunShadowCascade,Ot.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ot.spotLightMatrix.value=q.state.spotLightMatrix,Ot.spotLightMap.value=q.state.spotLightMap,Ot.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=ln(E.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function xa(S,U,J,H,q){let Mt=Ft.get(S),Dt=Mt.currentProgram.id+","+H+","+q,Lt=Mt.programVariants.get(Dt);return Lt===void 0?(Lt=_i(S,U,J),Mt.programVariants.set(Dt,Lt)):(Mt.currentProgram=Lt,Mt.uniformsList=null,Mt.outputColorSpace=H,Mt.toneMapping=q),Lt}function cn(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=xo.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function He(S,U){let J=Ft.get(S);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Pi(S,U,J,H,q){U.isScene!==!0&&(U=ce),Gt.resetTextureUnits();let Mt=U.fog,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Lt=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:le.workingColorSpace,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Bt=A.get(H.envMap||Dt,Rt),Jt=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ae=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,nn=!!J.morphAttributes.color,Pe=_s;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Pe=w.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dn=Re!==void 0?Re.length:0,Ut=Ft.get(H),qn=E.state.lights;if(Wt===!0&&(Z===!0||S!==R)){let Fe=S===R&&H.id===k;tt.setState(H,S,Fe)}let ge=!1,Ir=!1;H.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==qn.state.version||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==Bt||H.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==tt.numPlanes||Ut.numIntersection!==tt.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==ae||Ut.morphTargets!==Ot||Ut.morphNormals!==oe||Ut.morphColors!==nn||Ut.morphTargetsCount!==Dn||Ut.numLightProbeGrids!==ln(E.state.lightProbeGridArray)?ge=!0:(Ut.outputColorSpace!==Lt||Ut.toneMapping!==Pe)&&(Ir=!0):(ge=!0,Ut.__version=H.version);let Nn=Ut.currentProgram;(ge===!0||Ir===!0)&&(Nn=Ir===!0?xa(H,U,q,Lt,Pe):_i(H,U,q),D&&H.isNodeMaterial&&D.onUpdateProgram(H,Nn,Ut));let rc=!1,js=!1,Dr=!1,de=Nn.getUniforms(),Tn=Ut.uniforms;if(pt.useProgram(Nn.program)&&(rc=!0,js=!0,Dr=!0),H.id!==k&&(k=H.id,js=!0),rc||R!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),de.setValue(B,"projectionMatrix",S.projectionMatrix),de.setValue(B,"viewMatrix",S.matrixWorldInverse);let xn=de.map.cameraPosition;xn!==void 0&&xn.setValue(B,Qe.setFromMatrixPosition(S.matrixWorld)),Xt.logarithmicDepthBuffer&&de.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),R!==S&&(R=S,js=!0,Dr=!0)}if(Ut.needsLights&&(qn.state.sunShadowMap.length>0&&de.setValue(B,"sunShadowMap",qn.state.sunShadowMap,Gt),qn.state.directionalShadowMap.length>0&&de.setValue(B,"directionalShadowMap",qn.state.directionalShadowMap,Gt),qn.state.spotShadowMap.length>0&&de.setValue(B,"spotShadowMap",qn.state.spotShadowMap,Gt),qn.state.pointShadowMap.length>0&&de.setValue(B,"pointShadowMap",qn.state.pointShadowMap,Gt)),q.isSkinnedMesh){de.setOptional(B,q,"bindMatrix"),de.setOptional(B,q,"bindMatrixInverse");let Fe=q.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),de.setValue(B,"boneTexture",Fe.boneTexture,Gt))}q.isBatchedMesh&&(de.setOptional(B,q,"batchingTexture"),de.setValue(B,"batchingTexture",q._matricesTexture,Gt),de.setOptional(B,q,"batchingIdTexture"),de.setValue(B,"batchingIdTexture",q._indirectTexture,Gt),de.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&de.setValue(B,"batchingColorTexture",q._colorsTexture,Gt));let Xi=J.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Q.update(q,J,Nn),(js||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,de.setValue(B,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Tn.envMapIntensity.value=U.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=Ib()),js){if(de.setValue(B,"toneMappingExposure",w.toneMappingExposure),Ut.needsLights&&To(Tn,Dr),Mt&&H.fog===!0&&dt.refreshFogUniforms(Tn,Mt),dt.refreshMaterialUniforms(Tn,H,at,Tt,E.state.transmissionRenderTarget[S.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Fe=v,xn=0;for(let vs of E.state.lightProbeGridArray)vs.texture!==null&&(Fe.textures[xn]=vs.texture,Fe.min[xn]=vs.boundingBox.min,Fe.max[xn]=vs.boundingBox.max,Fe.resolution[xn]=vs.resolution,xn++);for(let vs in Fe)Fe[vs].length=xn;Tn.probesSH.value=Fe.textures,Tn.probesMin.value=Fe.min,Tn.probesMax.value=Fe.max,Tn.probesResolution.value=Fe.resolution}xo.upload(B,cn(Ut),Tn,Gt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xo.upload(B,cn(Ut),Tn,Gt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(B,"center",q.center),de.setValue(B,"modelViewMatrix",q.modelViewMatrix),de.setValue(B,"normalMatrix",q.normalMatrix),de.setValue(B,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Fe=H.uniformsGroups;for(let xn=0,vs=Fe.length;xn<vs;xn++){let c0=Fe[xn];ct.update(c0,Nn),ct.bind(c0,Nn)}}return Nn}function To(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function sc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,U,J){let H=Ft.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(S.texture).__webglTexture=U,Ft.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let J=Ft.get(S);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,J=0){K=S,F=U,O=J;let H=null,q=!1,Mt=!1;if(S){let Lt=Ft.get(S);if(Lt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,Lt.__webglFramebuffer),$.copy(S.viewport),rt.copy(S.scissor),Ct=S.scissorTest,pt.viewport($),pt.scissor(rt),pt.setScissorTest(Ct),k=-1;return}else if(Lt.__webglFramebuffer===void 0)Gt.setupRenderTarget(S);else if(Lt.__hasExternalTextures)Gt.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(Lt.__boundDepthTexture!==Jt){if(Jt!==null&&Ft.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);let Bt=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?H=Bt[U][J]:H=Bt[U],q=!0):S.samples>0&&Gt.useMultisampledRTT(S)===!1?H=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[J]:H=Bt,$.copy(S.viewport),rt.copy(S.scissor),Ct=S.scissorTest}else $.copy(Pt).multiplyScalar(at).floor(),rt.copy(St).multiplyScalar(at).floor(),Ct=bt;if(J!==0&&(H=V),pt.bindFramebuffer(B.FRAMEBUFFER,H)&&pt.drawBuffers(S,H),pt.viewport($),pt.scissor(rt),pt.setScissorTest(Ct),q){let Lt=Ft.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,Lt.__webglTexture,J)}else if(Mt){let Lt=U;for(let Rt=0;Rt<S.textures.length;Rt++){let Bt=Ft.get(S.textures[Rt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Rt,Bt.__webglTexture,J,Lt)}}else if(S!==null&&J!==0){let Lt=Ft.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,J)}k=-1};function Ks(S){let U=Ft.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Xt.textureFormatReadable(S.format),U.__typeReadable=Xt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,J,H,q,Mt,Dt,Lt=0){if(!(S&&S.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){pt.bindFramebuffer(B.FRAMEBUFFER,Rt);try{let Bt=S.textures[Lt],Jt=Bt.format,ae=Bt.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Lt);let Ot=Ks(Bt);if(Ot.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&J>=0&&J<=S.height-q&&B.readPixels(U,J,H,q,ht.convert(Jt),ht.convert(ae),Mt)}finally{let Bt=K!==null?Ft.get(K).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(S,U,J,H,q,Mt,Dt,Lt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(U>=0&&U<=S.width-H&&J>=0&&J<=S.height-q){pt.bindFramebuffer(B.FRAMEBUFFER,Rt);let Bt=S.textures[Lt],Jt=Bt.format,ae=Bt.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Lt);let Ot=Ks(Bt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(U,J,H,q,ht.convert(Jt),ht.convert(ae),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let nn=K!==null?Ft.get(K).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,nn);let Pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await M_(B,Pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(oe),B.deleteSync(Pe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,J=0){let H=Math.pow(2,-J),q=Math.floor(S.image.width*H),Mt=Math.floor(S.image.height*H),Dt=U!==null?U.x:0,Lt=U!==null?U.y:0;Gt.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Dt,Lt,q,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(S,U,J=null,H=null,q=0,Mt=0){let Dt,Lt,Rt,Bt,Jt,ae,Ot,oe,nn,Pe=S.isCompressedTexture?S.mipmaps[Mt]:S.image;if(J!==null)Dt=J.max.x-J.min.x,Lt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Jt=J.min.y,ae=J.isBox3?J.min.z:0;else{let de=Math.pow(2,-q);Dt=Math.floor(Pe.width*de),Lt=Math.floor(Pe.height*de),S.isDataArrayTexture?Rt=Pe.depth:S.isData3DTexture?Rt=Math.floor(Pe.depth*de):Rt=1,Bt=0,Jt=0,ae=0}H!==null?(Ot=H.x,oe=H.y,nn=H.z):(Ot=0,oe=0,nn=0);let Re=ht.convert(U.format),Dn=ht.convert(U.type),Ut;U.isData3DTexture?(Gt.setTexture3D(U,0),Ut=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Ut=B.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Ut=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let qn=pt.getParameter(B.UNPACK_ROW_LENGTH),ge=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ir=pt.getParameter(B.UNPACK_SKIP_PIXELS),Nn=pt.getParameter(B.UNPACK_SKIP_ROWS),rc=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,Pe.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pe.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Bt),pt.pixelStorei(B.UNPACK_SKIP_ROWS,Jt),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,ae);let js=S.isDataArrayTexture||S.isData3DTexture,Dr=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let de=Ft.get(S),Tn=Ft.get(U),Xi=Ft.get(de.__renderTarget),Fe=Ft.get(Tn.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Xi.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let xn=0;xn<Rt;xn++)js&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,q,ae+xn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,Mt,nn+xn)),B.blitFramebuffer(Bt,Jt,Bt+Dt,Jt+Lt,Ot,oe,Ot+Dt,oe+Lt,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||Ft.has(S)){let de=Ft.get(S),Tn=Ft.get(U);pt.bindFramebuffer(B.READ_FRAMEBUFFER,P),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let Xi=0;Xi<Rt;Xi++)js?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.__webglTexture,q,ae+Xi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,q),Dr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tn.__webglTexture,Mt,nn+Xi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tn.__webglTexture,Mt),q!==0?B.blitFramebuffer(Bt,Jt,Bt+Dt,Jt+Lt,Ot,oe,Ot+Dt,oe+Lt,B.COLOR_BUFFER_BIT,B.NEAREST):Dr?B.copyTexSubImage3D(Ut,Mt,Ot,oe,nn+Xi,Bt,Jt,Dt,Lt):B.copyTexSubImage2D(Ut,Mt,Ot,oe,Bt,Jt,Dt,Lt);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Dr?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Ut,Mt,Ot,oe,nn,Dt,Lt,Rt,Re,Dn,Pe.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ut,Mt,Ot,oe,nn,Dt,Lt,Rt,Re,Pe.data):B.texSubImage3D(Ut,Mt,Ot,oe,nn,Dt,Lt,Rt,Re,Dn,Pe):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,Ot,oe,Dt,Lt,Re,Dn,Pe.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,Ot,oe,Pe.width,Pe.height,Re,Pe.data):B.texSubImage2D(B.TEXTURE_2D,Mt,Ot,oe,Dt,Lt,Re,Dn,Pe);pt.pixelStorei(B.UNPACK_ROW_LENGTH,qn),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ir),pt.pixelStorei(B.UNPACK_SKIP_ROWS,Nn),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,rc),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ut),pt.unbindTexture()},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&Gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){F=0,O=0,K=null,pt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}});function Vi(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Kl.copy(t),Kl[n]=0,Kl.normalize();let c=.5*a/(a+o),h=1-Kl.angleTo(s)/l;return Math.sign(Kl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Kl,Hi,qp=On(()=>{Lo();Kl=new z;Hi=class s extends si{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,g=new z,m=.5/a;for(let _=0,y=0;_<d.length;_+=3,y+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[_+0]=h.x*Math.sign(l.x)+c.x*r,d[_+1]=h.y*Math.sign(l.y)+c.y*r,d[_+2]=h.z*Math.sign(l.z)+c.z*r,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/p)){case 0:g.set(1,0,0),u[y+0]=Vi(g,c,"z","y",r,n),u[y+1]=1-Vi(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[y+0]=1-Vi(g,c,"z","y",r,n),u[y+1]=1-Vi(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[y+0]=1-Vi(g,c,"x","z",r,t),u[y+1]=Vi(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[y+0]=1-Vi(g,c,"x","z",r,t),u[y+1]=1-Vi(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[y+0]=1-Vi(g,c,"x","y",r,t),u[y+1]=1-Vi(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[y+0]=Vi(g,c,"x","y",r,t),u[y+1]=1-Vi(g,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function Mo(s){return new Al({color:0,emissive:16777215,emissiveIntensity:s})}var So,Yp=On(()=>{Lo();So=class extends Bs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new si;t.deleteAttribute("uv");let e=new bn({side:Rn}),n=new bn,i=new Qi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ml(t,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Kt(t,Mo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Kt(t,Mo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Kt(t,Mo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Kt(t,Mo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Kt(t,Mo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new Kt(t,Mo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Yu(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new yr(n);return i.colorSpace=fn,i.anisotropy=8,i}function Zp(s,t,e,n,i,r){s.beginPath(),s.roundRect(t,e,n,i,r)}function Db(){return Yu(720,1480,(s,t,e)=>{let n=s.createLinearGradient(0,0,t,e);n.addColorStop(0,"#1a0204"),n.addColorStop(.55,"#07070a"),n.addColorStop(1,"#2a0306"),Zp(s,0,0,t,e,96),s.fillStyle=n,s.fill(),s.save(),s.clip();let i=s.createRadialGradient(t*.5,e*.62,10,t*.5,e*.62,t*.75);i.addColorStop(0,"rgba(255,30,30,.55)"),i.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=i,s.fillRect(0,0,t,e),s.strokeStyle="rgba(255,255,255,.05)",s.lineWidth=2;for(let l=0;l<e;l+=48)s.beginPath(),s.moveTo(0,l),s.lineTo(t,l),s.stroke();Zp(s,t/2-110,34,220,62,31),s.fillStyle="#000",s.fill(),s.fillStyle="#fff",s.textAlign="center",s.font='600 190px "Heebo Variable", sans-serif',s.fillText("10:24",t/2,360),s.font='500 44px "Heebo Variable", sans-serif',s.fillStyle="rgba(255,255,255,.75)",s.fillText("\u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05E9\u05DC\u05DA \u2014 \u05DB\u05DE\u05D5 \u05D7\u05D3\u05E9",t/2,440);let r=t/2,a=e*.62,o=150;s.shadowColor="#ff2020",s.shadowBlur=60,s.strokeStyle="#ff2a2a",s.lineWidth=34,s.lineCap="round",s.beginPath(),s.arc(r,a,o,-Math.PI/2+.55,Math.PI*1.5-.55),s.stroke(),s.beginPath(),s.moveTo(r,a-o-40),s.lineTo(r,a-20),s.stroke(),s.shadowBlur=0,s.font='400 92px "Secular One", sans-serif',s.fillStyle="#fff",s.fillText("UPDOS",t/2,e*.86),s.font='400 44px "Secular One", sans-serif',s.fillStyle="#ff3b3b",s.fillText("\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D5\u05E1\u05DC\u05D5\u05DC\u05E8",t/2,e*.86+64),s.restore()})}function Nb(s){return Yu(256,512,(t,e,n)=>{t.fillStyle="#000",t.fillRect(0,0,e,n),Zp(t,0,0,e,n,s),t.fillStyle="#fff",t.fill()})}function Ob(){return Yu(512,256,(s,t,e)=>{s.fillStyle="#0d1512",s.fillRect(0,0,t,e);for(let n=0;n<90;n++){s.strokeStyle=Math.random()<.3?"rgba(255,60,40,.9)":"rgba(230,180,90,.7)",s.lineWidth=Math.random()*2+1;let i=Math.random()*t,r=Math.random()*e;s.beginPath(),s.moveTo(i,r);for(let a=0;a<4;a++)Math.random()<.5?i+=(Math.random()-.5)*160:r+=(Math.random()-.5)*90,s.lineTo(i,r);s.stroke()}})}function Ub(){return Yu(256,384,(s,t,e)=>{let n=s.createLinearGradient(0,0,t,0);n.addColorStop(0,"#2b2d33"),n.addColorStop(1,"#16171b"),s.fillStyle=n,s.fillRect(0,0,t,e),s.fillStyle="#ff2a2a",s.fillRect(0,e*.78,t,10),s.fillStyle="#d8d8dc",s.textAlign="center",s.font='700 40px "Heebo Variable", sans-serif',s.fillText("Li-ion",t/2,e*.45),s.font='400 24px "Heebo Variable", sans-serif',s.fillStyle="#8b8d95",s.fillText("UPDOS LAB",t/2,e*.55)})}function h3(s,{onLabels:t}={}){let e=matchMedia("(max-width: 820px)").matches,n=new yo({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio,e?1.5:1.75)),n.toneMapping=ca,n.toneMappingExposure=1.05;let i=new Bs,r=new Ar(n);i.environment=r.fromScene(new So,.04).texture;let a=new Mn(30,1,.1,100);a.position.set(0,0,6.2),i.add(new Dl(16777215,.15));let o=new aa(16777215,1.6);o.position.set(3,4,5),i.add(o);let l=new Qi(c3,30,12,1.6);l.position.set(-2.2,1.2,-2),i.add(l);let c=new Qi(16724e3,18,10,1.6);c.position.set(2.5,-1.5,-1.5),i.add(c);let h=.74,d=1.52,f=.085,u=new _e;i.add(u);let p=new pn({color:3816258,metalness:1,roughness:.26,clearcoat:.6}),g=new pn({color:328967,metalness:.2,roughness:.08,clearcoat:1,clearcoatRoughness:.03}),m=[];function _(St,bt,Et){return St.userData.home=St.position.z,St.userData.hx=St.position.x,St.userData.explode=bt,St.userData.label=Et,u.add(St),m.push(St),St}let y=_(new Kt(new Hi(h,d,f*.62,6,.1),p),0,"\u05DE\u05E1\u05D2\u05E8\u05EA \u05D5\u05DC\u05D7\u05E6\u05E0\u05D9\u05DD"),b=new Hi(.02,.16,.03,2,.008);[[h/2+.006,.32],[-h/2-.006,.38],[-h/2-.006,.18]].forEach(([St,bt])=>{let Et=new Kt(b,p);Et.position.set(St,bt,0),y.add(Et)});let v=new _e;v.position.z=f*.31+.006;let T=new Kt(new Hi(h-.01,d-.01,.012,4,.095),g);v.add(T);let E=new Kt(new ra(h-.05,d-.05),new sa({map:Db(),alphaMap:Nb(60),transparent:!0,toneMapped:!1}));E.position.z=.0065,v.add(E),_(v,.62,"\u05DE\u05E1\u05DA \u05D5\u05EA\u05E6\u05D5\u05D2\u05D4");let x=new _e;x.position.set(0,.42,.012);let M=new Kt(new Hi(h*.84,d*.3,.012,2,.01),new bn({map:Ob(),emissiveMap:null,roughness:.6,metalness:.3}));x.add(M);let C=new pn({color:1381914,metalness:.8,roughness:.3});[[0,.02,.16,.14],[-.2,-.07,.1,.08],[.2,.08,.08,.1],[.18,-.1,.12,.06]].forEach(([St,bt,Et,jt])=>{let Wt=new Kt(new si(Et,jt,.016),C);Wt.position.set(St,bt,.012),x.add(Wt)}),_(x,.3,"\u05DC\u05D5\u05D7 \u05D0\u05DD \u05D5\u05E9\u05D1\u05D1\u05D9\u05DD");let w=new Kt(new Hi(h*.62,d*.44,.03,2,.012),new bn({map:Ub(),roughness:.5,metalness:.4}));w.position.set(0,-.2,-.005),_(w,.05,"\u05E1\u05D5\u05DC\u05DC\u05D4");let N=new _e;N.position.z=-f*.31-.006,N.add(new Kt(new Hi(h-.01,d-.01,.012,4,.095),new pn({color:789519,metalness:.5,roughness:.18,clearcoat:1})));let D=new Kt(new Hi(.3,.3,.03,3,.06),g);D.position.set(.17,.53,-.018),N.add(D);let V=new pn({color:131588,metalness:.1,roughness:.02,clearcoat:1,iridescence:1,iridescenceIOR:1.6}),P=new pn({color:10132645,metalness:1,roughness:.15});[[.1,.6],[.24,.6],[.17,.46]].forEach(([St,bt])=>{let Et=new Kt(new vr(.052,.052,.03,40),P);Et.rotation.x=Math.PI/2,Et.position.set(St,bt,-.04),N.add(Et);let jt=new Kt(new vr(.04,.04,.032,40),V);jt.rotation.x=Math.PI/2,jt.position.set(St,bt,-.042),N.add(jt)});let G=new Kt(new Gs(.09,.014,16,64,Math.PI*1.6),new sa({color:c3,toneMapped:!1}));G.rotation.z=Math.PI/2+Math.PI*.2,G.rotation.y=Math.PI,G.position.set(0,-.05,-.008),N.add(G);let F=new Kt(new si(.028,.11,.01),G.material);F.position.set(0,.04,-.008),N.add(F),_(N,-.5,"\u05D2\u05D1 \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05D5\u05DE\u05E6\u05DC\u05DE\u05D5\u05EA"),u.rotation.set(.12,-.45,.06);let O=e?380:900,K=new Float32Array(O*3),k=new Float32Array(O*3);for(let St=0;St<O;St++){K.set([(Math.random()-.5)*14,(Math.random()-.5)*9,(Math.random()-.5)*8-2],St*3);let bt=Math.random()<.35?[1,.15,.12]:[.75,.78,.85];k.set(bt,St*3)}let R=new ii;R.setAttribute("position",new ui(K,3)),R.setAttribute("color",new ui(k,3));let $=new bl(R,new lo({size:.022,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:Bl}));i.add($);let rt={explode:0,x:e?0:-1.15,y:e?-1.05:0,s:e?.64:1,rotY:-.45,rotX:.12,spin:1,enter:0},Ct={x:0,y:0,tx:0,ty:0};addEventListener("pointermove",St=>{Ct.tx=St.clientX/innerWidth-.5,Ct.ty=St.clientY/innerHeight-.5},{passive:!0});function Y(){let St=s.clientWidth,bt=s.clientHeight;n.setSize(St,bt,!1),a.aspect=St/bt,a.updateProjectionMatrix()}addEventListener("resize",Y),Y();let lt=new z,yt=!0,Tt=performance.now(),at=0,Nt=performance.now(),ue=n.getPixelRatio();function Pt(St){if(requestAnimationFrame(Pt),!yt||document.hidden)return;let bt=(St-Tt)/1e3;++at===60&&(6e4/(St-Nt)<40&&ue>1&&(ue=Math.max(1,ue-.5),n.setPixelRatio(ue),Y()),at=0,Nt=St),Ct.x+=(Ct.tx-Ct.x)*.05,Ct.y+=(Ct.ty-Ct.y)*.05;let Et=rt.explode;u.position.set(rt.x,rt.y+Math.sin(bt*1.2)*.04*(1-Et),0);let jt=rt.s*(.6+.4*rt.enter);if(u.scale.setScalar(jt),u.rotation.y=rt.rotY+Ct.x*.5+Math.sin(bt*.5)*.15*rt.spin+(1-rt.enter)*2.4,u.rotation.x=rt.rotX+Ct.y*.3,m.forEach(Wt=>{Wt.position.z=Wt.userData.home+Wt.userData.explode*Et*1.5,Wt.position.x=Wt.userData.hx+Wt.userData.explode*Et*.55}),$.rotation.y=bt*.02+Ct.x*.15,$.rotation.x=Ct.y*.08,n.render(i,a),t&&Et>.02){let Wt=s.getBoundingClientRect();t(m.map(Z=>(Z.getWorldPosition(lt),lt.x+=0,lt.project(a),{label:Z.userData.label,x:(lt.x+1)/2*Wt.width,y:(1-lt.y)/2*Wt.height})),Et)}}return requestAnimationFrame(Pt),{state:rt,setRunning:St=>{yt=St},mobile:e}}var c3,u3=On(()=>{Lo();qp();Yp();c3=new Vt("#ff1a1a")});var d3,f3=On(()=>{d3=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 808 723" class="logo-svg">\r
<g class="lg lg-phone-top" fill="#ffffff" fill-rule="evenodd"><path d="M336.17,30.17L335.83,31.17L335.33,31.67L334.00,34.33L334.00,34.83L333.17,36.50L333.00,37.50L332.00,39.33L331.83,41.00L331.17,42.17L331.00,44.00L330.17,46.17L330.00,48.00L329.17,50.17L329.00,52.00L328.17,54.17L328.00,56.00L327.17,58.17L327.00,60.00L326.17,62.17L326.00,64.00L325.17,66.17L325.00,68.00L324.17,70.17L324.00,72.00L323.17,74.17L322.83,76.67L322.17,78.17L322.00,79.83L321.17,81.83L321.00,83.83L320.17,85.83L320.00,87.83L319.17,89.83L319.00,91.83L318.17,93.83L318.00,95.83L317.17,97.83L317.00,99.83L316.17,101.83L316.00,103.83L315.17,105.83L315.00,107.83L314.17,109.83L314.00,111.83L313.17,113.83L313.00,115.83L312.17,117.83L312.00,119.83L311.17,121.83L311.00,123.83L310.17,125.83L310.00,127.83L309.17,129.67L309.00,131.50L308.17,133.67L308.00,135.50L307.17,137.67L307.00,139.50L306.17,141.67L306.00,143.50L305.17,145.67L305.00,147.50L304.17,149.67L304.00,151.50L303.17,153.67L303.00,155.50L302.17,157.67L302.00,159.50L301.17,161.67L301.00,163.50L300.17,165.67L300.00,167.50L299.17,169.67L299.00,171.50L298.17,173.67L297.83,176.17L297.00,178.17L296.83,180.00L296.17,181.33L295.83,184.00L295.17,185.33L294.83,188.00L294.17,189.33L293.83,192.00L293.17,193.33L292.83,196.00L292.17,197.33L291.83,200.00L291.17,201.33L290.83,204.00L290.17,205.33L289.83,208.00L289.17,209.33L288.83,212.00L288.17,213.33L287.83,216.00L287.17,217.33L286.83,220.00L286.00,222.00L285.83,224.00L285.17,225.33L284.83,227.83L284.00,229.83L284.00,231.33L284.33,231.67L284.83,231.83L285.50,231.67L307.17,231.67L307.67,231.17L308.00,229.17L308.83,227.00L309.00,225.17L309.83,223.00L310.00,221.17L310.83,219.00L311.00,217.17L311.83,215.00L312.00,213.17L312.67,211.67L312.83,210.00L313.67,208.00L313.83,206.00L314.67,204.00L315.00,201.33L315.67,200.00L315.83,198.00L316.67,196.00L316.83,194.00L317.67,192.00L317.83,190.00L318.67,188.00L318.83,186.00L319.67,184.00L319.83,182.00L320.67,180.00L320.83,178.00L321.67,176.00L321.83,174.00L322.67,172.00L323.00,169.33L323.67,168.00L323.83,166.00L324.67,164.00L324.83,162.00L325.67,160.17L325.83,158.33L326.67,156.17L326.83,154.33L327.67,152.17L327.83,150.33L328.67,148.17L328.83,146.33L329.67,144.17L329.83,142.33L330.67,140.17L330.83,138.33L331.67,136.17L331.83,134.33L332.67,132.17L332.83,130.33L333.83,127.50L334.00,125.67L334.83,123.50L335.00,121.67L335.83,119.50L336.00,117.67L336.83,115.50L337.00,113.67L337.83,111.50L337.83,110.33L338.67,108.50L339.00,105.83L339.67,104.50L340.00,101.83L340.67,100.50L341.00,97.83L341.67,96.50L342.00,93.83L342.67,92.50L343.00,89.83L343.67,88.50L344.00,85.83L344.83,83.83L345.00,81.83L345.33,81.33L346.83,76.33L347.67,75.17L348.83,72.67L350.83,70.17L351.00,69.67L353.67,66.83L358.33,63.17L359.33,62.83L360.67,61.83L362.50,61.00L363.50,60.83L364.83,60.00L366.83,59.67L369.00,58.83L371.17,58.83L372.00,58.50L379.17,58.50L383.00,59.00L384.33,59.67L387.00,60.00L388.33,60.67L391.00,61.00L393.00,61.83L395.00,62.00L396.33,62.67L399.00,63.00L400.33,63.67L403.00,64.00L404.33,64.67L407.00,65.00L408.33,65.67L411.00,66.00L412.33,66.67L415.00,67.00L416.33,67.67L419.00,68.00L420.33,68.67L423.00,69.00L425.00,69.83L427.00,70.00L429.00,70.83L431.00,71.00L432.33,71.67L434.67,72.00L436.17,72.67L438.00,72.83L440.17,73.67L442.00,73.83L444.17,74.67L446.00,74.83L448.17,75.67L450.00,75.83L452.17,76.67L454.00,76.83L456.17,77.67L458.00,77.83L460.17,78.67L462.00,78.83L464.17,79.67L466.00,79.83L468.17,80.67L470.00,80.83L472.17,81.67L474.00,81.83L476.17,82.67L478.00,82.83L480.83,83.83L482.00,83.83L483.83,84.67L485.83,84.83L487.83,85.67L489.83,85.83L491.83,86.67L493.83,86.83L495.83,87.67L497.83,87.83L499.83,88.67L501.83,88.83L503.83,89.67L505.83,89.83L507.83,90.67L509.83,90.83L511.83,91.67L513.83,91.83L515.83,92.67L517.83,92.83L519.83,93.67L521.83,93.83L523.83,94.67L525.83,94.83L528.67,95.83L529.83,95.83L532.33,96.83L533.50,96.83L535.67,97.67L537.50,97.83L539.67,98.67L541.50,98.83L543.67,99.67L545.50,99.83L547.67,100.67L549.50,100.83L551.67,101.67L553.50,101.83L555.67,102.67L557.50,102.83L559.67,103.67L561.50,103.83L563.67,104.67L565.50,104.83L567.67,105.67L569.50,105.83L571.67,106.67L573.50,106.83L575.67,107.67L578.17,108.00L579.67,108.67L582.00,109.00L584.00,109.83L586.00,110.00L587.33,110.67L590.00,111.00L592.00,111.83L594.00,112.00L595.33,112.67L598.00,113.00L599.33,113.67L602.00,114.00L604.00,114.83L606.00,115.00L608.00,115.83L609.67,116.00L611.33,116.83L612.50,117.00L618.50,120.17L622.67,123.50L624.33,125.17L627.50,129.17L628.00,130.33L628.83,131.33L629.33,132.67L629.83,133.17L632.00,139.17L632.00,140.83L632.83,144.50L632.83,147.33L632.33,148.67L632.00,152.50L631.17,154.67L631.00,156.50L630.17,158.67L630.00,160.50L629.17,162.67L628.83,164.83L628.17,166.33L627.83,169.00L627.17,170.33L626.83,173.00L626.17,174.33L625.83,177.00L625.17,178.33L624.83,181.00L624.00,183.00L623.83,185.00L623.17,186.33L622.83,189.00L622.17,190.33L621.83,193.00L621.17,194.33L621.00,196.17L620.00,199.00L619.83,201.00L619.17,202.33L618.83,205.00L618.17,206.33L617.83,209.00L617.17,210.33L616.83,213.00L616.00,215.00L616.00,216.17L615.00,219.00L614.83,221.00L614.17,222.17L614.00,224.00L613.17,226.17L612.83,228.67L612.17,230.17L612.17,231.33L613.17,231.83L613.33,231.67L634.17,231.67L635.00,231.83L635.67,231.50L636.67,228.67L636.83,226.83L637.67,224.67L637.83,222.83L638.67,220.67L638.83,218.83L639.67,216.67L639.83,214.83L640.67,212.67L640.83,210.83L641.67,208.67L641.83,206.83L642.67,204.67L642.83,202.83L643.67,200.67L643.83,198.83L644.67,196.67L645.00,194.17L645.67,192.67L645.83,191.00L646.67,189.00L646.83,187.00L647.67,185.00L647.83,183.00L648.67,181.00L648.83,179.00L649.67,177.00L649.83,175.00L650.67,173.00L650.83,171.00L651.67,169.00L651.83,167.00L652.67,165.00L652.83,163.00L653.67,161.00L653.83,159.00L654.67,157.00L654.83,155.00L655.67,153.00L655.83,151.00L656.67,149.00L656.83,147.00L657.83,144.17L657.83,143.00L658.67,141.17L658.83,139.33L659.67,137.17L659.83,135.33L660.67,133.17L660.83,131.33L661.83,128.50L661.83,127.33L662.67,125.00L663.00,121.50L663.67,118.50L663.67,109.00L663.50,107.67L663.00,106.33L662.67,102.67L662.00,101.17L661.67,98.67L661.00,97.50L660.67,95.83L660.00,94.83L659.83,93.83L659.00,92.33L658.83,91.50L654.83,84.50L650.83,79.33L646.50,75.00L641.33,71.00L639.50,70.00L638.50,69.17L632.50,66.17L631.50,66.00L630.17,65.17L628.83,65.00L626.67,64.00L624.83,63.83L623.50,63.17L620.83,62.83L619.50,62.17L616.83,61.83L615.50,61.17L612.83,60.83L611.50,60.17L608.83,59.83L606.83,59.00L604.83,58.83L603.67,58.17L601.83,58.00L599.67,57.17L597.83,57.00L595.67,56.17L593.83,56.00L591.67,55.17L589.83,55.00L587.67,54.17L585.83,54.00L583.67,53.17L581.83,53.00L579.67,52.17L577.83,52.00L575.67,51.17L573.83,51.00L571.67,50.17L569.83,50.00L567.67,49.17L565.83,49.00L563.67,48.17L561.83,48.00L559.67,47.17L557.83,47.00L555.00,46.00L553.83,46.00L552.00,45.17L550.00,45.00L548.00,44.17L546.00,44.00L544.00,43.17L542.00,43.00L540.00,42.17L538.00,42.00L536.00,41.17L534.00,41.00L532.00,40.17L530.00,40.00L528.00,39.17L526.00,39.00L524.00,38.17L522.00,38.00L520.00,37.17L518.00,37.00L516.00,36.17L514.00,36.00L512.00,35.17L510.00,35.00L508.00,34.17L506.00,34.00L504.00,33.17L501.67,32.83L500.17,32.17L498.33,32.00L496.17,31.17L494.33,31.00L492.17,30.17L490.33,30.00L488.17,29.17L486.33,29.00L484.17,28.17L482.33,28.00L480.17,27.17L478.33,27.00L476.17,26.17L474.33,26.00L472.17,25.17L470.33,25.00L468.17,24.17L466.33,24.00L464.17,23.17L462.33,23.00L460.17,22.17L458.33,22.00L456.17,21.17L453.67,20.83L451.67,20.00L449.83,19.83L448.50,19.17L445.83,18.83L444.50,18.17L441.83,17.83L439.83,17.00L437.83,16.83L435.83,16.00L433.83,15.83L432.50,15.17L429.83,14.83L428.50,14.17L425.83,13.83L424.50,13.17L421.83,12.83L420.50,12.17L417.83,11.83L416.50,11.17L413.83,10.83L412.50,10.17L409.83,9.83L407.83,9.00L406.67,9.00L403.83,8.00L401.83,7.83L400.67,7.17L398.83,7.00L396.00,6.00L394.83,6.00L392.50,5.17L390.00,5.00L387.17,4.33L384.83,4.00L384.67,4.17L376.67,4.17L372.50,5.00L370.00,5.17L367.83,6.00L366.17,6.17L365.00,6.83L363.83,7.00L362.17,7.83L361.17,8.00L359.50,9.00L358.67,9.17L357.50,10.00L356.67,10.17L350.33,14.17L347.17,16.83L342.17,21.83L340.17,24.17ZM468.83,53.17L470.50,51.33L471.17,51.00L473.83,50.83L475.83,51.67L477.83,51.83L479.83,52.67L481.83,52.83L483.83,53.67L485.83,53.83L487.83,54.67L489.83,54.83L491.83,55.67L493.83,55.83L495.83,56.67L497.83,56.83L499.83,57.67L501.83,57.83L503.83,58.67L505.83,58.83L507.83,59.67L509.83,59.83L511.83,60.67L513.83,60.83L516.67,61.83L517.83,61.83L519.83,62.67L521.67,62.83L523.67,63.67L525.50,63.83L527.67,64.67L529.50,64.83L531.67,65.67L533.17,65.83L534.67,66.83L535.67,68.00L536.00,68.67L536.00,70.33L535.67,71.00L533.50,72.83L531.33,73.00L529.17,72.17L527.33,72.00L525.17,71.17L523.33,71.00L521.17,70.17L519.33,70.00L517.17,69.17L515.33,69.00L513.17,68.17L511.33,68.00L509.17,67.17L507.33,67.00L505.17,66.17L503.33,66.00L501.17,65.17L499.33,65.00L497.17,64.17L495.33,64.00L493.17,63.17L490.67,62.83L489.17,62.17L486.83,61.83L485.50,61.17L482.83,60.83L481.50,60.17L478.83,59.83L476.83,59.00L474.83,58.83L473.50,58.17L471.33,57.83L470.00,56.83L468.83,55.17Z"/></g>\r
<g class="lg lg-phone-bot" fill="#ffffff" fill-rule="evenodd"><path d="M213.83,510.33L213.17,511.83L213.00,513.83L212.17,515.83L212.00,517.83L211.17,519.83L211.00,521.83L210.17,523.83L210.00,525.83L209.17,527.83L208.83,530.17L208.17,531.67L208.00,533.50L207.17,535.67L207.00,537.50L206.17,539.67L206.00,541.50L205.17,543.67L205.00,545.50L204.17,547.67L204.00,549.50L203.17,551.67L203.00,553.50L202.17,555.67L202.00,557.50L201.17,559.67L201.00,561.50L200.17,563.67L200.00,565.50L199.17,567.67L199.00,569.50L198.17,571.67L198.00,573.50L197.00,576.33L197.00,577.50L196.17,579.33L195.83,582.00L195.17,583.33L195.00,585.17L194.00,588.00L193.83,589.83L193.00,592.00L192.83,594.00L192.00,596.00L191.83,598.17L191.00,600.67L190.83,604.33L190.33,606.50L190.33,612.67L190.83,614.50L191.17,619.17L191.83,621.17L192.17,623.50L193.00,625.33L193.17,626.67L193.83,627.83L194.00,629.00L194.83,630.17L195.17,631.67L195.83,632.50L196.33,633.83L196.83,634.33L197.17,635.33L199.00,638.33L200.67,640.33L202.17,642.67L207.33,648.00L213.50,652.83L214.17,653.00L215.17,653.83L217.67,655.00L218.83,655.83L219.67,656.00L220.83,656.83L221.33,656.83L223.17,657.83L224.17,658.00L225.00,658.50L227.83,659.17L228.67,659.67L230.50,659.83L232.67,660.67L234.50,660.83L236.67,661.67L238.50,661.83L240.67,662.67L242.50,662.83L244.67,663.67L246.50,663.83L248.67,664.67L250.50,664.83L252.67,665.67L255.17,666.00L257.00,666.83L259.00,667.00L260.33,667.67L263.00,668.00L264.33,668.67L267.00,669.00L268.33,669.67L271.00,670.00L272.33,670.67L275.00,671.00L276.33,671.67L279.00,672.00L280.33,672.67L283.00,673.00L284.33,673.67L287.00,674.00L288.33,674.67L291.00,675.00L292.33,675.67L295.00,676.00L297.00,676.83L299.00,677.00L300.33,677.67L302.83,678.00L304.17,678.67L306.00,678.83L308.17,679.67L310.00,679.83L312.17,680.67L314.00,680.83L316.17,681.67L318.00,681.83L320.17,682.67L322.00,682.83L324.17,683.67L326.00,683.83L328.17,684.67L330.00,684.83L332.17,685.67L334.00,685.83L336.17,686.67L338.00,686.83L340.17,687.67L342.00,687.83L344.17,688.67L346.00,688.83L348.83,689.83L350.00,689.83L351.83,690.67L353.83,690.83L355.83,691.67L357.83,691.83L359.83,692.67L361.83,692.83L363.83,693.67L365.83,693.83L367.83,694.67L369.83,694.83L371.83,695.67L373.83,695.83L375.83,696.67L377.83,696.83L379.83,697.67L381.83,697.83L383.83,698.67L385.83,698.83L387.83,699.67L389.83,699.83L392.67,700.83L393.83,700.83L395.83,701.67L398.17,702.00L399.67,702.67L401.50,702.83L403.67,703.67L405.50,703.83L407.67,704.67L409.50,704.83L411.67,705.67L413.50,705.83L415.67,706.67L417.50,706.83L419.67,707.67L421.50,707.83L423.67,708.67L425.50,708.83L427.67,709.67L429.50,709.83L431.67,710.67L433.50,710.83L435.67,711.67L437.50,711.83L439.67,712.67L442.17,713.00L443.67,713.67L446.00,714.00L447.33,714.67L450.00,715.00L451.33,715.67L454.00,716.00L455.33,716.67L458.00,717.00L460.00,717.83L462.17,718.00L465.00,718.83L477.83,719.00L478.00,718.83L481.83,718.67L483.50,718.00L485.50,717.83L488.17,716.83L488.83,716.83L490.67,716.00L492.17,715.67L493.50,714.83L494.00,714.83L495.50,714.00L496.33,713.83L497.33,713.00L498.67,712.50L499.17,712.00L501.67,710.67L502.33,710.00L504.50,708.67L508.50,705.17L513.83,699.33L517.50,694.00L520.67,687.67L521.00,686.17L521.67,685.17L521.83,683.83L522.67,682.17L523.00,679.83L523.67,678.50L524.00,675.83L524.67,674.50L524.83,672.67L525.83,669.83L526.00,668.00L526.83,665.83L527.00,663.83L527.83,661.83L527.83,660.67L528.67,658.50L528.83,656.67L529.83,653.83L530.00,652.00L530.83,649.83L531.00,647.83L531.83,645.83L532.00,643.83L532.83,641.83L533.00,640.17L533.67,638.67L533.83,636.83L534.67,634.67L534.83,632.83L535.67,630.67L535.83,628.83L536.67,626.67L536.83,624.83L537.67,622.67L537.83,620.83L538.67,618.67L538.83,616.83L539.67,614.67L539.83,612.83L540.67,610.67L540.83,608.83L541.67,606.67L541.83,604.83L542.67,602.67L542.83,600.83L543.67,598.67L543.83,596.83L544.83,594.00L544.83,592.83L545.67,591.00L545.83,589.00L546.67,587.00L546.83,585.00L547.67,583.00L547.83,581.00L548.67,579.00L548.83,577.00L549.67,575.00L549.83,573.00L550.67,571.00L550.83,569.00L551.67,567.00L551.83,565.00L552.67,563.00L552.83,561.00L553.67,559.00L553.83,557.00L554.67,555.00L554.83,553.00L555.67,551.00L555.83,549.00L556.67,547.00L556.83,545.00L557.67,543.17L557.83,541.33L558.67,539.17L558.83,537.33L559.67,535.17L559.83,533.33L560.67,531.17L560.83,529.33L561.67,527.17L561.83,525.33L562.67,523.17L562.83,521.33L563.67,519.17L563.83,517.33L564.67,515.17L565.00,512.67L565.83,510.67L565.50,509.83L565.00,509.67L564.50,509.83L542.50,509.83L542.00,510.33L541.83,511.33L541.17,512.83L541.00,514.83L540.17,516.83L540.00,518.83L539.17,520.83L539.00,522.83L538.17,524.83L537.83,527.17L537.00,529.33L536.83,531.17L536.00,533.33L535.83,535.17L535.00,537.33L534.83,539.17L534.00,541.33L533.83,543.17L533.00,545.33L532.83,547.17L532.00,549.33L531.83,551.17L531.00,553.33L530.83,555.17L530.00,557.33L529.83,559.17L529.00,561.33L528.83,563.17L528.00,565.33L527.83,567.17L527.00,569.33L526.83,571.17L526.00,573.33L526.00,574.50L525.17,576.33L524.83,579.00L524.17,580.33L523.83,583.00L523.00,585.00L522.83,587.00L522.17,588.33L521.83,591.00L521.17,592.33L520.83,595.00L520.17,596.33L519.83,599.00L519.17,600.33L518.83,603.00L518.17,604.33L517.83,607.00L517.17,608.33L516.83,611.00L516.00,613.00L515.83,615.00L515.17,616.33L514.83,618.67L514.17,619.83L513.83,621.33L511.83,625.33L510.17,627.33L509.83,628.17L506.67,631.67L501.17,635.67L496.33,638.00L495.17,638.17L494.00,638.83L492.00,639.00L490.67,639.50L488.00,640.00L481.67,640.00L477.50,639.00L476.17,639.00L474.17,638.17L472.33,638.00L470.17,637.17L468.33,637.00L466.17,636.17L464.33,636.00L462.17,635.17L460.33,635.00L458.17,634.17L456.33,634.00L454.17,633.17L452.33,633.00L450.17,632.17L448.33,632.00L446.17,631.17L444.33,631.00L442.17,630.17L440.33,630.00L438.17,629.17L436.33,629.00L434.17,628.17L432.33,628.00L430.17,627.17L427.67,626.83L425.67,626.00L424.00,625.83L422.50,625.17L419.83,624.83L418.50,624.17L415.83,623.83L414.50,623.17L411.83,622.83L410.50,622.17L407.83,621.83L405.83,621.00L403.83,620.83L402.50,620.17L399.83,619.83L398.50,619.17L395.83,618.83L394.50,618.17L392.67,618.00L389.83,617.00L387.83,616.83L386.50,616.17L383.83,615.83L381.83,615.00L379.83,614.83L378.50,614.17L376.00,613.83L374.67,613.17L372.83,613.00L370.67,612.17L368.83,612.00L366.67,611.17L364.83,611.00L362.67,610.17L360.83,610.00L358.67,609.17L356.83,609.00L354.67,608.17L352.83,608.00L350.67,607.17L348.83,607.00L346.67,606.17L344.83,606.00L342.67,605.17L340.83,605.00L338.67,604.17L336.83,604.00L334.67,603.17L332.83,603.00L330.67,602.17L328.17,601.83L326.83,601.17L325.00,601.00L323.00,600.17L321.00,600.00L319.00,599.17L317.00,599.00L315.00,598.17L313.00,598.00L311.00,597.17L309.00,597.00L307.00,596.17L305.00,596.00L303.00,595.17L301.00,595.00L299.00,594.17L297.00,594.00L295.00,593.17L293.00,593.00L291.00,592.17L289.00,592.00L287.00,591.17L285.00,591.00L282.17,590.00L281.00,590.00L279.00,589.17L276.67,588.83L275.17,588.17L273.33,588.00L271.17,587.17L269.33,587.00L267.17,586.17L265.33,586.00L263.17,585.17L261.33,585.00L259.17,584.17L257.33,584.00L255.17,583.17L252.67,582.83L250.67,582.00L249.33,581.83L248.33,581.17L247.33,581.00L241.33,577.67L239.50,576.00L238.83,575.67L235.17,572.00L234.83,571.33L233.83,570.33L232.67,568.33L232.00,567.67L229.83,563.33L229.67,562.17L228.83,560.50L228.83,559.67L228.17,557.83L228.17,556.83L227.83,555.83L227.83,549.17L228.83,545.50L228.83,544.33L229.67,542.17L229.83,540.33L230.67,538.17L230.83,536.33L231.67,534.17L231.83,532.33L232.83,529.50L232.83,528.33L233.67,526.50L233.83,524.67L234.83,521.83L235.00,519.83L235.67,518.50L236.00,515.83L236.67,514.50L236.83,512.67L237.50,511.00L237.50,510.17L237.00,509.83L215.33,509.83L214.83,509.67ZM352.17,628.83L356.83,628.83L360.33,629.83L361.17,629.83L363.17,630.83L364.00,631.00L368.67,634.17L371.83,637.67L372.17,638.50L372.83,639.17L373.67,640.67L375.00,643.83L375.00,644.83L375.83,647.50L376.00,651.50L375.67,653.67L375.17,654.83L374.83,657.00L372.67,661.50L371.00,663.67L368.00,666.67L366.50,667.83L363.00,669.83L362.00,670.00L359.50,671.00L358.00,671.00L357.00,671.33L352.00,671.33L351.17,671.00L349.67,671.00L348.83,670.83L347.67,670.17L346.17,669.83L345.67,669.33L342.33,667.67L340.17,665.83L337.17,662.50L334.83,658.33L334.67,657.17L333.83,655.50L333.83,654.17L333.50,653.17L333.50,647.33L333.83,646.17L333.83,644.83L334.67,643.17L335.00,641.67L337.00,638.17L338.83,635.83L340.67,634.00L341.17,633.83L343.67,631.83L347.50,630.00L348.83,629.83Z"/></g>\r
<g class="lg lg-U" fill="#ffffff" fill-rule="evenodd"><path d="M151.67,344.67L151.17,344.17L146.00,344.17L145.83,344.33L132.17,344.33L130.33,344.83L121.67,344.83L121.33,345.00L121.00,345.83L121.17,346.50L121.00,352.17L120.67,354.67L120.17,356.33L119.83,359.67L119.33,360.67L119.00,362.50L118.17,364.17L117.83,365.67L117.33,366.17L117.00,367.17L114.83,370.33L111.50,373.67L108.50,375.67L106.17,376.83L104.83,377.17L103.83,377.83L102.33,378.00L101.17,378.67L100.00,379.00L97.83,379.17L96.17,379.83L92.67,380.00L91.50,380.33L89.17,380.50L88.33,380.83L72.00,381.00L71.83,380.83L69.17,380.83L67.33,380.33L64.33,380.00L62.17,380.00L59.50,379.17L57.33,379.00L55.50,378.17L53.67,377.83L52.50,377.17L51.17,376.83L50.67,376.33L47.33,374.67L44.67,372.50L41.83,369.33L40.00,366.33L39.83,365.50L38.83,363.67L38.83,363.00L38.00,361.17L37.83,359.33L36.83,355.83L36.83,353.33L36.50,351.17L36.50,347.33L36.33,346.67L35.83,346.17L34.67,346.00L34.50,346.17L28.67,346.17L28.50,346.33L14.50,346.33L13.33,346.83L6.33,346.83L6.17,346.67L5.00,347.00L4.67,347.83L4.83,348.17L5.00,357.50L5.33,360.33L6.00,363.00L6.00,365.17L6.83,367.67L7.00,369.83L7.83,371.83L8.17,374.17L8.83,375.33L9.00,376.67L9.83,378.17L10.17,379.67L13.17,385.83L13.67,386.33L14.17,387.50L16.17,390.50L18.17,393.00L23.83,398.67L27.67,401.67L32.50,404.67L33.67,405.00L34.17,405.50L35.67,406.00L37.00,406.83L38.00,407.00L39.33,407.83L40.50,408.00L42.17,408.83L43.50,409.00L44.67,409.67L47.00,410.00L49.00,410.83L51.17,411.00L53.67,411.83L55.83,411.83L56.67,412.17L60.50,412.83L66.33,413.00L67.50,413.50L71.50,413.50L71.67,413.67L88.33,413.50L90.00,413.00L95.50,412.83L98.67,412.33L99.50,412.00L103.17,411.67L105.83,410.83L108.00,410.67L109.83,409.83L111.50,409.67L112.83,409.00L114.00,408.83L115.67,408.00L117.17,407.67L118.17,407.00L119.67,406.67L120.50,406.00L121.33,405.83L122.83,404.83L123.67,404.67L128.33,401.83L133.83,397.50L136.83,394.50L140.83,389.33L141.83,387.50L142.67,386.50L145.67,380.50L145.83,379.50L146.83,377.67L147.00,376.33L147.83,374.67L148.00,373.17L148.83,371.17L148.83,370.00L149.67,367.83L149.83,365.17L150.83,361.17L151.00,355.50L151.50,354.33ZM121.67,263.50L121.17,264.00L121.00,264.83L121.17,265.50L121.17,319.33L121.00,319.50L121.17,320.67L121.67,321.00L133.33,321.00L135.50,321.50L151.17,321.67L151.67,321.17L151.67,265.33L151.83,265.17L151.67,264.00L151.17,263.50L150.50,263.33L122.33,263.33ZM4.83,264.00L4.83,317.67L4.67,318.00L5.00,318.83L5.83,319.17L6.33,319.00L16.33,319.00L18.17,319.50L31.83,319.50L34.50,319.83L35.83,319.67L36.33,319.17L36.50,318.50L36.50,264.50L36.33,264.00L35.33,263.33L5.67,263.33Z"/></g>\r
<g class="lg lg-P" fill="#ffffff" fill-rule="evenodd"><path d="M197.83,343.50L195.17,343.33L193.33,343.83L168.33,344.00L167.83,344.33L167.67,344.83L167.83,345.33L167.83,411.17L168.33,411.67L168.83,411.83L169.50,411.67L196.50,411.67L197.00,411.83L197.83,411.67L198.33,411.17L198.50,410.50L198.50,344.50ZM308.83,342.33L308.17,341.67L307.33,341.83L296.00,341.83L295.83,342.00L280.50,342.00L280.33,342.17L268.17,342.17L268.00,342.00L266.50,342.33L253.17,342.33L251.33,342.83L208.67,343.17L206.67,343.50L206.17,344.00L206.00,344.83L206.17,345.50L206.17,371.33L206.00,372.00L206.17,372.50L206.67,372.83L267.17,372.83L270.17,372.50L271.50,372.00L275.17,371.67L276.67,371.00L278.83,370.67L280.00,370.00L281.17,369.83L282.83,369.00L284.17,368.67L284.67,368.17L286.33,367.67L286.83,367.17L288.17,366.67L290.33,365.17L291.50,364.67L297.50,359.83L300.83,356.17L301.00,355.67L303.67,352.50L304.17,351.33L305.67,349.17L306.00,348.17L306.50,347.67L307.00,346.17L307.67,345.33L308.00,344.00L308.67,343.17ZM167.83,264.00L167.83,320.50L167.67,321.00L167.83,321.50L168.33,321.83L196.33,322.00L196.50,322.17L198.00,322.00L198.50,321.33L198.50,298.33L198.33,297.83L198.67,297.00L199.83,296.33L200.33,296.50L263.67,296.50L263.83,296.33L264.83,296.67L268.67,297.00L270.33,297.83L271.50,298.00L273.33,299.00L275.83,300.83L277.83,302.83L279.67,305.33L280.17,306.67L280.83,307.50L281.00,308.67L282.00,311.00L282.33,314.33L282.83,316.33L282.83,320.50L282.33,322.33L282.67,323.50L283.67,323.83L299.00,323.83L299.17,324.00L311.50,324.00L311.67,324.17L312.50,324.00L312.83,323.50L313.00,322.50L312.83,308.50L312.00,305.00L311.67,301.67L311.00,300.17L310.83,298.33L309.83,296.00L309.67,294.67L309.00,293.67L308.67,292.17L306.50,287.67L304.67,284.50L301.83,280.50L297.83,276.17L294.50,273.33L293.50,272.83L291.50,271.17L290.50,270.83L289.83,270.17L283.50,267.00L282.83,267.00L281.17,266.17L279.83,266.00L278.00,265.17L276.00,265.00L274.33,264.33L272.33,264.00L268.67,263.83L267.33,263.33L168.67,263.33Z"/></g>\r
<g class="lg lg-D" fill="#ffffff" fill-rule="evenodd"><path d="M469.83,339.50L469.33,339.00L447.33,339.17L447.17,339.33L439.67,339.33L439.33,339.50L439.00,340.17L438.83,343.17L438.33,344.50L437.83,349.00L437.17,350.33L437.00,352.00L436.17,353.67L435.83,355.33L432.83,361.50L430.83,364.50L429.17,366.50L424.83,370.83L424.17,371.17L422.33,372.83L419.33,374.67L414.67,376.83L413.33,377.00L410.83,378.00L407.17,378.33L405.33,378.83L356.67,378.83L355.83,378.17L355.67,377.33L355.67,342.50L355.83,342.33L355.67,341.33L355.17,341.00L325.67,341.33L324.83,342.00L324.83,411.17L325.00,411.50L325.83,411.83L326.50,411.67L408.83,411.67L413.33,410.83L415.17,410.83L417.67,410.00L419.83,409.83L422.17,408.83L423.67,408.67L425.17,407.83L426.33,407.67L427.33,407.00L428.33,406.83L429.67,406.00L430.50,405.83L432.83,404.67L433.50,404.00L434.83,403.50L440.50,399.83L441.33,399.00L443.17,397.83L447.50,394.00L450.83,390.50L455.67,384.50L456.17,383.33L457.67,381.50L458.00,380.50L458.67,379.83L459.17,378.67L459.67,378.17L459.83,377.33L460.67,376.17L461.00,375.17L461.50,374.67L462.00,373.00L462.67,372.17L463.00,370.83L463.83,369.50L464.00,368.33L464.67,367.33L464.83,366.17L465.67,364.67L466.00,362.67L466.50,361.83L467.00,359.17L467.67,357.67L468.00,354.67L468.83,352.17L469.00,348.50L469.33,347.83L469.67,345.83ZM324.83,264.00L324.83,323.83L325.67,324.50L346.33,324.67L346.50,324.83L355.17,324.83L355.50,324.67L355.83,324.00L355.67,323.33L355.67,297.67L356.33,296.50L356.83,296.33L357.33,296.50L406.17,296.50L407.67,296.83L410.00,296.83L412.17,297.67L413.67,297.83L415.00,298.50L416.50,298.83L417.67,299.67L418.50,299.83L419.67,300.67L420.67,301.00L421.33,301.67L423.17,302.67L427.00,305.83L431.17,310.67L432.17,312.50L433.00,313.50L433.17,314.17L433.67,314.67L434.17,316.17L434.67,316.67L435.00,317.83L435.83,319.17L436.00,320.50L436.83,322.00L437.00,323.50L438.00,326.00L438.67,326.50L468.67,326.83L469.17,326.67L469.50,326.17L468.83,322.50L468.67,319.33L467.83,316.83L467.67,314.67L466.83,312.67L466.50,310.67L466.00,309.83L465.83,308.33L465.00,307.00L464.67,305.50L463.83,303.83L463.83,303.33L463.00,302.00L462.67,300.67L461.83,299.50L461.67,298.67L460.83,297.50L460.67,296.67L460.17,296.17L459.67,295.00L459.00,294.33L458.67,293.33L457.83,292.33L456.83,290.50L452.83,285.33L445.50,278.00L438.83,273.17L436.17,271.83L435.67,271.33L434.33,270.83L433.83,270.33L432.33,269.83L431.00,269.00L430.50,269.00L429.17,268.17L428.17,268.00L426.67,267.17L424.83,266.83L423.67,266.17L421.67,265.83L419.50,265.00L418.00,265.00L415.50,264.17L410.50,263.83L408.33,263.33L325.67,263.33Z"/></g>\r
<g class="lg lg-power" fill="#ff1f2d" fill-rule="evenodd"><path d="M627.83,283.50L623.00,278.83L621.17,277.83L619.17,275.83L617.17,274.83L616.50,274.00L615.33,273.17L614.50,273.00L613.83,272.33L613.33,272.17L613.00,272.50L613.00,273.50L612.00,274.83L612.00,276.50L611.00,278.00L611.00,279.50L610.17,280.83L610.00,282.50L609.00,284.50L609.00,286.50L608.00,287.83L608.00,289.50L607.00,290.83L607.00,292.50L606.00,294.00L606.00,295.50L605.17,296.83L605.00,298.50L604.33,299.67L604.00,300.83L604.00,302.50L603.00,303.83L603.17,305.67L606.83,309.17L607.33,310.50L608.83,312.17L609.17,313.33L609.83,314.00L612.00,318.33L612.00,319.00L612.33,319.67L613.00,320.33L613.00,321.83L614.00,323.33L614.00,325.67L614.33,327.00L615.00,328.33L615.00,332.50L615.17,332.67L615.00,334.17L615.33,335.67L615.33,340.67L615.00,342.50L615.00,346.50L614.17,348.00L614.00,350.50L613.17,352.17L613.00,354.33L612.00,355.50L612.00,356.50L611.17,357.50L611.00,358.50L610.17,359.50L610.00,360.50L609.17,361.33L608.83,362.67L607.33,364.17L606.83,365.67L601.67,370.83L599.33,372.17L597.67,373.83L596.67,374.00L595.67,374.83L594.67,375.00L593.67,375.83L592.67,376.00L591.33,377.00L589.17,377.17L587.50,378.00L585.50,378.00L583.67,378.33L582.50,379.00L545.33,379.00L544.17,378.33L542.17,378.00L539.33,378.00L538.00,377.00L536.50,377.00L535.50,376.17L534.33,376.00L533.33,375.17L532.33,375.00L531.50,374.17L530.17,373.83L528.33,372.00L526.17,370.83L522.00,366.67L521.67,365.50L520.00,363.67L518.67,361.17L518.00,360.67L517.83,359.50L516.83,358.33L516.83,357.17L516.00,356.00L515.67,354.50L514.83,353.50L514.83,351.83L513.83,350.50L513.83,347.50L512.83,345.50L512.83,340.50L512.67,340.33L512.83,329.33L513.67,327.67L513.83,324.33L514.83,322.83L514.83,321.33L515.83,319.83L515.83,318.50L516.67,317.50L516.83,316.50L517.67,315.50L518.00,314.17L518.83,313.33L519.83,311.33L520.83,310.33L522.00,308.17L526.17,304.00L528.33,302.83L529.33,301.83L531.67,300.67L532.67,299.67L532.83,298.50L531.00,296.67L530.50,295.33L528.83,293.33L528.00,292.67L527.50,291.33L525.83,289.33L525.00,288.67L523.83,286.50L522.00,284.67L520.83,282.50L519.00,280.67L517.83,278.50L516.00,276.67L515.50,275.50L513.67,273.17L513.33,273.00L512.67,273.17L510.50,275.00L509.83,275.17L507.33,277.00L504.67,279.83L502.67,281.00L501.00,282.67L499.83,284.67L496.17,288.33L494.83,290.67L493.33,292.50L493.00,293.50L492.33,294.17L491.83,295.67L491.00,296.50L491.00,297.33L490.17,298.17L490.00,299.33L489.17,300.17L489.00,301.33L488.00,302.67L487.83,303.83L487.17,304.50L487.00,306.50L486.33,307.17L486.00,307.83L486.00,308.67L485.17,310.17L485.00,312.50L484.00,314.17L484.00,316.50L483.17,318.00L483.00,322.50L482.33,323.67L482.00,325.83L482.00,346.33L482.17,347.83L483.00,349.33L483.00,353.33L484.00,355.33L484.00,358.00L485.00,359.33L485.00,361.67L486.00,363.33L486.00,364.83L487.00,366.33L487.17,368.00L487.83,368.83L488.17,370.33L489.00,371.33L489.00,372.17L489.83,373.17L490.00,374.17L490.83,375.17L491.00,376.17L492.00,377.33L492.17,378.33L492.83,379.00L493.33,380.33L494.83,382.17L496.00,384.33L497.83,386.17L498.33,387.50L499.00,388.33L507.67,397.00L509.33,398.33L510.67,399.00L512.17,400.50L513.67,401.00L514.33,401.83L515.50,402.67L516.67,403.00L517.50,403.83L518.33,403.83L519.17,404.67L520.33,404.83L521.17,405.67L522.33,405.83L523.17,406.67L524.50,406.83L525.50,407.67L527.50,407.83L528.83,408.83L530.50,408.83L532.00,409.83L534.50,409.83L535.50,410.67L539.50,410.83L541.00,411.50L542.50,411.50L543.83,411.83L544.17,411.67L583.67,411.67L583.83,411.83L586.17,411.50L587.33,410.83L591.33,410.83L592.17,410.67L593.33,409.83L596.00,409.83L597.33,408.83L599.50,408.83L600.83,408.00L602.67,407.50L603.33,406.83L604.67,406.83L605.83,406.00L606.67,405.83L610.67,403.67L611.17,403.00L612.50,402.67L613.33,401.83L615.33,400.83L617.17,399.00L618.33,398.67L619.17,398.00L630.00,387.17L631.00,385.17L632.83,383.33L633.83,381.33L634.67,380.50L635.00,379.17L636.00,378.17L638.17,373.67L638.67,373.17L638.83,371.50L639.67,370.67L639.83,369.33L640.67,368.33L641.00,366.83L641.67,366.00L641.83,364.17L642.83,362.50L642.83,360.33L643.83,358.83L643.83,356.33L644.83,354.83L644.83,351.33L645.50,350.33L645.83,348.33L645.83,342.33L646.50,341.17L646.50,330.67L645.83,329.50L645.83,323.67L645.50,321.83L644.83,320.50L644.83,317.50L643.83,315.50L643.83,313.33L642.83,311.50L642.83,310.00L641.83,308.50L641.67,306.50L640.83,305.50L640.83,304.50L639.83,303.33L639.83,302.00L638.83,300.50L638.67,299.50L637.83,298.50L637.67,297.50L637.00,296.83L635.67,294.17L635.00,293.67L634.50,292.17L633.00,290.67L632.67,289.50L631.67,288.17L630.00,286.67L629.50,285.50ZM552.17,240.00L551.67,240.17L551.33,240.67L551.33,317.17L551.67,317.67L552.17,317.83L576.33,317.83L576.83,317.33L576.83,240.50L576.33,240.00Z"/></g>\r
<g class="lg lg-S" fill="#ffffff" fill-rule="evenodd"><path d="M799.83,341.50L795.50,335.00L793.67,333.50L792.50,333.50L791.50,333.83L735.17,334.33L733.33,334.83L676.50,335.33L675.33,335.83L668.50,335.83L668.33,336.67L672.33,340.83L676.00,343.67L678.50,345.00L679.00,345.50L680.33,346.00L681.50,346.83L682.33,347.00L683.50,347.67L684.50,347.83L685.83,348.67L687.50,348.83L689.33,349.67L691.67,349.83L693.50,350.50L696.33,350.83L762.17,350.83L764.83,351.17L766.33,351.83L767.17,351.83L770.00,353.17L771.17,354.00L772.83,355.83L773.83,357.50L775.00,361.83L775.00,367.67L774.00,370.33L773.83,371.50L773.17,372.33L772.67,373.50L770.17,376.00L767.00,377.83L764.67,378.17L762.33,378.83L660.67,378.83L660.17,379.17L660.00,379.83L660.17,380.50L660.17,411.17L660.67,411.67L764.67,411.67L764.83,411.83L770.33,410.83L773.00,410.67L775.00,409.83L776.67,409.67L777.83,409.00L778.83,408.83L780.83,407.83L781.33,407.83L784.00,406.50L784.50,406.00L785.50,405.67L788.50,403.67L791.50,401.17L795.83,396.50L798.67,392.17L799.00,391.17L799.50,390.67L800.00,389.17L800.67,388.33L800.83,387.33L801.67,386.00L802.00,384.00L802.83,382.50L802.83,381.33L803.67,379.17L803.83,376.50L804.67,372.83L804.67,369.50L804.83,369.33L804.67,359.67L804.33,357.17L804.00,356.33L803.67,352.67L803.00,351.17L802.67,348.67L802.00,347.50L801.83,346.17L800.83,344.33L800.83,343.83L800.00,342.33ZM660.17,292.17L660.00,294.00L659.00,297.17L658.83,300.67L658.33,302.50L658.33,311.33L658.83,312.67L659.00,316.17L660.00,319.67L660.00,320.83L660.83,322.67L661.17,324.33L661.83,325.33L662.00,326.50L663.33,329.17L664.33,329.83L665.33,330.00L679.33,330.00L680.50,330.50L737.33,331.00L738.50,331.50L781.33,331.83L781.50,332.00L790.33,332.00L791.17,332.17L791.67,331.83L791.50,331.00L789.33,329.67L787.50,328.17L786.50,327.83L786.00,327.33L783.50,326.00L783.00,326.00L781.33,325.17L779.83,324.83L778.67,324.17L776.67,323.83L775.17,323.17L773.00,323.00L769.83,322.17L763.67,322.00L763.50,321.83L700.33,321.83L696.50,320.83L695.67,320.17L694.67,319.83L692.17,317.17L690.83,314.50L690.00,308.50L690.50,307.17L690.83,303.83L691.83,301.50L692.67,300.33L695.17,298.00L697.67,296.83L699.00,296.83L699.83,296.50L797.33,296.50L797.83,296.33L798.50,295.33L798.50,264.50L798.33,264.00L797.33,263.33L697.50,263.33L695.67,263.83L692.17,264.00L689.00,265.00L687.17,265.17L686.00,265.83L684.33,266.17L681.00,267.83L679.67,268.17L677.50,269.67L676.50,270.00L672.17,273.17L668.00,277.33L665.17,281.17L662.00,287.17L662.00,287.67L661.17,289.17L660.83,291.00Z"/></g>\r
<g class="lg lg-tag" fill="#ff1f2d" fill-rule="evenodd"><path d="M580.67,446.17L580.00,447.00L580.00,451.33L580.17,451.67L581.33,452.67L581.83,452.83L584.17,452.67L584.83,453.17L585.00,453.67L584.17,455.33L584.00,458.50L583.17,459.83L583.00,462.50L582.33,463.67L582.00,465.00L582.00,467.50L581.00,469.50L581.00,472.50L580.00,474.00L580.00,476.50L579.33,477.67L579.33,478.17L580.17,479.17L581.00,479.50L585.17,479.50L586.83,478.50L587.83,476.83L587.83,474.33L588.67,472.50L588.83,469.33L589.50,468.33L589.83,467.00L589.83,464.33L590.50,463.33L590.83,462.00L590.83,459.33L591.50,458.33L591.83,457.00L591.83,454.33L592.83,453.00L593.67,452.67L599.33,452.67L600.50,452.83L602.67,454.00L603.83,455.17L605.00,457.33L605.00,458.83L605.33,460.00L605.33,471.33L605.50,472.00L605.00,472.83L604.17,473.17L596.67,473.17L596.50,473.00L594.67,473.17L594.00,474.00L594.00,478.33L594.17,478.67L595.67,479.50L612.00,479.50L612.67,479.17L613.50,478.33L613.83,477.00L613.67,476.67L613.50,457.67L612.83,456.50L612.83,454.50L612.00,453.67L611.67,452.17L611.00,451.67L610.17,450.17L609.33,449.33L608.17,448.83L607.67,448.17L606.17,447.17L604.33,447.00L602.83,446.17L601.33,446.00L581.00,446.00ZM540.33,446.17L539.33,447.67L539.33,478.00L539.67,478.67L540.17,479.17L541.00,479.50L545.83,479.50L546.67,479.17L547.67,478.00L547.83,477.00L547.67,476.50L547.67,453.67L548.00,452.83L549.00,452.33L549.17,452.50L556.00,452.50L556.83,452.83L558.50,452.83L559.50,453.67L560.67,454.00L561.83,455.17L562.17,456.50L563.00,457.33L563.00,461.17L563.17,461.33L563.17,476.67L563.00,477.83L563.33,478.67L564.67,479.50L569.17,479.50L570.50,478.83L571.50,477.17L571.50,460.00L570.83,458.50L570.83,455.17L569.83,453.50L569.67,452.50L568.67,451.17L565.33,448.17L564.33,448.00L562.83,447.00L561.33,447.00L559.17,446.17L557.67,446.00L540.67,446.00ZM491.17,446.50L491.00,447.00L491.00,469.83L491.17,470.33L491.83,471.00L492.00,472.33L492.83,473.17L493.33,474.50L495.50,476.67L496.67,477.00L497.17,477.67L498.67,478.67L500.50,478.83L502.50,479.83L515.50,479.83L516.33,479.67L517.33,478.83L519.17,478.83L520.50,477.83L521.67,477.67L522.17,477.00L523.33,476.67L526.83,473.33L528.17,470.67L528.67,470.17L528.83,468.33L529.67,467.00L529.83,466.00L529.83,447.50L528.67,446.17L528.33,446.00L523.50,446.00L522.33,447.17L522.00,448.00L522.17,448.83L522.00,450.33L522.17,451.33L522.00,466.33L521.17,467.33L520.83,468.67L517.67,471.83L516.50,472.17L515.50,473.00L513.83,473.00L512.83,473.33L506.50,473.33L505.50,473.00L504.33,473.00L503.33,472.17L502.17,471.83L500.00,469.67L499.83,468.33L500.50,467.83L503.67,467.83L505.33,466.83L506.67,466.67L507.50,465.83L508.33,465.83L512.50,461.67L512.83,461.00L512.83,460.33L513.83,458.83L513.83,455.33L514.50,454.17L514.50,448.67L513.83,447.50L513.67,446.50L513.00,446.00L508.00,446.00L507.17,446.50L507.00,447.00L507.00,455.50L506.17,456.83L506.00,458.50L505.33,459.17L504.67,460.83L503.17,461.33L502.50,462.00L501.00,462.17L499.50,463.00L499.00,462.83L498.50,462.17L498.50,448.00L497.67,446.33L497.00,446.00L492.00,446.00ZM455.17,446.17L454.17,447.33L454.00,447.83L454.17,451.33L454.83,452.00L456.00,452.50L464.83,452.50L465.67,452.83L467.50,452.83L468.50,453.67L469.67,454.00L470.17,454.67L470.17,455.00L471.00,456.17L471.17,457.00L472.00,458.17L472.00,472.50L471.17,473.17L454.50,473.17L453.67,474.17L453.33,475.00L453.33,477.17L454.17,479.00L454.83,479.50L482.17,479.50L483.50,478.83L483.83,478.33L483.83,474.00L483.17,473.17L481.67,473.17L480.83,472.83L480.33,472.00L480.50,471.33L480.50,458.67L479.83,457.50L479.67,454.50L479.00,453.83L478.83,452.67L477.83,451.33L475.67,449.17L474.33,448.17L473.33,448.00L471.83,447.00L469.33,447.00L468.00,446.17L467.00,446.00L455.50,446.00ZM438.50,446.00L437.33,447.17L437.00,448.17L437.17,448.50L437.17,463.33L437.00,463.83L437.33,464.67L438.50,465.83L444.33,465.83L445.83,464.17L445.67,463.17L445.67,448.83L445.83,447.67L444.33,446.00ZM397.50,446.17L397.00,447.00L397.00,478.33L397.17,478.67L398.67,479.50L426.17,479.50L427.50,478.83L427.83,478.33L427.83,456.50L426.83,454.50L426.83,453.50L426.00,452.67L425.67,451.33L423.33,449.00L420.67,447.67L420.17,447.17L417.33,447.00L416.00,446.17L415.00,446.00L398.00,446.00ZM404.33,452.67L404.67,452.50L412.67,452.50L413.67,452.83L415.50,452.83L416.17,453.50L417.83,454.17L419.00,456.33L420.00,457.50L420.00,472.50L419.17,473.17L405.00,473.17L404.00,472.67L403.83,472.33L403.83,453.33ZM363.50,446.00L362.00,447.67L362.17,448.83L362.17,478.33L362.33,478.67L363.67,479.50L369.00,479.50L369.67,479.17L370.67,478.00L370.67,447.50L369.33,446.00ZM320.33,446.17L319.33,447.67L319.33,468.00L320.00,469.33L320.00,471.00L321.00,472.33L321.17,473.50L325.17,477.67L326.67,478.67L328.50,478.83L330.50,479.83L341.50,479.83L342.33,479.67L343.33,478.83L345.00,478.83L346.33,477.83L347.50,477.67L348.50,476.83L351.67,473.17L351.83,471.33L352.83,469.83L352.83,456.50L352.67,455.67L351.83,454.50L351.83,453.50L351.00,452.67L350.83,451.50L349.83,450.33L347.33,448.17L346.33,448.00L345.33,447.17L343.33,447.00L341.67,446.17L339.67,446.17L339.50,446.00L320.67,446.00ZM327.50,452.50L327.83,452.33L328.33,452.50L337.83,452.50L338.83,452.83L340.50,452.83L341.50,453.67L342.67,454.00L343.83,455.17L344.17,456.33L345.00,457.33L345.00,460.17L345.17,460.33L345.00,468.50L343.83,470.67L341.67,472.83L338.17,473.33L333.83,473.33L333.00,473.00L331.50,473.00L330.33,472.00L329.83,471.83L328.00,469.83L327.67,468.67L326.83,467.50L326.83,453.33ZM268.17,446.00L267.00,447.17L267.00,478.33L267.33,478.83L268.67,479.50L273.17,479.50L274.50,478.83L275.50,477.17L275.50,448.00L274.67,446.33L274.00,446.00ZM196.83,446.17L196.00,447.17L196.00,451.33L196.33,451.83L197.67,452.50L208.00,452.50L209.00,452.83L210.50,452.83L212.67,454.00L213.83,455.17L215.00,457.33L215.00,459.17L215.33,460.33L215.33,478.00L216.17,479.17L217.00,479.50L221.83,479.50L222.67,479.17L223.17,478.67L223.50,477.83L223.50,458.00L222.83,456.50L222.83,454.50L222.00,453.67L221.67,452.17L217.33,448.00L216.33,448.00L215.00,447.00L213.33,447.00L211.67,446.17L209.50,446.17L209.33,446.00L197.17,446.00ZM284.50,438.00L284.00,438.50L284.00,451.67L284.67,452.50L285.83,452.83L286.33,452.67L298.50,452.83L299.50,453.67L300.67,454.00L301.83,455.17L302.17,457.17L303.00,458.33L303.00,463.50L302.33,464.50L302.00,466.50L301.33,467.17L300.83,468.67L299.67,469.83L298.17,470.33L297.50,471.00L296.50,471.17L295.50,472.00L294.67,472.00L293.33,473.00L292.17,473.17L291.33,474.67L291.33,478.17L292.00,479.50L292.50,479.83L294.83,479.83L296.33,478.83L297.83,478.83L299.33,477.83L300.17,477.83L301.17,477.00L302.67,476.50L304.17,475.00L305.50,474.50L307.00,473.00L308.00,471.17L308.67,470.67L309.67,469.17L309.83,467.33L310.83,466.00L310.83,455.50L310.67,454.67L310.00,453.83L309.83,452.67L308.83,451.50L308.50,450.33L306.50,448.50L304.67,447.67L304.17,447.17L302.33,447.00L301.00,446.33L298.83,446.00L292.33,446.00L291.67,445.67L291.33,445.00L291.50,439.83L290.83,438.50L290.33,438.00ZM231.67,438.00L231.00,438.67L231.00,451.33L231.17,451.67L232.33,452.67L232.83,452.83L233.67,452.67L245.50,452.83L246.50,453.67L247.67,454.00L248.83,455.17L249.17,456.50L250.00,457.33L250.00,464.50L249.17,465.50L249.00,466.50L248.33,467.33L247.83,468.67L246.67,469.83L245.50,470.17L244.83,470.83L242.50,472.00L241.83,472.00L241.17,472.33L240.50,473.00L239.50,473.00L239.00,473.50L239.00,474.50L238.33,475.67L238.33,478.17L239.00,479.50L239.50,479.83L241.83,479.83L243.33,478.83L244.83,478.83L246.33,477.83L247.17,477.83L248.17,477.00L249.17,476.83L250.33,475.83L251.50,475.33L254.67,472.33L255.00,471.17L255.83,470.50L256.67,469.33L257.00,467.83L257.83,466.50L257.83,463.33L258.50,462.17L258.50,459.67L257.83,458.50L257.83,455.00L256.83,453.50L256.83,452.50L256.00,451.67L255.67,450.50L253.33,448.33L252.00,447.83L250.83,447.00L249.33,447.00L247.50,446.17L239.33,446.00L238.33,445.00L238.50,444.50L238.50,439.67L237.83,438.33L237.33,438.00Z"/></g>\r
</svg>`});function Bb(s){s.innerHTML=`
    <div class="ix-grid"></div>
    <div class="ix-glow"></div>
    <div class="ix-corners"><i></i><i></i><i></i><i></i></div>
    <div class="ix-hud"><span class="ix-code">SYS.BOOT</span><b class="ix-pct">000</b></div>
    <div class="ix-logo">${d3}<div class="ix-flare"></div></div>
    <div class="ix-line"></div>`;let t=s.querySelector("svg");t.removeAttribute("class"),t.setAttribute("class","ix-svg"),t.setAttribute("aria-hidden","true");let e=document.createElementNS(jl,"defs");e.innerHTML=`
    <clipPath id="ix-band"><rect x="0" y="${Jp[0]}" width="808" height="${Jp[1]-Jp[0]}"/></clipPath>
    <filter id="ix-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur id="ix-blur-d" stdDeviation="0 0"/></filter>
    <filter id="ix-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="ix-sheen" gradientUnits="userSpaceOnUse" x1="-400" y1="0" x2="-100" y2="120">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>`,t.prepend(e);let n=[".lg-U",".lg-P",".lg-D",".lg-power",".lg-S"],i=7,r=()=>(i=i*16807%2147483647)/2147483647,a=n.map((o,l)=>{let c=t.querySelector(o),h=c.getBBox(),d=document.createElementNS(jl,"g");d.setAttribute("clip-path","url(#ix-band)");let f=document.createElementNS(jl,"g");f.setAttribute("filter","url(#ix-blur)");let u=7+l*2;for(let p=1;p<=u;p++){let g=document.createElementNS(jl,"text");g.textContent=p3[r()*p3.length|0],g.setAttribute("x",h.x+h.width/2),g.setAttribute("y",h.y+h.height/2-14+p*m3),g.setAttribute("class","ix-glyph"+(p%5===2?" red":"")),f.appendChild(g)}return c.parentNode.insertBefore(d,c),f.appendChild(c),d.appendChild(f),{reel:f,n:u}});return{svg:t,reels:a}}function g3(s,t,e={}){let{svg:n,reels:i}=Bb(s),r=p=>s.querySelector(p),a=[...n.querySelectorAll(".lg-phone-top path, .lg-phone-bot path")],o=n.querySelector(".lg-tag"),l=n.querySelector(".lg-power"),c=n.querySelector("#ix-blur-d"),h=n.querySelector("#ix-sheen"),d=document.createElementNS(jl,"g");d.setAttribute("fill","url(#ix-sheen)"),d.setAttribute("style","mix-blend-mode:screen"),n.querySelectorAll(".lg path").forEach(p=>d.appendChild(p.cloneNode())),n.appendChild(d),a.forEach(p=>{p.setAttribute("pathLength","1"),p.style.strokeDasharray="1",p.style.strokeDashoffset="1"}),qe.set(n.querySelectorAll(".lg-phone-top, .lg-phone-bot"),{attr:{stroke:"#fff","stroke-width":2.2},fillOpacity:0}),qe.set(o,{clipPath:"inset(0 0 0 100%)",filter:"blur(6px)",opacity:0}),i.forEach(p=>qe.set(p.reel,{y:-p.n*m3}));let f={v:0},u=qe.timeline({onComplete:t,paused:!!e.paused});return u.addLabel("start").fromTo(r(".ix-grid"),{opacity:0,scale:1.15},{opacity:1,scale:1,duration:2.4,ease:"power2.out"},0).fromTo(r(".ix-glow"),{opacity:0},{opacity:1,duration:1.6,ease:"sine.out"},.2).fromTo(r(".ix-line"),{scaleX:0,opacity:1},{scaleX:1,duration:.9,ease:"expo.inOut"},.05).to(r(".ix-line"),{opacity:0,duration:.6},1).fromTo(kb(s,".ix-corners i"),{opacity:0,scale:1.4},{opacity:1,scale:1,duration:.9,ease:"expo.out",stagger:.06},.15).fromTo(r(".ix-hud"),{opacity:0},{opacity:1,duration:.5},.3).to(f,{v:100,duration:3.6,ease:"power1.inOut",onUpdate:()=>{r(".ix-pct").textContent=String(Math.round(f.v)).padStart(3,"0")}},.3),i.forEach((p,g)=>u.to(p.reel,{y:0,duration:1.7+g*.14,ease:"power3.out"},.3+g*.08)),u.fromTo(c,{attr:{stdDeviation:"0 9"}},{attr:{stdDeviation:"0 0"},duration:2,ease:"power3.out"},.3),u.to(l,{attr:{filter:"url(#ix-glow)"},duration:.01},2.2).fromTo(l,{opacity:.55},{opacity:1,duration:.25,ease:"power2.out"},2.2).fromTo(r(".ix-glow"),{"--ig":.35},{"--ig":1,duration:.5,yoyo:!0,repeat:1,ease:"sine.inOut"},2.2),u.to(a,{strokeDashoffset:0,duration:1.2,ease:"power2.inOut"},2.15).to(n.querySelectorAll(".lg-phone-top, .lg-phone-bot"),{fillOpacity:1,duration:.6,ease:"power1.out"},3.05).to(n.querySelectorAll(".lg-phone-top, .lg-phone-bot"),{attr:{"stroke-width":0},duration:.4},3.25),u.to(o,{opacity:1,duration:.2},2.9).to(o,{clipPath:"inset(0 0 0 0%)",filter:"blur(0px)",duration:.9,ease:"power3.out"},2.9),u.to(h,{attr:{x1:900,x2:1200},duration:1.1,ease:"power2.inOut"},3.5).fromTo(r(".ix-flare"),{xPercent:-60,opacity:0},{xPercent:60,opacity:1,duration:1.1,ease:"power2.inOut"},3.5).to(r(".ix-flare"),{opacity:0,duration:.3},4.35).to(r(".ix-hud"),{opacity:0,duration:.4},4.3).to(l,{attr:{filter:""},duration:.01},4.5),e.hold?u.to({},{duration:e.hold},4.6):u.to(r(".ix-logo"),{scale:.94,duration:1,ease:"power2.in"},4.6).to(s,{opacity:0,duration:.7,ease:"power2.in"},4.95),u}function kb(s,t){return[...s.querySelectorAll(t)]}var jl,p3,m3,Jp,_3=On(()=>{Tc();f3();jl="http://www.w3.org/2000/svg",p3="0123456789ABCDEF<>/#$%&{}[]=+*",m3=175,Jp=[248,424]});function Gb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Hb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(v3),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wb(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case br.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=xe.DOLLY;break;case br.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=xe.ROTATE}break;case br.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Kp)}function Xb(s){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function qb(s){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(s.preventDefault(),this.dispatchEvent(Kp),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(v3))}function Yb(s){this.enabled!==!1&&this._handleKeyDown(s)}function Zb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Tr.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(s),this.state=xe.TOUCH_ROTATE;break;case Tr.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(s),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Tr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=xe.TOUCH_DOLLY_PAN;break;case Tr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Kp)}function Jb(s){switch(this._trackPointer(s),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=xe.NONE}}function $b(s){this.enabled!==!1&&s.preventDefault()}function Kb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var x3,Kp,v3,Zu,y3,zb,_n,di,xe,$p,Ju,L3=On(()=>{Lo();x3={type:"change"},Kp={type:"start"},v3={type:"end"},Zu=new ks,y3=new wi,zb=Math.cos(70*Tp.DEG2RAD),_n=new z,di=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$p=1e-6,Ju=class extends Ul{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:br.ROTATE,MIDDLE:br.DOLLY,RIGHT:br.PAN},this.touches={ONE:Tr.ROTATE,TWO:Tr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ai,this._lastTargetPosition=new z,this._quat=new Ai().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uo,this._sphericalDelta=new uo,this._scale=1,this._panOffset=new z,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new z,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vb.bind(this),this._onPointerDown=Gb.bind(this),this._onPointerUp=Hb.bind(this),this._onContextMenu=$b.bind(this),this._onMouseWheel=qb.bind(this),this._onKeyDown=Yb.bind(this),this._onTouchStart=Zb.bind(this),this._onTouchMove=Jb.bind(this),this._onMouseDown=Wb.bind(this),this._onMouseMove=Xb.bind(this),this._interceptControlDown=Kb.bind(this),this._interceptControlUp=jb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(x3),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;_n.copy(e).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=di:n>Math.PI&&(n-=di),i<-Math.PI?i+=di:i>Math.PI&&(i-=di),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),e.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=_n.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zu.origin.copy(this.object.position),Zu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zu.direction))<zb?this.object.lookAt(this.target):(y3.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zu.intersectPlane(y3,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$p||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$p||this._lastTargetPosition.distanceToSquared(this.target)>$p?(this.dispatchEvent(x3),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?di/60*this.autoRotateSpeed*t:di/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_n.setFromMatrixColumn(e,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,e){this.screenSpacePanning===!0?_n.setFromMatrixColumn(e,1):(_n.setFromMatrixColumn(e,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;_n.copy(i).sub(this.target);let r=_n.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Qb(){if(Ql)return Ql;let s=document.createElement("canvas");s.width=s.height=512;let t=s.getContext("2d");t.fillStyle="#0f1a14",t.fillRect(0,0,512,512),t.strokeStyle="rgba(242,196,107,.55)",t.lineWidth=2;for(let e=0;e<70;e++){t.beginPath();let n=Math.random()*512,i=Math.random()*512;t.moveTo(n,i);for(let r=0;r<3;r++)Math.random()<.5?n+=(Math.random()-.5)*200:i+=(Math.random()-.5)*200,t.lineTo(n,i);t.stroke()}t.fillStyle="#1b1c22";for(let e=0;e<26;e++)t.fillRect(Math.random()*480,Math.random()*480,14+Math.random()*40,10+Math.random()*30);t.fillStyle="rgba(242,196,107,.8)";for(let e=0;e<300;e++)t.fillRect(Math.random()*512,Math.random()*512,3,3);return Ql=new yr(s),Ql.colorSpace=fn,Ql}function M3(){let s=document.createElement("canvas");s.width=360,s.height=760;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,760);e.addColorStop(0,"#1a0306"),e.addColorStop(1,"#050507"),t.fillStyle=e,t.fillRect(0,0,360,760),t.strokeStyle="#ff1f2d",t.lineWidth=16,t.lineCap="round",t.shadowColor="#ff1f2d",t.shadowBlur=30,t.beginPath(),t.arc(180,360,70,-Math.PI*.32,Math.PI*1.32),t.stroke(),t.beginPath(),t.moveTo(180,270),t.lineTo(180,350),t.stroke(),t.shadowBlur=0,t.fillStyle="#fff",t.font="700 40px Heebo, sans-serif",t.textAlign="center",t.fillText("UPDOS",180,520);let n=new yr(s);return n.colorSpace=fn,n}function $u(s,t=Yt.black(),e=9){let n=new _e,i=new Kt(new Gs(s,s*.07,10,48),Yt.dark());n.add(i);let r=Ku(s*.28,s*.25,Yt.dark());r.rotation.x=Math.PI/2,n.add(r);let a=new _e;for(let o=0;o<e;o++){let l=Je(s*.75,s*.05,s*.3,t);l.position.x=s*.48;let c=new _e;l.rotation.x=.5,c.add(l),c.rotation.z=o/e*Math.PI*2,a.add(c)}return n.add(a),n.userData.rotor=a,n}function b3(s){let t=s.querySelector("canvas"),e=s.querySelector(".lab-pins"),n=s.querySelector(".lab-info"),i=s.querySelector(".lab-parts"),r=s.querySelector(".lab-explode"),a=new yo({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(devicePixelRatio,1.75)),a.toneMapping=ca,a.toneMappingExposure=1.05,a.outputColorSpace=fn;let o=new Bs,l=new Ar(a);o.environment=l.fromScene(new So,.04).texture;let c=new Mn(35,1,.1,100),h=new aa(16777215,1.4);h.position.set(4,6,5),o.add(h);let d=new Qi(tc,30,12);d.position.set(-3,1,-3),o.add(d);let f=new Qi(ju,14,10);f.position.set(3,-2,3),o.add(f);let u=new Ol(14,28,3807773,1710624);u.position.y=-2.1,u.material.transparent=!0,u.material.opacity=.6,o.add(u);let p=new Ju(c,t);p.enableDamping=!0,p.dampingFactor=.08,p.enablePan=!1,p.minDistance=3,p.maxDistance=13,p.autoRotate=!0,p.autoRotateSpeed=.8,p.addEventListener("start",()=>{p.autoRotate=!1});let g=null,m=[],_=null,y=0,b=-1;function v(F){g&&(o.remove(g),g.traverse($=>{$.geometry?.dispose()})),g=new _e,m=[],b=-1;let O=S3[F];O.build(($,rt,Ct,Y,lt,yt,Tt)=>{g.add(rt),$&&(rt.userData.home=rt.position.clone(),rt.userData.ex=new z(...Ct),m.push({k:$,obj:rt,title:Y,what:lt,issues:yt,fix:Tt}),rt.traverse(at=>{at.isMesh&&(at.material=at.material.clone(),at.userData.part=m.length-1,at.userData.e0=at.material.emissive?at.material.emissive.clone():null,at.userData.ei0=at.material.emissiveIntensity??0)}))}),o.add(g),_=F;let K=new zi().setFromObject(g),k=K.getCenter(new z),R=K.getSize(new z);g.position.sub(k),c.position.set(...O.cam).normalize().multiplyScalar(R.length()*1.55+1.2),p.target.set(0,0,0),p.autoRotate=!0,e.innerHTML=m.map(($,rt)=>`<button type="button" class="pin" data-i="${rt}" aria-label="${$.title}"><span>${rt+1}</span></button>`).join(""),i.innerHTML=m.map(($,rt)=>`<li><button type="button" data-i="${rt}"><b>${rt+1}</b>${$.title}</button></li>`).join(""),n.innerHTML=`<p class="lab-hint">\u05E1\u05D5\u05D1\u05D1\u05D5 \u05D0\u05EA \u05D4${O.label} \u05E2\u05DD \u05D4\u05D0\u05E6\u05D1\u05E2 \u05D0\u05D5 \u05D4\u05E2\u05DB\u05D1\u05E8, \u05D2\u05E8\u05E8\u05D5 \u05D0\u05EA \u05D4\u05DE\u05D7\u05D5\u05D5\u05DF \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E8\u05E7 \u05D0\u05D5\u05EA\u05D5, \u05D5\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05DE\u05E1\u05E4\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D1\u05D9\u05DF \u05DE\u05D4 \u05DB\u05DC \u05D7\u05DC\u05E7 \u05E2\u05D5\u05E9\u05D4.</p>`,qe.fromTo(g.scale,{x:.6,y:.6,z:.6},{x:1,y:1,z:1,duration:.9,ease:"expo.out"}),T(+r.value/100,!0)}function T(F,O){qe.to({v:y},{v:F,duration:O?0:.6,ease:"power2.out",onUpdate(){y=this.targets()[0].v}})}function E(F){s.dispatchEvent(new CustomEvent("lab:select",{bubbles:!0})),b=F;let O=m[F];m.forEach((k,R)=>k.obj.traverse($=>{if(!$.isMesh||!$.material.emissive)return;let rt=R===F;$.material.emissive.set(rt?ju:$.userData.e0||new Vt(0)),$.material.emissiveIntensity=rt?.35:$.userData.ei0})),[...e.children].forEach((k,R)=>k.classList.toggle("on",R===F)),[...i.querySelectorAll("button")].forEach((k,R)=>k.classList.toggle("on",R===F)),n.innerHTML=`<h3><span>${F+1}</span>${O.title}</h3><p>${O.what}</p><dl><dt>\u05EA\u05E7\u05DC\u05D5\u05EA \u05E0\u05E4\u05D5\u05E6\u05D5\u05EA</dt><dd>${O.issues}</dd><dt>\u05DE\u05D4 \u05D0\u05E0\u05D7\u05E0\u05D5 \u05E2\u05D5\u05E9\u05D9\u05DD</dt><dd>${O.fix}</dd></dl>
      <a class="btn btn-wa sm" target="_blank" rel="noopener" href="https://wa.me/972504228878?text=${encodeURIComponent(`\u05D4\u05D9\u05D9 \u05D0\u05E4\u05D3\u05D5\u05E1, \u05D9\u05E9 \u05DC\u05D9 \u05D1\u05E2\u05D9\u05D4 \u05D1${S3[_].label}: ${O.title}`)}">\u05E9\u05D0\u05DC\u05D5 \u05D0\u05D5\u05EA\u05E0\u05D5 \u05E2\u05DC \u05D6\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</a>`,y<.5&&(r.value=70,T(.7)),p.autoRotate=!1;let K=new z;O.obj.getWorldPosition(K),qe.to(p.target,{x:K.x*.35,y:K.y*.35,z:K.z*.35,duration:.9,ease:"power3.inOut"})}e.addEventListener("click",F=>{let O=F.target.closest("[data-i]");O&&E(+O.dataset.i)}),i.addEventListener("click",F=>{let O=F.target.closest("[data-i]");O&&E(+O.dataset.i)}),r.addEventListener("input",()=>T(+r.value/100));let x=s.closest("section")||s;x.querySelectorAll("[data-device]").forEach(F=>F.addEventListener("click",()=>{x.querySelectorAll("[data-device]").forEach(O=>{O.classList.toggle("on",O===F),O.setAttribute("aria-pressed",O===F?"true":"false")}),v(F.dataset.device)}));let M=new Nl,C=new zt,w=null;t.addEventListener("pointerdown",F=>{w=[F.clientX,F.clientY]}),t.addEventListener("pointerup",F=>{if(!w||Math.hypot(F.clientX-w[0],F.clientY-w[1])>6)return;let O=t.getBoundingClientRect();C.set((F.clientX-O.left)/O.width*2-1,-((F.clientY-O.top)/O.height)*2+1),M.setFromCamera(C,c);let K=M.intersectObject(g,!0).find(k=>k.object.userData.part!==void 0);K&&E(K.object.userData.part)});function N(){let F=t.clientWidth,O=t.clientHeight;!F||!O||(a.setSize(F,O,!1),c.aspect=F/O,c.updateProjectionMatrix())}addEventListener("resize",N);let D=!1,V=0,P=new z;function G(F){if(!D)return;requestAnimationFrame(G);let O=Math.min(.05,(F-V)/1e3||.016);V=F,p.update(),m.forEach(k=>{k.obj.position.copy(k.obj.userData.home).addScaledVector(k.obj.userData.ex,y)}),g?.traverse(k=>{k.userData.rotor&&(k.userData.rotor.rotation.z+=O*6)}),a.render(o,c);let K=t.getBoundingClientRect();m.forEach((k,R)=>{let $=e.children[R];$&&(k.obj.getWorldPosition(P),P.project(c),$.style.transform=`translate(${(P.x*.5+.5)*K.width}px, ${(-P.y*.5+.5)*K.height}px)`,$.style.opacity=P.z<1?1:0)})}new IntersectionObserver(F=>F.forEach(O=>{D=O.isIntersecting,D&&(N(),V=performance.now(),requestAnimationFrame(G))}),{rootMargin:"100px"}).observe(t),N(),v("phone")}var tc,ju,Yt,Ql,Cn,Je,Ku,S3,T3=On(()=>{Lo();Tc();qp();Yp();L3();tc=16719661,ju=15909995,Yt={alu:()=>new pn({color:9080214,metalness:1,roughness:.28}),dark:()=>new pn({color:1513501,metalness:.6,roughness:.35,clearcoat:.6}),black:()=>new bn({color:723726,metalness:.3,roughness:.6}),white:()=>new pn({color:15527666,metalness:0,roughness:.35,clearcoat:.8}),glass:()=>new pn({color:789778,metalness:0,roughness:.05,clearcoat:1,transmission:0,reflectivity:.6}),tint:()=>new pn({color:10465480,metalness:0,roughness:.05,transmission:.9,thickness:.05,transparent:!0,opacity:.25}),copper:()=>new bn({color:13138501,metalness:1,roughness:.3}),gold:()=>new bn({color:ju,metalness:1,roughness:.25}),red:()=>new bn({color:tc,emissive:tc,emissiveIntensity:.8}),pcb:()=>new bn({map:Qb(),metalness:.3,roughness:.55}),emis:(s,t=1.4)=>new bn({color:s,emissive:s,emissiveIntensity:t})},Ql=null;Cn=(s,t,e,n=.04,i)=>new Kt(new Hi(s,t,e,4,Math.min(n,s/2,t/2,e/2)),i),Je=(s,t,e,n)=>new Kt(new si(s,t,e),n),Ku=(s,t,e,n=32)=>new Kt(new vr(s,s,t,n),e);S3={phone:{label:"\u05D8\u05DC\u05E4\u05D5\u05DF",cam:[2.2,1.2,4.6],build(s){let t=Cn(1.5,3.05,.2,.2,Yt.alu()),e=Cn(1.44,2.98,.04,.18,new pn({map:M3(),emissive:16777215,emissiveMap:M3(),emissiveIntensity:.9,roughness:.08,clearcoat:1}));e.position.z=.13;let n=new _e,i=Je(1.25,1.3,.03,Yt.pcb());n.add(i),n.position.set(0,.75,.02);let r=Je(.32,.32,.04,Yt.dark());r.position.set(-.2,.1,.03),n.add(r);let a=Cn(1.15,1.45,.06,.03,new pn({color:1776932,metalness:.5,roughness:.3,clearcoat:1}));a.position.set(0,-.6,.02);let o=Je(.6,.18,.005,Yt.red());o.position.z=.033,a.add(o);let l=new _e,c=Cn(.55,.55,.08,.1,Yt.glass());l.add(c),[[-.12,.12],[.12,.12],[-.12,-.12]].forEach(([f,u])=>{let p=Ku(.1,.05,Yt.black());p.rotation.x=Math.PI/2,p.position.set(f,u,.05),l.add(p);let g=new Kt(new Gs(.1,.012,8,32),Yt.alu());g.position.set(f,u,.075),l.add(g)}),l.position.set(-.38,1.12,-.16);let h=Cn(.28,.1,.08,.04,Yt.gold());h.position.set(0,-1.52,0);let d=Cn(1.5,3.05,.03,.2,new pn({color:2755856,metalness:.4,roughness:.25,clearcoat:1}));d.position.z=-.115,s("screen",e,[0,0,1.4],"\u05DE\u05E1\u05DA \u05D5\u05EA\u05E6\u05D5\u05D2\u05D4","\u05E9\u05DB\u05D1\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA, \u05DE\u05D2\u05E2 \u05D5\u05EA\u05E6\u05D5\u05D2\u05D4 (OLED \u05D0\u05D5 LCD) \u05E9\u05DE\u05D7\u05D5\u05D1\u05E8\u05D5\u05EA \u05D9\u05D7\u05D3.","\u05E1\u05D3\u05E7\u05D9\u05DD, \u05DB\u05EA\u05DE\u05D9\u05DD \u05E9\u05D7\u05D5\u05E8\u05D9\u05DD, \u05E7\u05D5\u05D5\u05D9\u05DD, \u05DE\u05D2\u05E2 \u05E9\u05DC\u05D0 \u05DE\u05D2\u05D9\u05D1.","\u05DE\u05D7\u05DC\u05D9\u05E4\u05D9\u05DD \u05DE\u05E1\u05DA \u05D5\u05DE\u05D5\u05D5\u05D3\u05D0\u05D9\u05DD \u05E9\u05D4\u05DE\u05D2\u05E2, \u05D4\u05D1\u05D4\u05D9\u05E8\u05D5\u05EA \u05D5\u05D4\u05D7\u05D9\u05D9\u05E9\u05E0\u05D9\u05DD \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD."),s("board",n,[0,.2,.75],"\u05DC\u05D5\u05D7 \u05D0\u05DD","\u05D4\u05DE\u05D5\u05D7 \u05E9\u05DC \u05D4\u05D8\u05DC\u05E4\u05D5\u05DF: \u05DE\u05E2\u05D1\u05D3, \u05D6\u05D9\u05DB\u05E8\u05D5\u05DF, \u05D0\u05D7\u05E1\u05D5\u05DF \u05D5\u05E9\u05D1\u05D1\u05D9 \u05EA\u05E7\u05E9\u05D5\u05E8\u05EA.","\u05E0\u05D6\u05E7\u05D9 \u05DE\u05D9\u05DD, \u05E7\u05E6\u05E8 \u05D0\u05D7\u05E8\u05D9 \u05E0\u05E4\u05D9\u05DC\u05D4, \u05DE\u05DB\u05E9\u05D9\u05E8 \u05E9\u05DC\u05D0 \u05E0\u05D3\u05DC\u05E7.","\u05D0\u05D1\u05D7\u05D5\u05DF \u05D1\u05DE\u05D9\u05E7\u05E8\u05D5\u05E1\u05E7\u05D5\u05E4, \u05E0\u05D9\u05E7\u05D5\u05D9 \u05E0\u05D6\u05E7\u05D9 \u05DE\u05D9\u05DD \u05D5\u05E9\u05D7\u05D6\u05D5\u05E8 \u05DE\u05D9\u05D3\u05E2 \u05DB\u05E9\u05D0\u05E4\u05E9\u05E8."),s("battery",a,[0,0,.35],"\u05E1\u05D5\u05DC\u05DC\u05D4","\u05E1\u05D5\u05DC\u05DC\u05EA \u05DC\u05D9\u05EA\u05D9\u05D5\u05DD \u05E9\u05DE\u05D0\u05D1\u05D3\u05EA \u05E7\u05D9\u05D1\u05D5\u05DC\u05EA \u05E2\u05DD \u05D4\u05D6\u05DE\u05DF \u05D5\u05D4\u05D8\u05E2\u05D9\u05E0\u05D5\u05EA.","\u05DE\u05EA\u05E8\u05D5\u05E7\u05E0\u05EA \u05DE\u05D4\u05E8, \u05E0\u05DB\u05D1\u05D4 \u05D1\u05D0\u05D7\u05D5\u05D6\u05D9\u05DD \u05D2\u05D1\u05D5\u05D4\u05D9\u05DD, \u05E1\u05D5\u05DC\u05DC\u05D4 \u05E0\u05E4\u05D5\u05D7\u05D4.","\u05DE\u05D7\u05DC\u05D9\u05E4\u05D9\u05DD \u05E1\u05D5\u05DC\u05DC\u05D4 \u05D5\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05D8\u05E2\u05D9\u05E0\u05D4 \u05E9\u05DC \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8."),s("camera",l,[0,.2,-.8],"\u05DE\u05E6\u05DC\u05DE\u05D5\u05EA","\u05DE\u05D5\u05D3\u05D5\u05DC\u05D9 \u05DE\u05E6\u05DC\u05DE\u05D4 \u05E2\u05DD \u05E2\u05D3\u05E9\u05D5\u05EA, \u05DE\u05D9\u05D9\u05E6\u05D1 \u05D5\u05D7\u05D9\u05D9\u05E9\u05DF.","\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DE\u05D8\u05D5\u05E9\u05D8\u05E9\u05EA, \u05E2\u05D3\u05E9\u05D4 \u05E9\u05D1\u05D5\u05E8\u05D4, \u05DE\u05E6\u05DC\u05DE\u05D4 \u05E9\u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7\u05EA.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05E2\u05D3\u05E9\u05D4 \u05D0\u05D5 \u05DE\u05D5\u05D3\u05D5\u05DC \u05DE\u05E6\u05DC\u05DE\u05D4."),s("port",h,[0,-.7,0],"\u05E9\u05E7\u05E2 \u05D8\u05E2\u05D9\u05E0\u05D4","\u05D4\u05E9\u05E7\u05E2 \u05E9\u05D3\u05E8\u05DB\u05D5 \u05E0\u05D8\u05E2\u05DF \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D5\u05E2\u05D5\u05D1\u05E8 \u05DE\u05D9\u05D3\u05E2.","\u05D8\u05D5\u05E2\u05DF \u05E8\u05E7 \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA, \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF, \u05D0\u05D1\u05E7 \u05D5\u05DC\u05DB\u05DC\u05D5\u05DA \u05D1\u05E9\u05E7\u05E2.","\u05E0\u05D9\u05E7\u05D5\u05D9 \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9 \u05D0\u05D5 \u05D4\u05D7\u05DC\u05E4\u05EA \u05E9\u05E7\u05E2 \u05D8\u05E2\u05D9\u05E0\u05D4."),s("back",d,[0,0,-1.45],"\u05D2\u05D1 \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8","\u05D2\u05D1 \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA \u05D0\u05D5 \u05DE\u05EA\u05DB\u05EA \u05E9\u05DE\u05D2\u05DF \u05E2\u05DC \u05D4\u05D7\u05DC\u05E7\u05D9\u05DD \u05D4\u05E4\u05E0\u05D9\u05DE\u05D9\u05D9\u05DD.","\u05D2\u05D1 \u05E1\u05D3\u05D5\u05E7 \u05D0\u05D7\u05E8\u05D9 \u05E0\u05E4\u05D9\u05DC\u05D4.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D2\u05D1, \u05D5\u05DE\u05D3\u05D1\u05E7\u05D5\u05EA \u05D0\u05D5 \u05DB\u05D9\u05E1\u05D5\u05D9\u05D9\u05DD \u05DC\u05D4\u05D2\u05E0\u05D4."),s(null,t)}},laptop:{label:"\u05DE\u05D7\u05E9\u05D1 \u05E0\u05D9\u05D9\u05D3",cam:[3.2,2.4,4.4],build(s){let t=Cn(3.2,.16,2.2,.05,Yt.alu());t.position.y=-.08;let e=new _e,n=Cn(3.2,.08,2.1,.05,Yt.alu());n.position.z=-1.05,e.add(n);let i=Je(2.95,.01,1.85,new bn({color:658192,emissive:2753800,emissiveIntensity:1}));i.position.set(0,.045,-1.05),e.add(i),e.position.set(0,.02,-1.08),e.rotation.x=1.3;let r=new _e,a=Je(2.9,.03,1,Yt.dark());r.add(a);for(let g=0;g<5;g++)for(let m=0;m<13;m++){let _=Cn(.19,.03,.15,.02,Yt.black());_.position.set(-1.32+m*.22,.03,-.38+g*.19),r.add(_)}r.position.set(0,.03,-.45);let o=Je(2.6,.03,1.2,Yt.pcb());o.position.set(0,-.03,-.3);let l=Je(.8,.03,.22,Yt.pcb()),c=Je(.5,.005,.18,Yt.dark());c.position.y=.018,l.add(c),l.position.set(.7,0,0);let h=new _e;[0,.2].forEach(g=>{let m=Je(.9,.03,.17,Yt.pcb());m.position.z=g;let _=Je(.7,.01,.12,Yt.gold());_.position.y=.02,m.add(_),h.add(m)}),h.position.set(-.6,0,-.05);let d=new _e,f=$u(.32);f.rotation.x=-Math.PI/2,d.add(f);let u=Je(1.1,.04,.08,Yt.copper());u.position.set(.55,0,0),d.add(u),d.position.set(-.95,.02,-.6);let p=Cn(2.4,.06,.55,.03,Yt.dark());p.position.set(0,-.06,.62),s("keyboard",r,[0,1.6,0],"\u05DE\u05E7\u05DC\u05D3\u05EA \u05D5\u05DE\u05E9\u05D8\u05D7","\u05DE\u05E7\u05DC\u05D3\u05EA \u05D5\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D2\u05E2 \u05E9\u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DC\u05D5\u05D7.","\u05DE\u05E7\u05E9\u05D9\u05DD \u05E9\u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD, \u05E0\u05D5\u05D6\u05DC \u05E9\u05E0\u05E9\u05E4\u05DA \u05E2\u05DC \u05D4\u05DE\u05E7\u05DC\u05D3\u05EA.","\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D5\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E7\u05DC\u05D3\u05EA."),s("ssd",l,[1,.9,.4],"\u05DB\u05D5\u05E0\u05DF SSD","\u05D4\u05D0\u05D7\u05E1\u05D5\u05DF \u05E9\u05E2\u05DC\u05D9\u05D5 \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05DE\u05E2\u05E8\u05DB\u05EA \u05D4\u05D4\u05E4\u05E2\u05DC\u05D4 \u05D5\u05D4\u05E7\u05D1\u05E6\u05D9\u05DD.","\u05DE\u05D7\u05E9\u05D1 \u05D0\u05D9\u05D8\u05D9 (\u05D1\u05DE\u05D9\u05D5\u05D7\u05D3 \u05E2\u05DD \u05D3\u05D9\u05E1\u05E7 \u05D9\u05E9\u05DF), \u05E9\u05D2\u05D9\u05D0\u05D5\u05EA \u05D0\u05EA\u05D7\u05D5\u05DC.","\u05E9\u05D3\u05E8\u05D5\u05D2 \u05DC\u05BESSD \u05DE\u05D4\u05D9\u05E8 \u05D5\u05D4\u05E2\u05D1\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D9\u05D3\u05E2."),s("ram",h,[-.6,.9,.5],"\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF RAM","\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05E2\u05D1\u05D5\u05D3\u05D4 \u05E9\u05DE\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E8\u05D9\u05E5 \u05DB\u05DE\u05D4 \u05EA\u05D5\u05DB\u05E0\u05D5\u05EA \u05D9\u05D7\u05D3.","\u05EA\u05E7\u05D9\u05E2\u05D5\u05EA \u05DB\u05E9\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05D4\u05E8\u05D1\u05D4 \u05DC\u05E9\u05D5\u05E0\u05D9\u05D5\u05EA \u05D0\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D5\u05EA.","\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D4\u05EA\u05D0\u05DE\u05D4 \u05D5\u05DE\u05E9\u05D3\u05E8\u05D2\u05D9\u05DD \u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05DB\u05E9\u05D0\u05E4\u05E9\u05E8."),s("cooling",d,[-.8,1,-.5],"\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D5\u05E7\u05D9\u05E8\u05D5\u05E8","\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D5\u05E6\u05D9\u05E0\u05D5\u05E8\u05D5\u05EA \u05E0\u05D7\u05D5\u05E9\u05EA \u05E9\u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D5\u05DD \u05DE\u05D4\u05DE\u05E2\u05D1\u05D3.","\u05E8\u05E2\u05E9, \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5\u05EA, \u05DB\u05D9\u05D1\u05D5\u05D9 \u05E4\u05EA\u05D0\u05D5\u05DE\u05D9.","\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D0\u05D1\u05E7 \u05D5\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E9\u05D7\u05D4 \u05EA\u05E8\u05DE\u05D9\u05EA."),s("battery",p,[0,.5,1.1],"\u05E1\u05D5\u05DC\u05DC\u05D4","\u05E1\u05D5\u05DC\u05DC\u05EA \u05DC\u05D9\u05EA\u05D9\u05D5\u05DD \u05DE\u05D5\u05D1\u05E0\u05D9\u05EA.","\u05D4\u05DE\u05D7\u05E9\u05D1 \u05DC\u05D0 \u05DE\u05D7\u05D6\u05D9\u05E7 \u05D1\u05DC\u05D9 \u05DE\u05D8\u05E2\u05DF, \u05E1\u05D5\u05DC\u05DC\u05D4 \u05E0\u05E4\u05D5\u05D7\u05D4.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05E1\u05D5\u05DC\u05DC\u05D4 \u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05D3\u05D2\u05DD."),s("screen",e,[0,.3,-.9],"\u05DE\u05E1\u05DA \u05D5\u05E6\u05D9\u05E8","\u05D4\u05DE\u05E1\u05DA, \u05D4\u05DB\u05D1\u05DC \u05D5\u05D4\u05E6\u05D9\u05E8\u05D9\u05DD \u05E9\u05DE\u05D7\u05D6\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5.","\u05DE\u05E1\u05DA \u05E9\u05D1\u05D5\u05E8, \u05D4\u05D1\u05D4\u05D5\u05D1\u05D9\u05DD, \u05E6\u05D9\u05E8 \u05E9\u05D1\u05D5\u05E8.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E1\u05DA \u05D0\u05D5 \u05E6\u05D9\u05E8\u05D9\u05DD."),s("board",o,[0,.25,0],"\u05DC\u05D5\u05D7 \u05D0\u05DD","\u05DE\u05E2\u05D1\u05D3, \u05D1\u05E7\u05E8\u05D9\u05DD \u05D5\u05DE\u05E2\u05D2\u05DC\u05D9 \u05D8\u05E2\u05D9\u05E0\u05D4.","\u05DC\u05D0 \u05E0\u05D3\u05DC\u05E7, \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF, \u05EA\u05E7\u05DC\u05D5\u05EA \u05D0\u05D7\u05E8\u05D9 \u05E0\u05D5\u05D6\u05DC\u05D9\u05DD.","\u05D0\u05D1\u05D7\u05D5\u05DF \u05D5\u05EA\u05D9\u05E7\u05D5\u05DF \u05D1\u05E8\u05DE\u05EA \u05D4\u05DC\u05D5\u05D7."),s(null,t)}},pc:{label:"\u05DE\u05D7\u05E9\u05D1 \u05D2\u05D9\u05D9\u05DE\u05D9\u05E0\u05D2",cam:[4.2,2.2,4.6],build(s){let t=new _e,e=Cn(2,3.6,3.6,.06,Yt.dark());e.position.x=-.1,e.scale.x=.04,e.position.x=-1,t.add(e),[[0,1.8,0,2,.05,3.6],[0,-1.8,0,2,.05,3.6],[0,0,-1.8,2,3.6,.05]].forEach(([g,m,_,y,b,v])=>{let T=Je(y,b,v,Yt.dark());T.position.set(g,m,_),t.add(T)});let n=Je(.02,3.55,3.55,Yt.tint());n.position.x=1;let i=Je(.04,2.8,2.4,Yt.pcb());i.position.set(-.92,.25,-.35);let r=new _e,a=Cn(.5,.42,2.3,.04,Yt.dark());r.add(a),[-.65,.05,.75].forEach(g=>{let m=$u(.2,Yt.black(),7);m.rotation.x=Math.PI/2,m.position.set(0,-.22,g),r.add(m)});let o=Je(.51,.03,1.8,Yt.emis(8019199,2));o.position.y=.2,r.add(o),r.position.set(-.55,-.35,-.2);let l=new _e,c=Ku(.36,.18,Yt.alu());c.rotation.z=Math.PI/2,l.add(c);let h=new Kt(new Gs(.3,.025,8,40),Yt.emis(tc,2.4));h.rotation.y=Math.PI/2,h.position.x=.1,l.add(h),l.position.set(-.78,.85,-.3);let d=new _e;[0,.14,.28,.42].forEach(g=>{let m=Je(.3,1,.04,Yt.dark());m.position.z=g;let _=Je(.31,.06,.045,Yt.emis(g%.28===0?ju:tc,2.2));_.position.y=.5,m.add(_),d.add(m)}),d.position.set(-.75,.85,.35);let f=Cn(1.6,.7,1.4,.05,Yt.black());f.position.set(-.1,-1.4,-.95);let u=Je(.03,.18,.7,Yt.gold());u.position.set(-.88,0,.5);let p=new _e;[.9,-.1].forEach(g=>{let m=$u(.42,Yt.emis(3811942,.8),9);m.rotation.y=Math.PI/2,m.position.set(0,g,0),p.add(m)}),p.position.set(-.1,.2,1.74),p.rotation.y=Math.PI/2,s("gpu",r,[1.6,-.3,.2],"\u05DB\u05E8\u05D8\u05D9\u05E1 \u05DE\u05E1\u05DA","\u05DE\u05E2\u05D1\u05D3 \u05D2\u05E8\u05E4\u05D9 \u05E9\u05DE\u05E8\u05D9\u05E5 \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD, \u05E2\u05E8\u05D9\u05DB\u05EA \u05D5\u05D9\u05D3\u05D0\u05D5 \u05D5\u05D1\u05D9\u05E0\u05D4 \u05DE\u05DC\u05D0\u05DB\u05D5\u05EA\u05D9\u05EA.","\u05E7\u05E8\u05D9\u05E1\u05D5\u05EA \u05D1\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD, \u05D0\u05E8\u05D8\u05D9\u05E4\u05E7\u05D8\u05D9\u05DD, \u05DE\u05D0\u05D5\u05D5\u05E8\u05E8\u05D9\u05DD \u05E8\u05D5\u05E2\u05E9\u05D9\u05DD.","\u05D4\u05EA\u05E7\u05E0\u05D4, \u05D4\u05D7\u05DC\u05E4\u05EA \u05DE\u05E9\u05D7\u05D4 \u05EA\u05E8\u05DE\u05D9\u05EA \u05D5\u05E9\u05D3\u05E8\u05D5\u05D2 \u05DC\u05DB\u05E8\u05D8\u05D9\u05E1 \u05DE\u05EA\u05D0\u05D9\u05DD."),s("cpu",l,[1.4,.7,0],"\u05DE\u05E2\u05D1\u05D3 \u05D5\u05E7\u05D9\u05E8\u05D5\u05E8","\u05D4\u05DE\u05E2\u05D1\u05D3 \u05D5\u05D4\u05E7\u05D9\u05E8\u05D5\u05E8 \u05E9\u05DC\u05D5 (\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D0\u05D5 \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E0\u05D5\u05D6\u05DC\u05D9).","\u05D4\u05EA\u05D7\u05DE\u05DE\u05D5\u05EA, \u05E0\u05E4\u05D9\u05DC\u05D5\u05EA \u05D1\u05D9\u05E6\u05D5\u05E2\u05D9\u05DD, \u05DB\u05D9\u05D1\u05D5\u05D9\u05D9\u05DD.","\u05D1\u05D7\u05D9\u05E8\u05EA \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E0\u05DB\u05D5\u05DF, \u05DE\u05E9\u05D7\u05D4 \u05EA\u05E8\u05DE\u05D9\u05EA \u05D5\u05D4\u05D2\u05D3\u05E8\u05D5\u05EA BIOS."),s("ram",d,[1.3,.5,.6],"\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF RAM","\u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05DE\u05D4\u05D9\u05E8 \u05E2\u05DD \u05EA\u05D0\u05D5\u05E8\u05D4, \u05D1\u05E2\u05E8\u05D5\u05E5 \u05DB\u05E4\u05D5\u05DC.","\u05DE\u05E1\u05DA \u05DB\u05D7\u05D5\u05DC, \u05DE\u05D7\u05E9\u05D1 \u05E9\u05DC\u05D0 \u05E2\u05D5\u05DC\u05D4 \u05D0\u05D7\u05E8\u05D9 \u05E9\u05D3\u05E8\u05D5\u05D2.","\u05D4\u05EA\u05D0\u05DE\u05D4 \u05DC\u05DC\u05D5\u05D7, \u05D4\u05E4\u05E2\u05DC\u05EA \u05E4\u05E8\u05D5\u05E4\u05D9\u05DC \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05D5\u05D1\u05D3\u05D9\u05E7\u05D5\u05EA \u05D9\u05E6\u05D9\u05D1\u05D5\u05EA."),s("nvme",u,[1.6,0,.6],"\u05DB\u05D5\u05E0\u05DF NVMe","\u05DB\u05D5\u05E0\u05DF SSD \u05DE\u05D4\u05D9\u05E8 \u05E9\u05DE\u05D5\u05EA\u05E7\u05DF \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7.","\u05D6\u05DE\u05E0\u05D9 \u05D8\u05E2\u05D9\u05E0\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD, \u05DE\u05E7\u05D5\u05DD \u05E9\u05E0\u05D2\u05DE\u05E8.","\u05E9\u05D3\u05E8\u05D5\u05D2 \u05D0\u05D7\u05E1\u05D5\u05DF, \u05D4\u05EA\u05E7\u05E0\u05EA Windows \u05D5\u05D4\u05E2\u05D1\u05E8\u05EA \u05DE\u05D9\u05D3\u05E2."),s("psu",f,[.9,-.8,0],"\u05E1\u05E4\u05E7 \u05DB\u05D5\u05D7","\u05DE\u05E1\u05E4\u05E7 \u05D7\u05E9\u05DE\u05DC \u05D9\u05E6\u05D9\u05D1 \u05DC\u05DB\u05DC \u05D4\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD.","\u05DB\u05D9\u05D1\u05D5\u05D9\u05D9\u05DD \u05D1\u05E2\u05D5\u05DE\u05E1, \u05E8\u05D9\u05D7 \u05E9\u05E8\u05D5\u05E3, \u05DE\u05D7\u05E9\u05D1 \u05E9\u05DC\u05D0 \u05E0\u05D3\u05DC\u05E7.","\u05D7\u05D9\u05E9\u05D5\u05D1 \u05D4\u05E1\u05E4\u05E7 \u05E0\u05DB\u05D5\u05DF \u05D5\u05D4\u05D7\u05DC\u05E4\u05D4 \u05DC\u05E1\u05E4\u05E7 \u05D0\u05D9\u05DB\u05D5\u05EA\u05D9."),s("fans",p,[0,0,1.2],"\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8\u05D9\u05DD \u05D5\u05D6\u05E8\u05D9\u05DE\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8","\u05DE\u05DB\u05E0\u05D9\u05E1\u05D9\u05DD \u05D0\u05D5\u05D5\u05D9\u05E8 \u05E7\u05E8 \u05D5\u05DE\u05D5\u05E6\u05D9\u05D0\u05D9\u05DD \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D7\u05DD.","\u05E8\u05E2\u05E9, \u05D0\u05D1\u05E7, \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D5\u05EA \u05D2\u05D1\u05D5\u05D4\u05D5\u05EA.","\u05EA\u05DB\u05E0\u05D5\u05DF \u05D6\u05E8\u05D9\u05DE\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8, \u05E0\u05D9\u05E7\u05D5\u05D9 \u05D5\u05D4\u05D2\u05D3\u05E8\u05EA \u05E2\u05E7\u05D5\u05DE\u05D5\u05EA \u05DE\u05D0\u05D5\u05D5\u05E8\u05E8\u05D9\u05DD."),s("board",i,[-.6,0,0],"\u05DC\u05D5\u05D7 \u05D0\u05DD","\u05DE\u05D7\u05D1\u05E8 \u05D0\u05EA \u05DB\u05DC \u05D4\u05E8\u05DB\u05D9\u05D1\u05D9\u05DD \u05D9\u05D7\u05D3.","\u05D9\u05E6\u05D9\u05D0\u05D5\u05EA \u05E9\u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3\u05D5\u05EA, \u05D1\u05E2\u05D9\u05D5\u05EA \u05D0\u05EA\u05D7\u05D5\u05DC.","\u05D4\u05E8\u05DB\u05D1\u05D4 \u05DE\u05E1\u05D5\u05D3\u05E8\u05EA, \u05E2\u05D3\u05DB\u05D5\u05E0\u05D9 BIOS \u05D5\u05E1\u05D9\u05D3\u05D5\u05E8 \u05DB\u05D1\u05DC\u05D9\u05DD."),s(null,t),s(null,n)}},console:{label:"\u05E7\u05D5\u05E0\u05E1\u05D5\u05DC\u05D4",cam:[3.4,1.8,4],build(s){let t=new _e,e=Cn(.5,3,2.2,.08,Yt.black());e.position.x=-.2,t.add(e);let n=u=>{let p=Cn(.12,3.3,2.4,.1,Yt.white());return p.position.x=u*.52,p},i=n(-1),r=n(1),a=$u(.6,Yt.dark(),11);a.rotation.y=Math.PI/2,a.position.set(.12,.6,0);let o=new _e,l=Je(.5,.9,1.3,Yt.copper());o.add(l);for(let u=0;u<10;u++){let p=Je(.52,.02,1.3,Yt.alu());p.position.y=-.4+u*.09,o.add(p)}o.position.set(.15,-.5,.1);let c=Je(.04,.2,.8,Yt.gold());c.position.set(.3,-1.2,-.5);let h=Cn(.12,.08,.3,.02,Yt.alu());h.position.set(0,-1.1,-1.12);let d=new _e,f=Cn(1.1,.25,.6,.12,Yt.white());d.add(f),[-.3,.3].forEach(u=>{let p=Ku(.09,.12,Yt.black());p.position.set(u,.17,.08),d.add(p)}),d.position.set(1.8,-1.5,.8),d.rotation.y=-.4,s("fan",a,[1.4,.5,0],"\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8","\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8 \u05D2\u05D3\u05D5\u05DC \u05E9\u05DE\u05E7\u05E8\u05E8 \u05D0\u05EA \u05DB\u05DC \u05D4\u05E7\u05D5\u05E0\u05E1\u05D5\u05DC\u05D4.","\u05E8\u05E2\u05E9 \u05E9\u05DC \u05DE\u05D8\u05D5\u05E1, \u05D4\u05E7\u05D5\u05E0\u05E1\u05D5\u05DC\u05D4 \u05E0\u05DB\u05D1\u05D9\u05EA \u05D1\u05D0\u05DE\u05E6\u05E2 \u05DE\u05E9\u05D7\u05E7.","\u05E4\u05D9\u05E8\u05D5\u05E7, \u05E0\u05D9\u05E7\u05D5\u05D9 \u05D0\u05D1\u05E7 \u05D5\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05DE\u05D0\u05D5\u05D5\u05E8\u05E8."),s("apu",o,[1.3,-.3,.6],"\u05DE\u05E2\u05D1\u05D3 \u05D5\u05D2\u05D5\u05E3 \u05E7\u05D9\u05E8\u05D5\u05E8","\u05E9\u05D1\u05D1 \u05E9\u05DE\u05E9\u05DC\u05D1 \u05DE\u05E2\u05D1\u05D3 \u05D5\u05DB\u05E8\u05D8\u05D9\u05E1 \u05DE\u05E1\u05DA, \u05E2\u05DD \u05D2\u05D5\u05E3 \u05E7\u05D9\u05E8\u05D5\u05E8 \u05DE\u05E0\u05D7\u05D5\u05E9\u05EA.","\u05D4\u05EA\u05D7\u05DE\u05DE\u05D5\u05EA \u05D9\u05EA\u05E8, \u05EA\u05E7\u05D9\u05E2\u05D5\u05EA.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D7\u05D5\u05DE\u05E8 \u05EA\u05E8\u05DE\u05D9 \u05D5\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D9\u05E1\u05D5\u05D3\u05D9."),s("ssd",c,[1.2,-.4,-.6],"\u05D0\u05D7\u05E1\u05D5\u05DF","\u05DB\u05D5\u05E0\u05DF \u05E4\u05E0\u05D9\u05DE\u05D9 \u05E9\u05E2\u05DC\u05D9\u05D5 \u05D9\u05D5\u05E9\u05D1\u05D9\u05DD \u05D4\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD.","\u05DE\u05E7\u05D5\u05DD \u05E9\u05E0\u05D2\u05DE\u05E8, \u05E9\u05D2\u05D9\u05D0\u05D5\u05EA \u05D4\u05EA\u05E7\u05E0\u05D4.","\u05D4\u05E8\u05D7\u05D1\u05EA \u05D0\u05D7\u05E1\u05D5\u05DF \u05D1\u05DB\u05D5\u05E0\u05DF \u05DE\u05EA\u05D0\u05D9\u05DD."),s("hdmi",h,[.2,-.2,-1],"\u05D9\u05E6\u05D9\u05D0\u05EA HDMI","\u05D4\u05D9\u05E6\u05D9\u05D0\u05D4 \u05E9\u05DE\u05E2\u05D1\u05D9\u05E8\u05D4 \u05EA\u05DE\u05D5\u05E0\u05D4 \u05D5\u05E7\u05D5\u05DC \u05DC\u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4.","\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4, \u05D9\u05E6\u05D9\u05D0\u05D4 \u05E2\u05E7\u05D5\u05DE\u05D4 \u05D0\u05D5 \u05E9\u05D1\u05D5\u05E8\u05D4.","\u05D4\u05D7\u05DC\u05E4\u05EA \u05D9\u05E6\u05D9\u05D0\u05EA HDMI."),s("pad",d,[.6,.3,.4],"\u05D1\u05E7\u05E8","\u05D4\u05D1\u05E7\u05E8 \u05D4\u05D0\u05DC\u05D7\u05D5\u05D8\u05D9 \u05E2\u05DD \u05E1\u05D8\u05D9\u05E7\u05D9\u05DD \u05D5\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD.","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05D6\u05D6 \u05DC\u05D1\u05D3 (\u05D3\u05E8\u05D9\u05E4\u05D8), \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05EA\u05E7\u05D5\u05E2\u05D9\u05DD, \u05E1\u05D5\u05DC\u05DC\u05D4.","\u05E0\u05D9\u05E7\u05D5\u05D9, \u05D4\u05D7\u05DC\u05E4\u05EA \u05E1\u05D8\u05D9\u05E7 \u05D0\u05D5 \u05E1\u05D5\u05DC\u05DC\u05D4."),s("shell",r,[2.6,.7,-.6],"\u05DE\u05E2\u05D8\u05E4\u05EA","\u05D4\u05E4\u05E0\u05DC\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05E9\u05E0\u05E4\u05EA\u05D7\u05D9\u05DD \u05DC\u05D2\u05D9\u05E9\u05D4 \u05E4\u05E0\u05D9\u05DE\u05D4.","\u05E9\u05E8\u05D9\u05D8\u05D5\u05EA \u05D5\u05E1\u05D3\u05E7\u05D9\u05DD.","\u05E4\u05EA\u05D9\u05D7\u05D4 \u05D1\u05D8\u05D5\u05D7\u05D4 \u05D5\u05D4\u05D7\u05DC\u05E4\u05EA \u05E4\u05E0\u05DC\u05D9\u05DD."),s(null,i),s(null,t)}}}});function e2(){if(ft)return ft;let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;ft=new s,Xs=ft.createGain(),Xs.gain.value=.9;let t=ft.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=3,t.attack.value=.01,t.release.value=.2;let e=ft.createBiquadFilter();e.type="highpass",e.frequency.value=22,Xs.connect(e).connect(t).connect(ft.destination),bo=ft.createGain(),bo.gain.value=t2,bo.connect(Xs),mi=ft.createGain(),mi.gain.value=0,mi.connect(Xs),jp=ft.createGain(),jp.gain.value=1,jp.connect(mi);let n=ft.createDelay(1),i=ft.createDelay(1);n.delayTime.value=.3,i.delayTime.value=.45;let r=ft.createGain(),a=ft.createGain();r.gain.value=a.gain.value=.34;let o=ft.createBiquadFilter();o.type="lowpass",o.frequency.value=3200;let l=ft.createStereoPanner(),c=ft.createStereoPanner();l.pan.value=-.8,c.pan.value=.8,ft.echo=ft.createGain(),ft.echo.gain.value=.4,ft.echo.connect(o).connect(n),n.connect(r).connect(i),i.connect(a).connect(n),n.connect(l).connect(Xs),i.connect(c).connect(Xs);let h=ft.sampleRate*2.4,d=ft.createBuffer(2,h,ft.sampleRate);for(let u=0;u<2;u++){let p=d.getChannelData(u);for(let g=0;g<h;g++)p[g]=(Math.random()*2-1)*Math.pow(1-g/h,3)}let f=ft.createConvolver();return f.buffer=d,ft.verb=ft.createGain(),ft.verb.gain.value=.5,ft.verb.connect(f).connect(Xs),ft}function ma(s,{pan:t=0,echo:e=0,verb:n=0,bus:i}={}){let r=s;if(t){let a=ft.createStereoPanner();a.pan.value=t,s.connect(a),r=a}if(r.connect(i||bo),e){let a=ft.createGain();a.gain.value=e,r.connect(a).connect(ft.echo)}if(n){let a=ft.createGain();a.gain.value=n,r.connect(a).connect(ft.verb)}}function ss({f:s=880,f2:t,type:e="sine",t:n=.12,v:i=.3,a:r=.004,echo:a=0,verb:o=0,q:l,bp:c,lp:h,pan:d=0,when:f=0,bus:u,at:p}){if(!ga())return;let g=p??ft.currentTime+f,m=ft.createOscillator();m.type=e,m.frequency.setValueAtTime(s,g),t&&m.frequency.exponentialRampToValueAtTime(t,g+n);let _=ft.createGain();_.gain.setValueAtTime(0,g),_.gain.linearRampToValueAtTime(i,g+r),_.gain.exponentialRampToValueAtTime(1e-4,g+n);let y=m;if(c){let b=ft.createBiquadFilter();b.type="bandpass",b.frequency.value=c,b.Q.value=l||4,y.connect(b),y=b}if(h){let b=ft.createBiquadFilter();b.type="lowpass",b.frequency.setValueAtTime(h,g),b.frequency.exponentialRampToValueAtTime(Math.max(200,h*.25),g+n),b.Q.value=l||3,y.connect(b),y=b}y.connect(_),ma(_,{pan:d,echo:a,verb:o,bus:u}),m.start(g),m.stop(g+n+.05)}function da({f:s=1320,t=1.2,v:e=.12,ratio:n=3.5,idx:i=4,pan:r=0,echo:a=.4,verb:o=.3,when:l=0,bus:c,at:h}){if(!ga())return;let d=h??ft.currentTime+l,f=ft.createOscillator();f.frequency.value=s;let u=ft.createOscillator();u.frequency.value=s*n;let p=ft.createGain();p.gain.setValueAtTime(s*i,d),p.gain.exponentialRampToValueAtTime(s*.05,d+t*.6),u.connect(p).connect(f.frequency);let g=ft.createGain();g.gain.setValueAtTime(0,d),g.gain.linearRampToValueAtTime(e,d+.004),g.gain.exponentialRampToValueAtTime(1e-4,d+t),f.connect(g),ma(g,{pan:r,echo:a,verb:o,bus:c}),f.start(d),u.start(d),f.stop(d+t+.05),u.stop(d+t+.05)}function ef({f:s=440,t=.35,v:e=.12,cut:n=4e3,pan:i=0,echo:r=.3,verb:a=.15,when:o=0,bus:l,at:c}){if(!ga())return;let h=c??ft.currentTime+o,d=ft.createBiquadFilter();d.type="lowpass",d.Q.value=6,d.frequency.setValueAtTime(n,h),d.frequency.exponentialRampToValueAtTime(Math.max(180,s*1.2),h+t*.8);let f=ft.createGain();f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(e,h+.003),f.gain.exponentialRampToValueAtTime(1e-4,h+t),[-7,7].forEach(u=>{let p=ft.createOscillator();p.type="sawtooth",p.frequency.value=s,p.detune.value=u,p.connect(d),p.start(h),p.stop(h+t+.05)}),d.connect(f),ma(f,{pan:i,echo:r,verb:a,bus:l})}function pi({t:s=.3,v:t=.2,f:e=1200,f2:n=6e3,type:i="bandpass",q:r=1.2,when:a=0,pan:o=0,verb:l=0,peak:c=.35,bus:h,at:d}){if(!ga())return;if(!Qu){Qu=ft.createBuffer(1,ft.sampleRate*2,ft.sampleRate);let m=Qu.getChannelData(0);for(let _=0;_<m.length;_++)m[_]=Math.random()*2-1}let f=d??ft.currentTime+a,u=ft.createBufferSource();u.buffer=Qu,u.loop=!0;let p=ft.createBiquadFilter();p.type=i,p.Q.value=r,p.frequency.setValueAtTime(e,f),p.frequency.exponentialRampToValueAtTime(n,f+s);let g=ft.createGain();g.gain.setValueAtTime(0,f),g.gain.linearRampToValueAtTime(t,f+s*c),g.gain.exponentialRampToValueAtTime(1e-4,f+s),u.connect(p).connect(g),ma(g,{pan:o,verb:l,bus:h}),u.start(f),u.stop(f+s+.05)}function E3(s,t=.5,e=55,n=1.1,i){if(!ga())return;let r=i??ft.currentTime+s,a=ft.createOscillator();a.type="sine",a.frequency.setValueAtTime(e*2.4,r),a.frequency.exponentialRampToValueAtTime(e,r+.12);let o=ft.createGain();o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(t,r+.006),o.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(bo),a.start(r),a.stop(r+n+.05)}function s2(s=40){let t=ft.createWaveShaper(),e=1025,n=new Float32Array(e);for(let i=0;i<e;i++){let r=i*2/(e-1)-1;n[i]=(1+s)*r/(1+s*Math.abs(r))}return t.curve=n,t.oversample="2x",t}function ec({at:s,f:t=220,f2:e,t:n=.3,v:i=.08,type:r="square",drive:a=60,lp:o=6e3,pan:l=0,verb:c=0,echo:h=0}){let d=ft.createOscillator();d.type=r,d.frequency.setValueAtTime(t,s),e&&d.frequency.exponentialRampToValueAtTime(e,s+n);let f=s2(a),u=ft.createBiquadFilter();u.type="lowpass",u.frequency.value=o;let p=ft.createGain();p.gain.setValueAtTime(0,s),p.gain.linearRampToValueAtTime(i,s+.004),p.gain.exponentialRampToValueAtTime(1e-4,s+n),d.connect(f).connect(u).connect(p),ma(p,{pan:l,verb:c,echo:h}),d.start(s),d.stop(s+n+.05)}function r2(s,t,e,n=.09,i=.018,r=.07){let a=t;for(;a<e;){let o=(a-t)/(e-t),l=900+Math.random()*3800*(.5+o);ss({at:s+a,f:l,type:"square",t:.018+Math.random()*.02,v:r*(.6+o*.6),bp:l,q:7,pan:(Math.random()*2-1)*.8}),a+=n+(i-n)*o+Math.random()*.012}}function a2(s,t,e,n=.07){for(let i=0;i<e;i+=.03+Math.random()*.025){if(Math.random()<.35)continue;let r=[180,360,720,1440,2880][Math.floor(Math.random()*5)];Math.random()<.5?ec({at:s+t+i,f:r,t:.025,v:n,type:"sawtooth",drive:90,lp:9e3,pan:(Math.random()*2-1)*.7}):pi({at:s+t+i,t:.025,v:n*.9,f:r*2,f2:r*3,q:6,peak:.1,pan:(Math.random()*2-1)*.7})}}function o2(s,t=0,e=1){pi({at:s,t:.04,v:.12,f:6e3*e,f2:2500*e,q:2,peak:.05,pan:t}),ss({at:s,f:3400*e,f2:2600*e,type:"sine",t:.16,v:.045,pan:t,verb:.15}),ss({at:s+.012,f:140,f2:70,type:"sine",t:.12,v:.12})}function n0(){if(!ga())return;let s=ft.currentTime+.03;ec({at:s,f:50,t:.5,v:.1,type:"sawtooth",drive:20,lp:400}),ss({at:s,f:1800,f2:900,type:"sine",t:.25,v:.05,echo:.3}),r2(s,.15,1.95),pi({at:s+.2,t:1.98,v:.2,f:150,f2:1e4,q:2.5,peak:.97,verb:.35}),ec({at:s+.3,f:55,f2:220,t:1.9,v:.07,type:"sawtooth",drive:30,lp:1800,verb:.2});{let t=s+.4,e=ft.createOscillator(),n=ft.createOscillator(),i=ft.createGain(),r=ft.createGain();e.type="sine",e.frequency.setValueAtTime(180,t),e.frequency.exponentialRampToValueAtTime(2400,t+1.8),n.frequency.setValueAtTime(4,t),n.frequency.exponentialRampToValueAtTime(28,t+1.8),i.gain.value=25,n.connect(i).connect(e.detune),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.06,t+1.6),r.gain.linearRampToValueAtTime(0,t+1.82),e.connect(r),ma(r,{echo:.2,verb:.2}),e.start(t),n.start(t),e.stop(t+1.9),n.stop(t+1.9)}a2(s,1.25,.55,.1),[0,3,7,10,12].forEach((t,e)=>{let n=s+2+e*.22,i=-.7+e*.35;o2(n,i,1+e*.06),da({at:n,f:je(t),t:.8,v:.09,idx:3,ratio:2.01,pan:i,echo:.3,verb:.2})}),pi({at:s+1.7,t:.52,v:.1,f:800,f2:9e3,q:1.2,peak:.96}),E3(0,.75,38,1.8,s+2.2),ec({at:s+2.2,f:120,f2:30,t:.7,v:.12,type:"sine",drive:25,lp:900}),pi({at:s+2.2,t:.9,v:.16,f:4e3,f2:200,type:"lowpass",q:.8,peak:.01,verb:.4});{let t=s+2.2,e=ft.createOscillator(),n=ft.createOscillator(),i=ft.createGain(),r=ft.createGain();e.frequency.setValueAtTime(3200,t),e.frequency.exponentialRampToValueAtTime(110,t+.6),n.frequency.setValueAtTime(1600,t),n.frequency.exponentialRampToValueAtTime(55,t+.6),i.gain.value=900,n.connect(i).connect(e.frequency),r.gain.setValueAtTime(.07,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.65),e.connect(r),ma(r,{echo:.45,verb:.3}),e.start(t),n.start(t),e.stop(t+.7),n.stop(t+.7)}for(let t=0;t<14;t++){let e=2.24+Math.random()*.45;pi({at:s+e,t:.02+Math.random()*.03,v:.06*(1-(e-2.24)/.5),f:3e3,f2:8e3,q:3,peak:.1,pan:(Math.random()*2-1)*.9})}[0,7,12,16,19].forEach((t,e)=>ss({at:s+2.24,f:je(t-12),type:"sawtooth",t:2.3,v:.016,a:.3,lp:3e3,q:2,pan:-.7+e*.35,verb:.45,echo:.2}));{let t=s+2.3,e=ft.createOscillator(),n=ft.createGain(),i=ft.createStereoPanner(),r=ft.createOscillator(),a=ft.createGain();e.type="triangle",e.frequency.setValueAtTime(je(19),t),e.frequency.linearRampToValueAtTime(je(24),t+1.05),r.frequency.value=22,a.gain.value=.012,r.connect(a).connect(n.gain),n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(.035,t+.1),n.gain.setValueAtTime(.035,t+.9),n.gain.linearRampToValueAtTime(0,t+1.05),i.pan.setValueAtTime(-.9,t),i.pan.linearRampToValueAtTime(.9,t+1.05),e.connect(n).connect(i),i.connect(bo);let o=ft.createGain();o.gain.value=.4,i.connect(o).connect(ft.echo),e.start(t),r.start(t),e.stop(t+1.1),r.stop(t+1.1)}for(let t=0;t<9;t++)ss({at:s+2.9+t*.045,f:2200+t%3*400,type:"square",t:.015,v:.025,bp:2600,q:5,pan:-.4+t*.1});pi({at:s+2.9,t:.5,v:.05,f:700,f2:7e3,q:1.5,pan:.3}),pi({at:s+3.1,t:.42,v:.1,f:3e3,f2:12e3,q:2,peak:.95});for(let t=0;t<12;t++)ss({at:s+3.5+t*.03,f:je(Rr(10+t)),type:"sine",t:.3,v:.045,pan:-.8+t*.14,echo:.4});[12,15,19,22,24,27].forEach((t,e)=>da({at:s+3.55+e*.07,f:je(t),t:1.6,v:.08,idx:2.2,ratio:3.01,pan:.7-e*.28,echo:.55,verb:.45})),ec({at:s+4.6,f:440,f2:40,t:.75,v:.05,type:"sawtooth",drive:15,lp:1500,verb:.3}),pi({at:s+4.6,t:.9,v:.09,f:7e3,f2:200,q:1,verb:.3}),E3(0,.4,44,1.3,s+4.9)}async function A3(){Ys="on",localStorage.setItem(nc,"on"),await i0(!1)}function R3(){Ys="off",localStorage.setItem(nc,"off"),D3(),sf()}function C3(s){setTimeout(()=>{ga()&&I3()},s)}function l2(s){let t=performance.now();t-w3<55||(w3=t,ef({f:je(Rr(Math.round(s*10))-12),t:.18,v:.05,cut:1800+s*4e3,echo:.15}))}function I3(){if(!(pa||!ft)){if(pa=!0,clearTimeout(P3),!qs){qs=new Audio(c2),qs.loop=!0,qs.preload="auto";try{tf=ft.createMediaElementSource(qs),tf.connect(mi)}catch{tf=null}}mi.gain.cancelScheduledValues(ft.currentTime),mi.gain.setValueAtTime(mi.gain.value,ft.currentTime),mi.gain.setTargetAtTime(e0*nf,ft.currentTime,1.2),tf||(qs.volume=.3),qs.play().catch(()=>{})}}function D3(){pa&&(pa=!1,mi.gain.cancelScheduledValues(ft.currentTime),mi.gain.setTargetAtTime(0,ft.currentTime,.35),P3=setTimeout(()=>{!pa&&qs&&qs.pause()},1800))}function h2(s){nf=s,ft&&pa&&mi.gain.setTargetAtTime(e0*nf,ft.currentTime,.4)}function sf(){if(!is)return;let s=Ys!=="off"&&t0;is.classList.toggle("on",s),is.setAttribute("aria-pressed",String(s)),is.setAttribute("aria-label",s?"\u05DB\u05D9\u05D1\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D6\u05D9\u05E7\u05D4 \u05D5\u05D4\u05E1\u05D0\u05D5\u05E0\u05D3":"\u05D4\u05E4\u05E2\u05DC\u05EA \u05D4\u05DE\u05D5\u05D6\u05D9\u05E7\u05D4 \u05D5\u05D4\u05E1\u05D0\u05D5\u05E0\u05D3"),is.title=s?"\u05DC\u05D7\u05E6\u05D5 \u05DC\u05DB\u05D9\u05D1\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D6\u05D9\u05E7\u05D4":"\u05DC\u05D7\u05E6\u05D5 \u05DC\u05D4\u05E4\u05E2\u05DC\u05EA \u05D4\u05DE\u05D5\u05D6\u05D9\u05E7\u05D4",is.querySelector(".snd-label").textContent=s?"\u05DB\u05D9\u05D1\u05D5\u05D9 \u05DE\u05D5\u05D6\u05D9\u05E7\u05D4":"\u05D4\u05E4\u05E2\u05DC\u05EA \u05DE\u05D5\u05D6\u05D9\u05E7\u05D4"}async function i0(s=!0){if(e2()){if(ft.state!=="running")try{await ft.resume()}catch{return}t0=!0,Ys!=="off"&&s&&I3(),sf()}}function u2(){Ys==="off"||!t0?(Ys="on",localStorage.setItem(nc,"on"),i0().then(()=>Wi.success())):(Wi.close(),Ys="off",localStorage.setItem(nc,"off"),D3()),sf()}function N3(){is=document.getElementById("snd"),is&&is.addEventListener("click",r=>{r.stopPropagation(),u2()}),sf();let s=r=>{is&&is.contains(r.target)||document.getElementById("intro")||(Ys!=="off"&&i0(),["pointerdown","keydown","touchend"].forEach(a=>removeEventListener(a,s,!0)))};["pointerdown","keydown","touchend"].forEach(r=>addEventListener(r,s,!0));let t="a, button, summary, .card, .soc, .lab-parts li, input[type=range]",e=null,n=0;document.addEventListener("pointerover",r=>{if(r.pointerType!=="mouse")return;let a=r.target.closest(t);if(!a||a===e)return;e=a;let o=performance.now();o-n<70||(n=o,a.matches(".card, .soc")?Wi.card():Wi.hover())}),document.addEventListener("pointerout",r=>{e&&!e.contains(r.relatedTarget)&&(e=null)}),document.addEventListener("click",r=>{let a=r.target.closest("a, button, summary, .lab-parts li");!a||a.id==="snd"||a.id==="menu-btn"||(a.matches(".lab-tabs button, [data-device]")?Wi.tab():a.matches("summary")?(a.parentElement.open?Wi.close:Wi.open)():Wi.click())},!0),document.addEventListener("input",r=>{r.target.matches(".lab-explode")&&l2(+r.target.value/(+r.target.max||1))}),document.addEventListener("submit",()=>Wi.success(),!0),document.addEventListener("lab:select",()=>Wi.select()),new MutationObserver(()=>{let r=document.body.classList.contains("menu-open");r!==document.body._menuWas&&(document.body._menuWas=r,(r?Wi.menuOpen:Wi.menuClose)())}).observe(document.body,{attributes:!0,attributeFilter:["class"]});let i=()=>[...document.querySelectorAll("video")].some(r=>!r.paused&&!r.muted);["play","pause","ended","volumechange"].forEach(r=>document.addEventListener(r,()=>h2(i()?.12:1),!0)),document.addEventListener("visibilitychange",()=>{!ft||!pa||mi.gain.setTargetAtTime(document.hidden?0:e0*nf,ft.currentTime,.3)})}var nc,ft,Xs,bo,mi,jp,pa,t0,nf,Ys,e0,t2,ga,n2,i2,je,Rr,Qu,Qp,Wi,w3,c2,qs,tf,P3,is,O3=On(()=>{nc="updos-sound",pa=!1,t0=!1,nf=1,Ys=localStorage.getItem(nc),e0=.32,t2=.42;ga=()=>Ys!=="off"&&ft&&ft.state==="running",n2=[0,3,5,7,10],i2=440,je=s=>i2*Math.pow(2,s/12),Rr=s=>{let t=Math.floor(s/5),e=(s%5+5)%5;return n2[e]+12*t};Qp=0,Wi={hover:()=>{Qp=(Qp+1+Math.floor(Math.random()*2))%7,da({f:je(Rr(10+Qp)),t:.22,v:.028,idx:1.2,ratio:2,echo:.15,verb:.1,pan:(Math.random()-.5)*.6})},click:()=>{ef({f:je(3),t:.22,v:.1,cut:5200,echo:.25}),ss({f:5200,type:"sine",t:.025,v:.05})},menuOpen:()=>{pi({t:.45,v:.08,f:400,f2:6e3,q:1.5,verb:.3}),[0,2,4,5,7].forEach((s,t)=>ef({f:je(Rr(s)),t:.4,v:.07,cut:3e3+t*600,when:t*.045,pan:-.5+t*.25,echo:.35}))},menuClose:()=>{pi({t:.35,v:.06,f:6e3,f2:400,q:1.5}),[7,5,3,1].forEach((s,t)=>ef({f:je(Rr(s)),t:.3,v:.06,cut:3e3,when:t*.04,pan:.5-t*.3}))},tab:()=>{ss({f:je(7),f2:je(12),type:"triangle",t:.12,v:.08}),da({f:je(19),t:.35,v:.04,idx:2,when:.05,echo:.3})},select:()=>[0,4,7,9].forEach((s,t)=>da({f:je(Rr(5+s)),t:.9,v:.06,idx:3,when:t*.06,pan:-.4+t*.27,echo:.45})),open:()=>{ss({f:je(0),f2:je(7),type:"sine",t:.18,v:.1,echo:.3}),pi({t:.2,v:.03,f:2e3,f2:7e3,q:3})},close:()=>ss({f:je(7),f2:je(-5),type:"sine",t:.16,v:.09}),success:()=>[0,2,4,5,7,9].forEach((s,t)=>da({f:je(Rr(5+s)),t:1.1,v:.06,idx:2.5,when:t*.055,pan:-.6+t*.24,echo:.5,verb:.35})),card:()=>{pi({t:.35,v:.035,f:4e3,f2:11e3,q:4,verb:.2}),da({f:je(Rr(12+Math.floor(Math.random()*3))),t:.6,v:.025,idx:1.5,echo:.4})},whoosh:()=>pi({t:.5,v:.1,f:300,f2:5e3,verb:.2})};/sfxdebug/.test(location.search)&&(window.__snd={get ctx(){return ft},get master(){return Xs},intro:()=>n0(),get musicBus(){return mi}});w3=0;c2=(/\/services\//.test(location.pathname)?"../":"")+"assets/audio/neon-lab.mp3"});function B3(){try{return JSON.parse(localStorage.getItem(F3)||"{}")||{}}catch{return{}}}function k3(){return!!B3().still}function U3(s){s0.classList.toggle("a11y-t1",s.t===1),s0.classList.toggle("a11y-t2",s.t===2),["contrast","still","links","font"].forEach(t=>s0.classList.toggle("a11y-"+t,!!s[t])),s.still&&document.querySelectorAll("video").forEach(t=>{t.closest("dialog")||t.pause()})}function z3(){if(document.getElementById("a11y-btn"))return;let s=B3();U3(s);let e=(/\/services\//.test(location.pathname)?"../":"")+"accessibility.html",n=document.createElement("button");n.id="a11y-btn",n.type="button",n.className="a11y-btn",n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","a11y-panel"),n.setAttribute("aria-label","\u05EA\u05E4\u05E8\u05D9\u05D8 \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA (Alt+A)"),n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M4 8.2c2.6.7 5.3 1 8 1s5.4-.3 8-1l.5 1.9c-2.1.6-4.3 1-6.5 1.1v3.4l2 7.4-1.9.5L12 15.6l-2.1 6.9-1.9-.5 2-7.4v-3.4c-2.2-.1-4.4-.5-6.5-1.1z"/></svg>';let i=document.createElement("div");i.id="a11y-panel",i.className="a11y-panel",i.hidden=!0,i.setAttribute("role","region"),i.setAttribute("aria-labelledby","a11y-title"),i.innerHTML='<div class="a11y-head"><h2 id="a11y-title">\u05D4\u05EA\u05D0\u05DE\u05D5\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA</h2><button type="button" class="a11y-close" aria-label="\u05E1\u05D2\u05D9\u05E8\u05EA \u05EA\u05E4\u05E8\u05D9\u05D8 \u05D4\u05E0\u05D2\u05D9\u05E9\u05D5\u05EA">\u2715</button></div><div class="a11y-list">'+f2.map(([c,h])=>`<button type="button" data-k="${c}" aria-pressed="false"><span>${h}</span><i aria-hidden="true"></i></button>`).join("")+`</div><button type="button" class="a11y-reset">\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA</button><a class="a11y-link" href="${e}">\u05D4\u05E6\u05D4\u05E8\u05EA \u05E0\u05D2\u05D9\u05E9\u05D5\u05EA</a>`,document.body.append(n,i);let r=[...i.querySelectorAll("[data-k]")],a=()=>r.forEach(c=>{let h=c.dataset.k,d=h==="t"?s.t>0:!!s[h];c.setAttribute("aria-pressed",d?"true":"false"),h==="t"&&(c.querySelector("span").textContent=s.t===2?"\u05D4\u05D2\u05D3\u05DC\u05EA \u05D8\u05E7\u05E1\u05D8: \u05D2\u05D3\u05D5\u05DC \u05DE\u05D0\u05D5\u05D3":s.t===1?"\u05D4\u05D2\u05D3\u05DC\u05EA \u05D8\u05E7\u05E1\u05D8: \u05D2\u05D3\u05D5\u05DC":"\u05D4\u05D2\u05D3\u05DC\u05EA \u05D8\u05E7\u05E1\u05D8")}),o=()=>{try{localStorage.setItem(F3,JSON.stringify(s))}catch{}U3(s),a()};r.forEach(c=>c.addEventListener("click",()=>{let h=c.dataset.k;h==="t"?s.t=((s.t||0)+1)%3:s[h]=!s[h],o()})),i.querySelector(".a11y-reset").addEventListener("click",()=>{s={},o()});let l=c=>{i.hidden=!c,n.setAttribute("aria-expanded",c?"true":"false"),c?r[0].focus():n.focus()};n.addEventListener("click",()=>l(i.hidden)),i.querySelector(".a11y-close").addEventListener("click",()=>l(!1)),addEventListener("keydown",c=>{c.key==="Escape"&&!i.hidden&&l(!1),c.altKey&&c.code==="KeyA"&&(c.preventDefault(),l(i.hidden))}),document.addEventListener("click",c=>{!i.hidden&&!i.contains(c.target)&&!n.contains(c.target)&&(i.hidden=!0,n.setAttribute("aria-expanded","false"))}),a()}var F3,f2,s0,G3=On(()=>{F3="updos-a11y",f2=[["t","\u05D4\u05D2\u05D3\u05DC\u05EA \u05D8\u05E7\u05E1\u05D8","text"],["contrast","\u05E0\u05D9\u05D2\u05D5\u05D3\u05D9\u05D5\u05EA \u05D2\u05D1\u05D5\u05D4\u05D4"],["still","\u05E2\u05E6\u05D9\u05E8\u05EA \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA \u05D5\u05EA\u05E0\u05D5\u05E2\u05D4"],["links","\u05D4\u05D3\u05D2\u05E9\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD"],["font","\u05D2\u05D5\u05E4\u05DF \u05E4\u05E9\u05D5\u05D8 \u05D5\u05E7\u05E8\u05D9\u05D0"]],s0=document.documentElement});var g2=Y3(()=>{Tc();ag();u3();_3();T3();O3();G3();qe.registerPlugin($t);try{N3()}catch{}try{z3()}catch{}qe.ticker.lagSmoothing(0);var be=(s,t=document)=>t.querySelector(s),Pn=(s,t=document)=>[...t.querySelectorAll(s)],$s=matchMedia("(prefers-reduced-motion: reduce)").matches||k3(),d2="972504228878",Js=be("#intro");function ic(){!Js||Js.classList.contains("gone")||(Js.classList.add("gone"),sessionStorage.setItem("updosIntro","1"),document.documentElement.classList.remove("lock"),location.hash||scrollTo(0,0),setTimeout(()=>Js.remove(),900),X3())}if(Js&&!$s&&!sessionStorage.getItem("updosIntro")){"scrollRestoration"in history&&(history.scrollRestoration="manual"),location.hash||scrollTo(0,0),document.documentElement.classList.add("lock");let s=null,t=!1;try{s=g3(be(".intro-stage",Js),ic,{paused:!0})}catch{ic()}let e=async n=>{if(!t){if(t=!0,Js.classList.add("go"),n)try{await A3(),n0(),C3(5300)}catch{}else R3();s?s.play(0):ic(),setTimeout(()=>ic(),8e3)}};be("#enter-snd").addEventListener("click",()=>e(!0)),be("#enter-mute")?.addEventListener("click",()=>e(!1));try{be("#enter-snd").focus({preventScroll:!0})}catch{}be("#skip").addEventListener("click",()=>{s?.kill(),ic()})}else Js?.remove(),X3();var Cr=null,af=be("#gl"),V3=be("#labels"),H3=[];try{Cr=h3(af,{onLabels(s,t){V3&&s.forEach((e,n)=>{let i=H3[n];i||(i=document.createElement("div"),i.className="tag3d",i.innerHTML=`<i></i><span>${e.label}</span>`,V3.appendChild(i),H3[n]=i),i.style.transform=`translate(${e.x}px, ${e.y}px)`,i.style.opacity=Math.max(0,Math.min(1,(t-.45)*3-n*.12))})}})}catch{af.remove(),document.documentElement.classList.add("no-gl")}var W3=!1;function X3(){W3||(W3=!0,Cr&&qe.to(Cr.state,{enter:1,duration:$s?0:2.2,ease:"expo.out"}),document.documentElement.classList.add("go"))}if(Cr){let s=Cr.state;qe.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}}).to(s,{rotY:-1,rotX:.2,spin:0,explode:.35,y:Cr.mobile?-.6:.35,duration:1,ease:"power1.inOut"}),$t.create({trigger:".hero",start:"center top",end:"bottom top",onUpdate:t=>{af.style.opacity=1-t.progress,Cr.setRunning(t.progress<.99)},onLeaveBack:()=>{af.style.opacity=1,Cr.setRunning(!0)}})}$s||(Pn("[data-reveal]").forEach(s=>qe.from(s,{y:50,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:s,start:"top 85%"}})),Pn("[data-stagger]").forEach(s=>qe.from(s.children,{y:60,opacity:0,duration:.9,stagger:.08,ease:"power3.out",scrollTrigger:{trigger:s,start:"top 82%"}})),qe.to(".process-line i",{scaleX:1,ease:"none",scrollTrigger:{trigger:".process",start:"top 70%",end:"bottom 60%",scrub:!0}}));Pn("[data-count]").forEach(s=>{let t=parseFloat(s.dataset.count),e=(s.dataset.count.split(".")[1]||"").length;$t.create({trigger:s,start:"top 90%",once:!0,onEnter:()=>{let n={v:0};qe.to(n,{v:t,duration:$s?0:1.8,ease:"power2.out",onUpdate:()=>{s.textContent=n.v.toFixed(e)}})}})});var p2=new IntersectionObserver(s=>s.forEach(t=>{let e=t.target;t.isIntersecting?(e.src||(e.src=e.dataset.src),e.play().catch(()=>{})):e.pause()}),{rootMargin:"100px"});Pn(".card video").forEach(s=>p2.observe(s));if(matchMedia("(hover:hover)").matches&&!$s){Pn(".tilt").forEach(t=>{t.addEventListener("pointermove",e=>{let n=t.getBoundingClientRect(),i=(e.clientX-n.left)/n.width-.5,r=(e.clientY-n.top)/n.height-.5;t.style.transform=`perspective(900px) rotateY(${i*10}deg) rotateX(${-r*10}deg) translateY(-4px)`,t.style.setProperty("--mx",`${(i+.5)*100}%`),t.style.setProperty("--my",`${(r+.5)*100}%`)}),t.addEventListener("pointerleave",()=>{t.style.transform=""})}),Pn(".magnet").forEach(t=>{t.addEventListener("pointermove",e=>{let n=t.getBoundingClientRect();qe.to(t,{x:(e.clientX-n.left-n.width/2)*.25,y:(e.clientY-n.top-n.height/2)*.35,duration:.3})}),t.addEventListener("pointerleave",()=>qe.to(t,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"}))});let s=be("#cursor-glow");addEventListener("pointermove",t=>qe.to(s,{x:t.clientX,y:t.clientY,duration:.6,ease:"power3.out"}),{passive:!0})}var _a=be("#player"),Pr=be("#player video");function l0(s,t){_a&&(Pn("video").forEach(e=>{e!==Pr&&!e.paused&&!e.muted&&e.pause()}),Pr.src=s,Pr.poster=t||"",Pr.muted=!1,_a.showModal(),Pr.play().catch(()=>{}))}Pn(".reel").forEach(s=>s.addEventListener("click",()=>l0(s.dataset.video,s.dataset.poster)));Pn("[data-open-video]").forEach(s=>s.addEventListener("click",()=>l0(s.dataset.openVideo,s.dataset.poster)));var Zs=be("#liran-vid"),r0=be("#liran-sound");Zs&&(new IntersectionObserver(s=>s.forEach(t=>{t.isIntersecting&&!$s?Zs.play().catch(()=>{}):Zs.pause()}),{threshold:.35}).observe(Zs),r0?.addEventListener("click",()=>{Zs.muted?(Zs.muted=!1,Zs.currentTime=0,Zs.play().catch(()=>{}),r0.innerHTML='<span aria-hidden="true">\u{1F507}</span> \u05D4\u05E9\u05EA\u05E7\u05D4'):(Zs.muted=!0,r0.innerHTML='<span aria-hidden="true">\u{1F50A}</span> \u05D4\u05E4\u05E2\u05D9\u05DC\u05D5 \u05E7\u05D5\u05DC')}));var a0=be("#avatar-bubble");if(a0){let s=be("#ab-face"),t=be("#ab-msg"),e=Js&&document.documentElement.classList.contains("lock");setTimeout(()=>{a0.classList.add("show"),sessionStorage.getItem("abClosed")||setTimeout(()=>t.classList.add("show"),900)},e?9e3:3500),be("#ab-x").addEventListener("click",a=>{a.stopPropagation(),t.classList.remove("show"),sessionStorage.setItem("abClosed","1")});let n=()=>{t.classList.remove("show"),l0("assets/video/reel-4.mp4","assets/img/avatar-poster.jpg")};s.addEventListener("click",n),t.addEventListener("click",n);let i=new Set,r=new IntersectionObserver(a=>{a.forEach(o=>o.isIntersecting?i.add(o.target):i.delete(o.target)),a0.classList.toggle("dim",i.size>0)},{threshold:.2});["#liran","#lab3d"].forEach(a=>be(a)&&r.observe(be(a)))}_a?.addEventListener("close",()=>{Pr.pause(),Pr.removeAttribute("src"),Pr.load()});_a?.addEventListener("click",s=>{s.target===_a&&_a.close()});be("#player .x")?.addEventListener("click",()=>_a.close());Pn("[data-scroll]").forEach(s=>s.addEventListener("click",()=>{let t=be(s.dataset.target);t.scrollBy({left:(s.dataset.scroll==="next"?-1:1)*t.clientWidth*.8,behavior:"smooth"})}));function q3(){let s=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jerusalem",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date).map(a=>[a.type,a.value])),t=+s.hour*60+ +s.minute,n={Sun:[480,1140],Mon:[480,1140],Tue:[480,1140],Wed:[480,1140],Thu:[480,1140],Fri:[540,840]}[s.weekday],i=n&&t>=n[0]&&t<n[1];Pn(".open-now").forEach(a=>{a.classList.toggle("is-open",!!i),a.querySelector("b").textContent=i?`\u05E4\u05EA\u05D5\u05D7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05E2\u05D3 ${s.weekday==="Fri"?"14:00":"19:00"}`:"\u05E1\u05D2\u05D5\u05E8 \u05DB\u05E8\u05D2\u05E2 \xB7 \u05DB\u05EA\u05D1\u05D5 \u05DC\u05E0\u05D5 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4"});let r={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};Pn(".hours li").forEach((a,o)=>a.classList.toggle("today",o===r[s.weekday]))}q3();setInterval(q3,6e4);be("#wa-form")?.addEventListener("submit",s=>{s.preventDefault();let t=new FormData(s.target),e=`\u05D4\u05D9\u05D9 \u05D0\u05E4\u05D3\u05D5\u05E1 \u{1F44B}
\u05E9\u05DD: ${t.get("name")||""}
\u05DE\u05DB\u05E9\u05D9\u05E8: ${t.get("device")}
\u05DE\u05D4 \u05E7\u05E8\u05D4: ${t.get("issue")||""}`,n=document.createElement("a");n.href=`https://wa.me/${d2}?text=${encodeURIComponent(e)}`,n.target="_blank",n.rel="noopener",document.body.appendChild(n),n.click(),n.remove()});var m2=be(".nav");$t.create({start:80,onUpdate:s=>m2.classList.toggle("solid",s.scroll()>80)});var rf=be("#menu-btn"),of=s=>{document.body.classList.toggle("menu-open",s),rf&&(rf.setAttribute("aria-expanded",String(s)),rf.setAttribute("aria-label",s?"\u05E1\u05D2\u05D9\u05E8\u05EA \u05EA\u05E4\u05E8\u05D9\u05D8":"\u05E4\u05EA\u05D9\u05D7\u05EA \u05EA\u05E4\u05E8\u05D9\u05D8"))};rf?.addEventListener("click",()=>of(!document.body.classList.contains("menu-open")));addEventListener("keydown",s=>{s.key==="Escape"&&of(!1)});Pn('a[href^="#"]').forEach(s=>s.addEventListener("click",t=>{let e=s.getAttribute("href");if(e.length<2)return;let n=document.querySelector(e);n&&(t.preventDefault(),of(!1),requestAnimationFrame(()=>{scrollTo({top:n.getBoundingClientRect().top+scrollY-70,behavior:$s?"auto":"smooth"}),history.replaceState(null,"",e)}))}));Pn('.nav-links a:not([href^="#"])').forEach(s=>s.addEventListener("click",()=>of(!1)));be("#year").textContent=new Date().getFullYear();var o0=be("#lab3d .lab-box");if(o0)try{b3(o0)}catch{o0.querySelector(".lab-stage")?.remove()}Pn(".call-pick").forEach(s=>{document.addEventListener("click",t=>{s.open&&!s.contains(t.target)&&(s.open=!1)}),s.addEventListener("keydown",t=>{t.key==="Escape"&&s.open&&(s.open=!1,s.querySelector("summary").focus())})});{let s=be("#inside");if(s){let t=Pn(".in-tab",s),e=Pn(".in-vid",s),n=be("#in-label"),i=6e3,r=0,a=null,o=0,l=!1,c=f=>{!f.src&&f.dataset.src&&(f.src=f.dataset.src)},h=f=>{r=f,t.forEach((p,g)=>{p.classList.toggle("on",g===f),p.setAttribute("aria-pressed",g===f?"true":"false"),p.style.setProperty("--p",0)}),e.forEach((p,g)=>{p.classList.toggle("on",g===f),g===f?(c(p),!$s&&l&&p.play().catch(()=>{})):p.pause()}),n&&(n.textContent=t[f].querySelector(".in-num").textContent+" \xB7 "+t[f].querySelector("b").textContent);let u=be("#in-cap");u&&(u.textContent=t[f].querySelector(".in-txt span").textContent),o=performance.now()},d=()=>{if(!l||$s)return;let f=Math.min(1,(performance.now()-o)/i);t[r].style.setProperty("--p",f),f>=1&&h((r+1)%t.length),a=requestAnimationFrame(d)};t.forEach((f,u)=>f.addEventListener("click",()=>h(u))),new IntersectionObserver(f=>f.forEach(u=>{l=u.isIntersecting,l?(h(r),cancelAnimationFrame(a),a=requestAnimationFrame(d)):(cancelAnimationFrame(a),e.forEach(p=>p.pause()))}),{threshold:.35}).observe(s)}}});export default g2();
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
