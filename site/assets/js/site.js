/* Upper Edgee site script.
   The page component (fires, 3D scenes, Spikey, toggles) is below, unchanged from the approved design.
   A tiny runtime connects it to the HTML: data-ref (element refs), data-on (events),
   data-bind-* (attributes that follow state) and data-text (text that follows state). */
(function () {
'use strict';
var HOLE = /\[\[\s*(\w+)\s*\]\]/g;
function DCLogic() { this.state = {}; }
DCLogic.prototype.setState = function (p) {
  if (typeof p === 'function') p = p(this.state);
  this.state = Object.assign({}, this.state, p);
  if (this.__update) this.__update();
};
class Component extends DCLogic {
componentDidMount() {
this.embers = []; this.smoke = []; this.rsmoke = []; this.px = 0; this.py = 0; this.hover = false;
this.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var self = this;
try { this.fx = this.initFx(); } catch (err) { this.fx = null; }
if (!this.reduce) this.cyc = setInterval(function () { if (!self.picked) self.setState({ room: (((self.state && self.state.room) || 0) + 1) % 3 }); }, 5000);
this.loop = function (ts) { self.frame(ts || 0); self.raf = requestAnimationFrame(self.loop); };
if (this.reduce) { for (var q = 0; q < 45; q++) this.frame(q * 16); } else { this.raf = requestAnimationFrame(this.loop); }
}
componentWillUnmount() { cancelAnimationFrame(this.raf); clearInterval(this.cyc); }
initFx() {
var FS = ' uniform vec2 R; uniform float T; uniform float K; float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);} float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*ns(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;} vec3 rp(float c){return clamp(vec3(1.5*c,1.5*c*c*c,c*c*c*c*c*c),0.,1.);} vec3 pb(vec2 p){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;vec2 id=i; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=vec2(hs(i+g),hs(i+g+7.1));vec2 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=i+g;}else if(d<d2)d2=d;} return vec3(sqrt(d2)-sqrt(d1),hs(id+3.3),sqrt(d1));} float cap(vec2 p,vec2 a,vec2 b,float r){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;} float fl(vec2 uv,float asp,float t,float k){ vec2 p=vec2(uv.x*asp,uv.y); float sp=k>1.5?1.5:2.2; vec2 q=vec2(p.x*3.2,p.y*2.4-t*sp); float w=fb(q*.7+vec2(0.,-t*.6)); float nn=fb(q+vec2(w*1.6,w*.4)); float b; if(k<.5){b=.42+.5*ns(vec2(p.x*3.2,t*.9));b*=smoothstep(.03,.12,uv.x)*smoothstep(.97,.88,uv.x);} else if(k<1.5){b=1.05*exp(-pow((uv.x-.5)*2.3,2.))*(.75+.4*ns(vec2(p.x*3.,t*1.2)));} else{b=.45+.38*ns(vec2(p.x*2.4,t*.7));b*=smoothstep(.03,.1,uv.x)*smoothstep(.97,.9,uv.x);} float y0=k<.5?.14:(k<1.5?.1:.17); float yy=(uv.y-y0)/(1.-y0); float f=1.-yy/(b+.001); f+=(nn-.5)*1.25; float st=fb(vec2(p.x*9.+w*1.8,p.y*1.4-t*2.8)); f*=k<1.5?(.12+1.55*smoothstep(.25,.78,st)):(.3+1.1*smoothstep(.2,.8,st)); f=k<.5?f*1.1:f; f*=smoothstep(-.08,.03,yy); return clamp(f,0.,1.); } void main(){ vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;float t=T; if(K>2.5){ vec2 p=vec2((uv.x-.5)*asp,uv.y);float y=p.y-.05,hh=.9; float nn=fb(vec2(p.x*4.,y*3.-t*3.2)); float wd=.24*pow(max(0.,1.-y/hh),.85)*smoothstep(-.05,.14,y)*(.8+.45*fb(vec2(y*4.-t*2.6,3.7))); float dx=(nn-.5)*.42*max(y,0.)+sin(y*8.-t*6.)*.035*max(y,0.); float d=abs(p.x+dx)/max(wd,.001); float f=(1.-d)*(1.-pow(clamp(y/hh,0.,1.),1.3)); f+=(fb(vec2(p.x*8.,y*6.-t*4.5))-.5)*.6*max(y,0.)*smoothstep(1.6,.6,d)*smoothstep(hh,hh*.7,y); f=clamp(f*1.3,0.,1.); vec3 fc=rp(f)+vec3(.1,.22,.9)*smoothstep(.16,.02,y)*smoothstep(.0,.5,d)*f*.9; float a=clamp(f*2.4,0.,1.); gl_FragColor=vec4(clamp(fc,0.,1.)*a,a);return; } float fk=.82+.18*ns(vec2(t*4.,1.3)); float c=fl(uv,asp,t,K)*(K<.5?.88:.95); vec3 col; if(K<.5){ float rf=fl(vec2(uv.x,uv.y*1.2+.06),asp,t-.2,K); col=vec3(.02,.016,.014)+rp(rf)*.2*vec3(1.,.8,.7)+vec3(.9,.35,.08)*.14*fk*exp(-uv.y*3.); vec3 v=pb(vec2(uv.x*asp,uv.y)*30.); float bed=smoothstep(.17,.13,uv.y+(v.y-.5)*.03); float gfk=fk*(.55+.45*ns(vec2(uv.x*asp*3.,t*.9))); vec3 gc=mix(vec3(.55,.28,.1),vec3(.9,.62,.3),v.y); vec3 gl=gc*(.15+.85*gfk)*smoothstep(.02,.18,v.x)*(1.15-v.z*.8); gl+=vec3(1.,.9,.7)*smoothstep(.22,.05,v.z)*v.y*gfk*.9; col=mix(col,gl,bed); float bl=smoothstep(.23,.17,uv.y)*smoothstep(.13,.17,uv.y)*c; col+=rp(c)*(1.-bed*.75)+vec3(.08,.2,.9)*bl*.9; } else if(K<1.5){ float lit=(.25+.9*fk)*exp(-pow((uv.x-.5)*1.6,2.))*(1.1-uv.y*.6); vec2 bp=vec2(uv.x*asp*5.,uv.y*7.);bp.x+=step(1.,mod(floor(bp.y),2.))*.5; vec2 bf=fract(bp); float mo=clamp(step(.94,bf.x)+step(.9,bf.y),0.,1.); vec3 br=mix(vec3(.32,.14,.08),vec3(.14,.1,.08),mo)*(.75+.5*ns(bp*3.)); col=br*lit*.85*(.45+.55*smoothstep(1.,.5,uv.y)); vec3 v=pb(vec2(uv.x*asp,uv.y)*24.); float cb=smoothstep(.1,.06,uv.y+(v.y-.5)*.03); vec3 coal=vec3(1.,.3,.04)*pow(v.y,1.6)*1.8*fk*smoothstep(.03,.2,v.x)*(1.2-v.z)+vec3(.03,.015,.01); col=mix(col,coal,cb); col+=rp(c); vec2 P=vec2(uv.x*asp,uv.y); float d1=cap(P,vec2(.14*asp,.13),vec2(.86*asp,.11),.075); float d2=cap(P,vec2(.3*asp,.07),vec2(.64*asp,.25),.06); float d=min(d1,d2); float lm=smoothstep(.006,-.006,d); float ax=d==d1?P.x*3.:(P.x+P.y)*3.; float bk=ns(vec2(ax*14.,(d==d1?P.y:P.y-P.x*.5)*70.)); vec3 lc=vec3(.075,.045,.03)*(.5+.7*bk); float ac=d==d1?P.y:P.y-(P.x-.3*asp)*.53; float ck=smoothstep(.045,.0,abs(ns(vec2(ax*2.2,ac*55.))-.5))*smoothstep(-.012,-.03,d); float rim=smoothstep(-.03,0.,d); float lo=smoothstep(.22,.06,uv.y); float cy=clamp(-d/(d==d1?.075:.06),0.,1.); lc*=.45+.9*sqrt(cy); lc+=vec3(1.,.32,.04)*(ck*(.25+.9*lo)+rim*.9*lo)*fk+vec3(.9,.4,.1)*rim*.1*fk; col=mix(col,lc+vec3(.25,.08,.01)*c,lm); } else { float rf=fl(vec2(uv.x,uv.y*1.25+.05),asp,t-.25,K); col=vec3(.012,.011,.011)+rp(rf)*.14; vec3 v=pb(vec2(uv.x*asp,uv.y)*20.); float bed=smoothstep(.2,.16,uv.y+(v.y-.5)*.04); float tw=.45+.55*ns(vec2(uv.x*asp*6.,t*.6)); vec3 cr=mix(vec3(1.,.4,.08),vec3(1.,.7,.3),v.y)*(.25+.9*tw)*smoothstep(.02,.16,v.x)*(1.2-v.z); cr+=vec3(1.,.95,.85)*smoothstep(.2,.04,v.z)*pow(v.y,3.)*tw*1.2; col=mix(col,cr*fk,bed); col+=rp(c*.95)*vec3(1.,.9,.78)*(1.-bed*.5); } gl_FragColor=vec4(clamp(col,0.,1.),1.); }';
var cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
var gl = cv.getContext('webgl', { preserveDrawingBuffer: true, antialias: false }) || cv.getContext('experimental-webgl');
if (!gl) return null;
var hp = gl.getShaderPrecisionFormat && gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
var src = (hp && hp.precision > 0 ? 'precision highp float;' : 'precision mediump float;') + FS;
function sh(ty, code) { var o = gl.createShader(ty); gl.shaderSource(o, code); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; }
var v = sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'), f = sh(gl.FRAGMENT_SHADER, src);
if (!v || !f) return null;
var pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
gl.useProgram(pr);
var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
var al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
return { cv: cv, gl: gl, R: gl.getUniformLocation(pr, 'R'), T: gl.getUniformLocation(pr, 'T'), K: gl.getUniformLocation(pr, 'K') };
}
drawCan(og) {
var gd = og.createLinearGradient(0, -22, 0, 26); gd.addColorStop(0, '#C9D6DC'); gd.addColorStop(1, '#6F8791');
og.strokeStyle = '#7F959F'; og.lineWidth = 6; og.lineCap = 'round';
og.beginPath(); og.arc(-4, -22, 20, Math.PI, 0); og.stroke();
og.lineWidth = 7; og.beginPath(); og.moveTo(26, 12); og.lineTo(78, -24); og.stroke();
og.fillStyle = '#5E727C'; og.beginPath(); og.ellipse(82, -26, 7, 5, -0.6, 0, 6.2832); og.fill();
og.fillStyle = gd; og.beginPath(); if (og.roundRect) og.roundRect(-34, -22, 68, 48, 8); else og.rect(-34, -22, 68, 48); og.fill();
og.fillStyle = '#E07438'; og.fillRect(-34, -2, 68, 8);
}
playSolo() {
if (this.state && this.state.mute) return;
var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
try {
var ac = this.ac || (this.ac = new AC()); if (ac.state === 'suspended' && ac.resume) ac.resume();
var now = ac.currentTime + 0.05, master = ac.createGain(); master.gain.value = 0.2;
var ws = ac.createWaveShaper(), n = 2048, cv = new Float32Array(n), k = 60;
for (var i = 0; i < n; i++) { var x = i * 2 / n - 1; cv[i] = (3 + k) * x * 20 * Math.PI / 180 / (Math.PI + k * Math.abs(x)); }
ws.curve = cv; ws.oversample = '4x';
var pre = ac.createGain(); pre.gain.value = 2.2;
var hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 90;
var pk = ac.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1400; pk.gain.value = 5; pk.Q.value = 1;
var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3800; lp.Q.value = 0.7;
var dl = ac.createDelay(); dl.delayTime.value = 0.14; var fb = ac.createGain(); fb.gain.value = 0.28; var wet = ac.createGain(); wet.gain.value = 0.25;
pre.connect(ws); ws.connect(hp); hp.connect(pk); pk.connect(lp); lp.connect(master); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(master); master.connect(ac.destination);
var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
var note = function (at, dur, m, bend, vib) {
for (var j = 0; j < 2; j++) {
var o = ac.createOscillator(), g = ac.createGain(), st = now + at, en = st + dur;
o.type = j ? 'square' : 'sawtooth'; o.detune.value = j ? 7 : 0;
o.frequency.setValueAtTime(hz(m), st);
if (bend) o.frequency.linearRampToValueAtTime(hz(bend), st + Math.min(0.12, dur * 0.4));
if (vib) { var lf = ac.createOscillator(), lg = ac.createGain(); lf.frequency.value = 6; lg.gain.value = hz(bend || m) * 0.018; lf.connect(lg); lg.connect(o.frequency); lf.start(st + 0.12); lf.stop(en + 0.05); }
g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(j ? 0.18 : 0.3, st + 0.008); g.gain.exponentialRampToValueAtTime(0.12, st + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, en + 0.06);
o.connect(g); g.connect(pre); o.start(st); o.stop(en + 0.08);
}
};
var chord = function (at, dur) { note(at, dur, 40); note(at, dur, 47); note(at, dur, 52); };
chord(0, 0.45);
[64, 67, 69, 71, 74, 76, 79].forEach(function (m, i) { note(0.5 + i * 0.085, 0.09, m); });
note(1.1, 0.5, 81, 83, true);
[79, 76, 74, 76, 79, 81, 79, 76].forEach(function (m, i) { note(1.65 + i * 0.075, 0.08, m); });
note(2.28, 0.7, 86, 88, true);
chord(3.05, 0.6);
setTimeout(function () { try { master.disconnect(); } catch (e) {} }, 4800);
} catch (e) {}
}
drawFire(el, k, t) {
if (!el || !el.getContext) return;
var r = el.getBoundingClientRect();
if (el._drawn && (r.width === 0 || r.bottom < -40 || r.top > (window.innerHeight || 2000) + 40)) return;
var W = el.width, H = el.height, g = el.getContext('2d'), fx = this.fx;
el._drawn = true;
if (!fx) {
if (k > 2.5) g.clearRect(0, 0, W, H); else { g.fillStyle = '#0B0806'; g.fillRect(0, 0, W, H); }
var gr = g.createRadialGradient(W / 2, H, 0, W / 2, H, H * 1.1);
gr.addColorStop(0, 'rgba(255,205,110,.95)'); gr.addColorStop(0.4, 'rgba(255,115,30,.6)'); gr.addColorStop(1, 'rgba(120,20,0,0)');
g.fillStyle = gr; g.fillRect(0, 0, W, H); return;
}
var s = Math.min(1, 512 / W, 256 / H), w = Math.max(1, Math.round(W * s)), h = Math.max(1, Math.round(H * s)), gl = fx.gl;
gl.viewport(0, 0, w, h); gl.uniform2f(fx.R, w, h); gl.uniform1f(fx.T, t % 600); gl.uniform1f(fx.K, k);
gl.drawArrays(gl.TRIANGLES, 0, 3);
if (k > 2.5) g.clearRect(0, 0, W, H);
g.drawImage(fx.cv, 0, 256 - h, w, h, 0, 0, W, H);
}
frame(ts) {
var t = ts / 1000;
var dt = Math.min(0.05, Math.max(0, t - (this.lastT || t))); this.lastT = t;
if (this.rig) {
var tx = this.hover ? this.px : Math.sin(t * 0.45) * 0.45;
var ty = this.hover ? this.py : Math.sin(t * 0.32) * 0.2;
this.rig.style.transform = 'rotateX(' + (6 - ty * 8).toFixed(2) + 'deg) rotateY(' + (-22 + tx * 20).toFixed(2) + 'deg)';
}
this.drawFire(this.fire, 0, t);
if (this.fire && this.fire.parentNode) { var fk = 0.75 + 0.25 * Math.sin(t * 7.3) * Math.sin(t * 2.9 + 1.3); this.fire.parentNode.style.boxShadow = '0 0 ' + Math.round(40 + 14 * fk) + 'px rgba(255,120,40,' + (0.38 + 0.18 * fk).toFixed(3) + '),inset 0 0 14px rgba(0,0,0,.9)'; }
this.drawFire(this.insF, 1, t + 3.1);
this.drawFire(this.chF, 1, t + 8.7);
this.drawFire(this.elF, 2, t + 5.3);
var cr = this.cac, mv = true;
if (this.ov) { var vr = this.ov.getBoundingClientRect(); mv = !(vr.width === 0 || vr.bottom < -60 || vr.top > (window.innerHeight || 2000) + 60); }
if (cr && mv) {
var hy = this.hype && t < this.hype ? 1 : 0, rm = this.reduce;
this.cph = (this.cph || 0) + (hy ? 7.8 : 4.2) * dt;
var ph = this.cph, hop = rm ? 0 : -Math.abs(Math.sin(ph)) * (hy ? 22 : 12), sway = rm ? 0 : Math.sin(ph * 0.5) * (hy ? 10 : 6);
var spin = 0; if (this.spinT && t < this.spinT + 1.1) { var kk = (t - this.spinT) / 1.1; spin = 360 * (1 - Math.pow(1 - kk, 3)); }
var yaw = (this.cyaw || 0) + (rm ? 0 : Math.sin(t * 0.5) * 22) + spin;
cr.style.transform = 'translate3d(0,' + hop.toFixed(1) + 'px,0) rotateY(' + yaw.toFixed(1) + 'deg) rotateZ(' + sway.toFixed(2) + 'deg)';
var amp = rm ? 0 : (hy ? 38 : 24), aR = -12 + Math.sin(ph) * amp, aL = 12 - Math.sin(ph) * amp;
if (this.armR) this.armR.style.transform = 'translate3d(36px,-5px,0) rotateZ(' + aR.toFixed(1) + 'deg)';
if (this.armL) this.armL.style.transform = 'translate3d(-36px,25px,0) rotateZ(' + aL.toFixed(1) + 'deg)';
var gs = (this.state && this.state.gs) || 0, wa = t - (this.waterT || -99);
if (gs === 0) this.mLock = false;
var tg = 1 + 0.12 * (wa > 1.3 ? gs : Math.max(0, gs - 1));
this.gcur = (this.gcur || 1) + (tg - (this.gcur || 1)) * 0.06;
var gx = 1 + (this.gcur - 1) * 0.45;
if (this.grow) this.grow.style.transform = 'translateY(111px) scale3d(' + gx.toFixed(3) + ',' + this.gcur.toFixed(3) + ',' + gx.toFixed(3) + ') translateY(-111px)';
if (gs >= 3 && !this.mLock && wa > 1.7) { this.mLock = true; this.moneyT = t; this.burst = false; }
if (this.moneyT && t - this.moneyT > 4.2) { this.moneyT = 0; this.setState({ gs: 0 }); }
this.cfs = (this.cfs || 1) + ((hy ? 1.6 : 1) - (this.cfs || 1)) * 0.08;
var bb = ' rotateY(' + (-yaw).toFixed(1) + 'deg) scale(' + this.cfs.toFixed(3) + ')';
if (this.cflame) this.cflame.style.transform = 'translate3d(0,' + (111 - 229 * this.gcur).toFixed(1) + 'px,0)' + bb;
if (this.hR) this.hR.style.transform = 'translate3d(36px,-58px,0) rotateZ(' + (-aR).toFixed(1) + 'deg)' + bb;
if (this.hL) this.hL.style.transform = 'translate3d(-36px,-46px,0) rotateZ(' + (-aL).toFixed(1) + 'deg)' + bb;
if (this.cshadow) this.cshadow.style.transform = 'translate3d(0,201px,0) rotateX(90deg) scale(' + (1 + hop / 80).toFixed(3) + ')';
var tf = t * (hy ? 1.6 : 1);
this.drawFire(this.cfire, 3, tf); this.drawFire(this.hfR, 3, tf + 2.3); this.drawFire(this.hfL, 3, tf + 4.9);
var oc = this.ov;
if (oc && oc.getContext) {
var og = oc.getContext('2d'); og.setTransform(2, 0, 0, 2, 0, 0); og.clearRect(0, 0, 460, 640);
var drops = this.drops || [], bills = this.bills || [];
if (wa >= 0 && wa < 1.8) {
var ang = wa < 0.35 ? wa / 0.35 * 0.62 : wa < 1.35 ? 0.62 + Math.sin(wa * 9) * 0.03 : 0.62 * Math.max(0, 1 - (wa - 1.35) / 0.35);
og.save(); og.globalAlpha = Math.max(0, Math.min(1, wa / 0.25, (1.8 - wa) / 0.3)); og.translate(105, 430); og.rotate(ang); this.drawCan(og); og.restore();
if (wa > 0.32 && wa < 1.35) { var ca = Math.cos(ang), sa = Math.sin(ang); for (var q = 0; q < 3; q++) drops.push({ x: 105 + 84 * ca + 26 * sa + (Math.random() - 0.5) * 6, y: 430 + 84 * sa - 26 * ca, vx: 0.5 + Math.random() * 0.7, vy: 0.5 + Math.random() }); }
}
var nd = []; og.fillStyle = 'rgba(130,195,255,.9)';
for (var d = 0; d < drops.length; d++) { var dp = drops[d]; dp.vy += 0.35; dp.x += dp.vx; dp.y += dp.vy; if (dp.y > 518) continue; og.beginPath(); og.ellipse(dp.x, dp.y, 1.6, 3.2, 0, 0, 6.2832); og.fill(); nd.push(dp); }
this.drops = nd;
if (this.moneyT && t - this.moneyT < 2.4) {
var top = 410 + (111 - 241 * this.gcur) * 0.99, nb = this.burst ? (Math.random() < 0.55 ? 1 : 0) : 36; this.burst = true;
for (var b = 0; b < nb; b++) bills.push({ x: 230 + (Math.random() - 0.5) * 60, y: top + Math.random() * 40, vx: (Math.random() - 0.5) * 6, vy: -2 - Math.random() * 3, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, ph: Math.random() * 6.28, coin: Math.random() < 0.25 });
}
var nbl = [];
for (var b2 = 0; b2 < bills.length; b2++) {
var mo = bills[b2]; mo.vy = Math.min(mo.vy + 0.17, 3.2); mo.vx *= 0.985; mo.x += mo.vx + Math.sin(t * 3 + mo.ph) * 0.7; mo.y += mo.vy; mo.r += mo.vr;
if (mo.y > 660) continue;
og.save(); og.translate(mo.x, mo.y); og.rotate(mo.r); var flp = 0.3 + 0.7 * Math.abs(Math.cos(t * 4 + mo.ph));
if (mo.coin) { og.scale(flp, 1); var cg = og.createRadialGradient(-2, -2, 0, 0, 0, 7); cg.addColorStop(0, '#FFF1B0'); cg.addColorStop(0.6, '#E8B53E'); cg.addColorStop(1, '#A87A1E'); og.fillStyle = cg; og.beginPath(); og.arc(0, 0, 7, 0, 6.2832); og.fill(); }
else { og.scale(1, flp); og.fillStyle = '#3F8F4E'; og.fillRect(-15, -7.5, 30, 15); og.strokeStyle = '#A8D9AC'; og.lineWidth = 1; og.strokeRect(-12, -5, 24, 10); og.fillStyle = '#E2F5DF'; og.font = 'bold 9px sans-serif'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.fillText('$', 0, 0.5); }
og.restore(); nbl.push(mo);
}
this.bills = nbl;
}
}
var e = this.emb;
if (e && e.getContext) {
var cw = e.clientWidth, ch = e.clientHeight;
if (e.width !== cw || e.height !== ch) { e.width = cw; e.height = ch; }
var ge = e.getContext('2d'); ge.clearRect(0, 0, cw, ch);
if (this.embers.length < 70 && Math.random() < 0.35) this.embers.push({ x: cw * (0.45 + Math.random() * 0.5), y: ch * (0.7 + Math.random() * 0.3), vy: -(0.3 + Math.random() * 0.7), s: 0.8 + Math.random() * 1.6, life: 1, ph: Math.random() * 6 });
var keep = [];
for (var k = 0; k < this.embers.length; k++) {
var m = this.embers[k]; m.y += m.vy; m.x += Math.sin(t * 1.5 + m.ph) * 0.35; m.life -= 0.0035;
if (m.life <= 0 || m.y < 0) continue;
ge.fillStyle = 'rgba(255,' + (120 + Math.round(60 * m.life)) + ',50,' + (0.75 * m.life).toFixed(3) + ')';
ge.beginPath(); ge.arc(m.x, m.y, m.s, 0, 6.2832); ge.fill(); keep.push(m);
}
this.embers = keep;
}
var dirty = !(this.state && this.state.clean), sc = this.smk, rc = this.rsm;
if (sc && sc.getContext) {
var gs = sc.getContext('2d'), W = sc.width, H = sc.height, cx = W / 2, topY = 160;
gs.clearRect(0, 0, W, H);
if (Math.random() < (dirty ? 0.35 : 0.7)) this.smoke.push({ x: cx + (Math.random() - 0.5) * 20, y: H - 10, vy: -(dirty ? 0.7 : 2.4) - Math.random() * 0.5, vx: 0, r: 7 + Math.random() * 5, life: 1 });
var nx = [];
for (var n = 0; n < this.smoke.length; n++) {
var q = this.smoke[n];
q.y += q.vy;
if (q.y < topY) { q.vx += (Math.random() - 0.5) * 0.25; q.r += 0.35; q.x += q.vx; }
else q.x = Math.max(cx - 22, Math.min(cx + 22, q.x + (Math.random() - 0.5) * (dirty ? 1 : 0.4)));
q.life -= dirty ? 0.0045 : 0.006; if (q.life <= 0 || q.y < -20) continue;
var col = dirty ? '125,114,104' : '150,146,140', c2 = gs.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
c2.addColorStop(0, 'rgba(' + col + ',' + (0.5 * q.life).toFixed(3) + ')'); c2.addColorStop(1, 'rgba(' + col + ',0)');
gs.fillStyle = c2; gs.beginPath(); gs.arc(q.x, q.y, q.r, 0, 6.2832); gs.fill(); nx.push(q);
}
this.smoke = nx;
}
if (rc && rc.getContext) {
var gr = rc.getContext('2d'), RW = rc.width;
gr.clearRect(0, 0, RW, rc.height);
if (dirty && Math.random() < 0.5) this.rsmoke.push({ x: 210 + (Math.random() - 0.5) * 50, y: 100, vx: -0.15 - Math.random() * 0.7, vy: -0.4 - Math.random() * 0.6, r: 6 + Math.random() * 5, life: 1 });
var rk = [];
for (var k = 0; k < this.rsmoke.length; k++) {
var p = this.rsmoke[k];
p.x += p.vx + (Math.random() - 0.5) * 0.5; p.y += p.vy;
if (p.y < 14) { p.y = 14; p.vy = 0; }
p.r = Math.min(p.r + 0.08, 34); p.life -= dirty ? 0.0028 : 0.02;
if (p.life <= 0 || p.x < -40) continue;
var c3 = gr.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
c3.addColorStop(0, 'rgba(72,64,58,' + (0.32 * p.life).toFixed(3) + ')'); c3.addColorStop(1, 'rgba(72,64,58,0)');
gr.fillStyle = c3; gr.beginPath(); gr.arc(p.x, p.y, p.r, 0, 6.2832); gr.fill(); rk.push(p);
}
this.rsmoke = rk;
}
}
renderVals() {
var self = this, dirty = !(this.state && this.state.clean);
var room = (this.state && this.state.room) || 0, heat = !(this.state && this.state.noHeat);
var on = function (b) { return b ? 'true' : 'false'; }, bg = function (b) { return b ? '#F4EFE7' : 'transparent'; }, fg = function (b) { return b ? '#161311' : '#F4EFE7'; };
var pick = function (n) { return function () { self.picked = true; self.setState({ room: n }); }; };
return {
camTf: 'translateY(6px) rotateX(-12deg) rotateY(' + (room === 1 ? -58 : room === 2 ? -18 : -26) + 'deg)',
efTf: room === 1 ? 'translate3d(-252px,-10px,-10px) rotateY(90deg)' : room === 2 ? 'translate3d(-120px,15px,-122px) rotateY(0deg)' : 'translate3d(0px,-5px,-122px) rotateY(0deg)',
livOp: room === 0 ? '1' : '0', bedOp: room === 1 ? '1' : '0', offOp: room === 2 ? '1' : '0',
r0On: on(room === 0), r0Bg: bg(room === 0), r0Fg: fg(room === 0), r1On: on(room === 1), r1Bg: bg(room === 1), r1Fg: fg(room === 1), r2On: on(room === 2), r2Bg: bg(room === 2), r2Fg: fg(room === 2),
h1On: on(heat), h1Bg: bg(heat), h1Fg: fg(heat), h0On: on(!heat), h0Bg: bg(!heat), h0Fg: fg(!heat),
heatOp: heat ? '1' : '0', heatLab: heat ? 'Flames + heat' : 'Flames only, no heat',
elecText: heat ? 'Flames and heat: the built-in heater warms the room on a cool night.' : 'Flames only: all the glow and none of the heat, even in July.',
pick0: pick(0), pick1: pick(1), pick2: pick(2),
heatOn: function () { self.setState({ noHeat: false }); }, heatOff: function () { self.setState({ noHeat: true }); },
setInsFire: function (el) { self.insF = el; },
setCac: function (el) { self.cac = el; }, setArmR: function (el) { self.armR = el; }, setArmL: function (el) { self.armL = el; }, setGrow: function (el) { self.grow = el; },
setCacFlame: function (el) { self.cflame = el; }, setCacFire: function (el) { self.cfire = el; }, setCacShadow: function (el) { self.cshadow = el; }, setCacOv: function (el) { self.ov = el; },
setHandR: function (el) { self.hR = el; }, setHandL: function (el) { self.hL = el; }, setHandFireR: function (el) { self.hfR = el; }, setHandFireL: function (el) { self.hfL = el; },
cacDown: function (ev) { self.cdrag = { x: ev.clientX, y0: self.cyaw || 0, moved: false }; },
cacMove: function (ev) { var d = self.cdrag; if (!d) return; var dx = ev.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; self.cyaw = d.y0 + dx * 0.8; if (self.reduce) self.frame(performance.now()); },
cacUp: function () { var d = self.cdrag; self.cdrag = null; if (d && !d.moved) { var n = performance.now() / 1000; self.hype = n + 3.6; self.spinT = n; self.playSolo(); } },
cacLeave: function () { self.cdrag = null; },
heatUp: function () { self.hype = performance.now() / 1000 + 3.6; self.playSolo(); },
spinHim: function () { self.spinT = performance.now() / 1000; },
waterHim: function () { var n = performance.now() / 1000, cur = (self.state && self.state.gs) || 0; if (n - (self.waterT || -99) < 1.8 || cur >= 3) return; self.waterT = n; self.setState({ gs: cur + 1 }); },
soundToggle: function () { self.setState({ mute: !(self.state && self.state.mute) }); },
sndOn: (this.state && this.state.mute) ? 'false' : 'true', sndLabel: (this.state && this.state.mute) ? 'Sound off' : 'Sound on',
cacText: ['Water Spikey three times and see what grows.', 'He\u2019s growing. Keep watering.', 'Almost there. One more drink.', 'Cha-ching! Spikey\u2019s fully grown, and it\u2019s raining money.'][(this.state && this.state.gs) || 0], setChimFire: function (el) { self.chF = el; }, setElecFire: function (el) { self.elF = el; },
flueBg: dirty ? 'linear-gradient(180deg,#2B221C,#1A1411 40%,#3A2B21 70%,#1A1411)' : 'repeating-linear-gradient(180deg,#CDBFAE 0 58px,#B5A694 58px 60px)',
cleanOn: dirty ? 'false' : 'true', dirtyOn: dirty ? 'true' : 'false',
cleanBg: dirty ? 'transparent' : '#F4EFE7', cleanFg: dirty ? '#F4EFE7' : '#161311', dirtyBg: dirty ? '#F4EFE7' : 'transparent', dirtyFg: dirty ? '#161311' : '#F4EFE7',
draftText: dirty ? 'Backdraft: creosote chokes the flue, the draft goes weak, and smoke spills into the room.' : 'After a sweep: a strong draft pulls smoke straight up and out.',
lab1: dirty ? 'Smoke spills into the room' : 'Room stays clear', lab2: dirty ? 'Creosote narrows the flue' : 'Clean flue liner', lab3: dirty ? 'Weak draft' : 'Strong draft',
fireOp: dirty ? '0.55' : '1', sootOp: dirty ? '1' : '0',
setSmoke: function (el) { self.smk = el; },
setRoom: function (el) { self.rsm = el; },
setClean: function () { self.setState({ clean: true }); },
setDirty: function () { self.setState({ clean: false }); },
setFire: function (el) { self.fire = el; },
setEmbers: function (el) { self.emb = el; },
setRig: function (el) { self.rig = el; },
onMove: function (ev) { var r = ev.currentTarget.getBoundingClientRect(); self.px = ((ev.clientX - r.left) / r.width - 0.5) * 2; self.py = ((ev.clientY - r.top) / r.height - 0.5) * 2; self.hover = true; if (self.reduce) self.frame(0); },
onLeave: function () { self.hover = false; },
wdCls: (this.state && this.state.wd) ? 'open' : '', toggleWd: function () { self.setState({ wd: !(self.state && self.state.wd) }); }
};
}
}

function mount() {
  var comp = new Component(), root = document;
  var binds = [], texts = [];
  root.querySelectorAll('*').forEach(function (el) {
    for (var i = 0; i < el.attributes.length; i++) {
      var a = el.attributes[i];
      if (a.name.indexOf('data-bind-') === 0) binds.push({ el: el, attr: a.name.slice(10), tpl: a.value });
    }
  });
  root.querySelectorAll('[data-text]').forEach(function (el) { texts.push({ el: el, name: el.getAttribute('data-text') }); });
  comp.__update = function () {
    var v = comp.renderVals();
    binds.forEach(function (b) {
      var s = b.tpl.replace(HOLE, function (m, n) { return v[n] == null ? '' : String(v[n]); });
      if (b.el.getAttribute(b.attr) !== s) b.el.setAttribute(b.attr, s);
    });
    texts.forEach(function (t) { var s = v[t.name] == null ? '' : String(v[t.name]); if (t.el.textContent !== s) t.el.textContent = s; });
  };
  var v0 = comp.renderVals();
  root.querySelectorAll('[data-ref]').forEach(function (el) { var f = v0[el.getAttribute('data-ref')]; if (typeof f === 'function') f(el); });
  root.querySelectorAll('[data-on]').forEach(function (el) {
    el.getAttribute('data-on').split(/\s+/).forEach(function (pair) {
      var p = pair.split(':'), evt = p[0], name = p[1];
      el.addEventListener(evt, function (e) { var f = comp.renderVals()[name]; if (typeof f === 'function') f(e); });
    });
  });
  comp.__update();
  if (comp.componentDidMount) comp.componentDidMount();
  window.addEventListener('pagehide', function () { if (comp.componentWillUnmount) comp.componentWillUnmount(); });
}

/* Live Google reviews: filled by the Netlify function when GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set.
   Until then the review cards stay hidden; the rating, star panel and Google links still show. */
function loadReviews() {
  var grid = document.querySelector('[data-reviews]');
  if (!grid || !window.fetch || location.protocol === 'file:') return;
  fetch('/.netlify/functions/reviews').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.configured) return;
    if (d.rating) { var r = document.querySelector('[data-rating]'); if (r) r.textContent = Number(d.rating).toFixed(1); }
    if (d.count) { var c = document.querySelector('[data-count]'); if (c) c.textContent = d.count + ' Google reviews'; }
    var cards = grid.children, list = (d.reviews || []).filter(function (x) { return x.text; });
    if (!list.length) return;
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i], rv = list[i];
      if (!rv) { card.hidden = true; continue; }
      var ps = card.querySelectorAll('p');
      ps[0].textContent = '\u201C' + (rv.text.length > 320 ? rv.text.slice(0, 317).trim() + '\u2026' : rv.text) + '\u201D';
      ps[0].style.color = '#E6DDD2';
      ps[1].textContent = '\u2605'.repeat(Math.round(rv.rating || 5)) + '  ' + rv.author + ' \u00B7 Google' + (rv.when ? ' \u00B7 ' + rv.when : '');
    }
    grid.hidden = false;
  }).catch(function () {});
}

/* Estimate form: send in the background so a failed submission never lands on an error page.
   Works with Netlify Forms (form detection must be enabled in Netlify). */
function wireForm() {
  var f = document.querySelector('form[name="estimate"]');
  if (!f || !window.fetch || !window.FormData) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = f.querySelector('button[type="submit"]') || f.querySelector('button'), msg = f.querySelector('[data-form-msg]'), label = btn ? btn.textContent : '';
    if (msg) msg.hidden = true;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
    fetch('/', { method: 'POST', body: new FormData(f) }).then(function (r) {
      if (!r.ok) throw new Error('status ' + r.status);
      location.href = '/thanks';
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = label; }
      if (msg) msg.hidden = false;
    });
  });
}

function start() { mount(); loadReviews(); wireForm(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
