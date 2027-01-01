(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,31287,e=>{"use strict";var t=e.i(43476),n=e.i(22016),r=e.i(71645);let i=(0,r.lazy)(()=>e.A(22170));class RobotBoundary extends r.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?null:this.props.children}}function a({scene:e,className:n}){return(0,t.jsx)(RobotBoundary,{children:(0,t.jsx)(r.Suspense,{fallback:(0,t.jsx)("div",{className:"w-full h-full flex items-center justify-center",children:(0,t.jsx)("span",{className:"size-6 animate-spin rounded-full border-2 border-zinc-500 border-t-transparent"})}),children:(0,t.jsx)(i,{scene:e,className:n})})})}var l=e.i(46932),o=e.i(91994),s=e.i(44230),c=e.i(47414),u=e.i(12381),f=e.i(30288);function d(e,t,n,r){if("function"==typeof e)return(0,f.f)(e);if(void 0!==n&&!Array.isArray(n)&&"function"!=typeof t){var i=e,a=t,l=n,o=r;let s=(0,c.f)(()=>Object.keys(l)),u=(0,c.f)(()=>({}));for(let e of s)u[e]=d(i,a,l[e],o);return u}let u="function"==typeof t?t:function(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],l=e[3+n],o=(0,s.f)(i,a,l);return t?o(r):o}(t,n,r),h=Array.isArray(e)?m(e,u):m([e],([e])=>u(e)),p=Array.isArray(e)?void 0:e.accelerate;if(p&&!p.isTransformed&&"function"!=typeof t&&Array.isArray(n)&&r?.clamp!==!1&&!r?.mixer){let e=r?.ease;h.accelerate={...p,times:[0,...t,1],keyframes:[n[0],...n,n[n.length-1]],isTransformed:!0,...e?{ease:Array.isArray(e)?[e[0],...e]:e}:{}}}return h}function m(e,t){let n=(0,c.f)(()=>[]);return(0,u.f)(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}var h=e.i(47163);function p({className:e,size:n=200,springOptions:i={bounce:0}}){let a=(0,r.useRef)(null),[s,c]=(0,r.useState)(!1),[u,f]=(0,r.useState)(null),m=(0,o.f)(0,i),v=(0,o.f)(0,i),g=d(m,e=>`${e-n/2}px`),x=d(v,e=>`${e-n/2}px`);(0,r.useEffect)(()=>{if(a.current){let e=a.current.parentElement;e&&(e.style.position="relative",e.style.overflow="hidden",f(e))}},[]);let b=(0,r.useCallback)(e=>{if(!u)return;let{left:t,top:n}=u.getBoundingClientRect();m.set(e.clientX-t),v.set(e.clientY-n)},[m,v,u]);return(0,r.useEffect)(()=>{if(u)return u.addEventListener("mousemove",b),u.addEventListener("mouseenter",()=>c(!0)),u.addEventListener("mouseleave",()=>c(!1)),()=>{u.removeEventListener("mousemove",b),u.removeEventListener("mouseenter",()=>c(!0)),u.removeEventListener("mouseleave",()=>c(!1))}},[u,b]),(0,t.jsx)(l.f.div,{ref:a,className:(0,h.f)("pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_80%)] blur-xl transition-opacity duration-200","from-zinc-50 via-zinc-100 to-zinc-200",s?"opacity-100":"opacity-0",e),style:{width:n,height:n,left:g,top:x}})}e.s(["Hero",0,function(){return(0,t.jsxs)("section",{className:"relative isolate overflow-hidden bg-[#0a0a0a] text-white",children:[(0,t.jsx)(p,{className:"-top-40 left-0 md:-top-20 md:left-60"}),(0,t.jsxs)("div",{className:"mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center px-6 md:min-h-[min(780px,calc(100svh-4rem))] md:grid-cols-2",children:[(0,t.jsxs)("div",{className:"relative z-10 pb-4 pt-16 md:py-24",children:[(0,t.jsxs)("p",{className:"mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400",children:[(0,t.jsx)("span",{className:"size-1.5 rounded-full bg-white"}),"AI solutions lab"]}),(0,t.jsx)("h1",{className:"bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text text-5xl font-bold leading-[1.05] tracking-tight text-transparent md:text-7xl",children:"AI that works like part of your team."}),(0,t.jsx)("p",{className:"mt-6 max-w-lg text-lg leading-relaxed text-neutral-300",children:"Saffron Labs pairs sharp creative thinking with the AI and software that make a growing business move. We find where it pays off, design the solution, and bring it to life."}),(0,t.jsxs)("div",{className:"mt-9 flex flex-wrap gap-3",children:[(0,t.jsx)(n.default,{href:"/contact",className:"inline-flex h-12 items-center rounded-xl bg-white px-6 font-semibold text-zinc-900 transition hover:bg-neutral-200",children:"Book a free consultation"}),(0,t.jsx)(n.default,{href:"/solutions",className:"inline-flex h-12 items-center rounded-xl border border-white/20 px-6 font-semibold text-white transition hover:bg-white/10",children:"See what we build"})]})]}),(0,t.jsx)("div",{className:"relative h-[420px] md:h-[680px]",children:(0,t.jsx)(a,{scene:"https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode",className:"h-full w-full"})})]})]})}],31287)},74700,e=>{"use strict";var t=e.i(43476),n=e.i(71645),r=e.i(46932),i=e.i(83411),a=e.i(12381);function l(e,...t){let n=e.length;return(0,a.f)(t.filter(i.f),function(){let r="";for(let a=0;a<n;a++){r+=e[a];let n=t[a];n&&(r+=(0,i.f)(n)?n.get():n)}return r})}var o=e.i(35382),s=e.i(47163);function c({mouseX:e,mouseY:n,randomString:i}){let a=l`radial-gradient(250px at ${e}px ${n}px, white, transparent)`,o={maskImage:a,WebkitMaskImage:a};return(0,t.jsxs)("div",{className:"pointer-events-none",children:[(0,t.jsx)("div",{className:"absolute inset-0 rounded-2xl  [mask-image:linear-gradient(white,transparent)] group-hover/card:opacity-50"}),(0,t.jsx)(r.f.div,{className:"absolute inset-0 rounded-2xl bg-gradient-to-r from-zinc-200 to-zinc-500 opacity-0  group-hover/card:opacity-100 backdrop-blur-xl transition duration-500",style:o}),(0,t.jsx)(r.f.div,{className:"absolute inset-0 rounded-2xl opacity-0 mix-blend-overlay  group-hover/card:opacity-100",style:o,children:(0,t.jsx)("p",{className:"absolute inset-x-0 text-xs h-full break-words whitespace-pre-wrap text-white font-mono font-bold transition duration-500",children:i})})]})}let u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",f=e=>{let t="";for(let n=0;n<e;n++)t+=u.charAt(Math.floor(Math.random()*u.length));return t};e.s(["EvervaultCard",0,({text:e,className:r,textClassName:i="text-2xl"})=>{let a=(0,o.f)(0),l=(0,o.f)(0),[u,d]=(0,n.useState)("");return(0,n.useEffect)(()=>{d(f(1500))},[]),(0,t.jsx)("div",{className:(0,s.f)("p-0.5  bg-transparent aspect-square  flex items-center justify-center w-full h-full relative",r),children:(0,t.jsxs)("div",{onMouseMove:function({currentTarget:e,clientX:t,clientY:n}){let{left:r,top:i}=e.getBoundingClientRect();a.set(t-r),l.set(n-i),d(f(1500))},className:"group/card rounded-3xl w-full relative overflow-hidden bg-transparent flex items-center justify-center h-full",children:[(0,t.jsx)(c,{mouseX:a,mouseY:l,randomString:u}),(0,t.jsx)("div",{className:"relative z-10 flex items-center justify-center",children:(0,t.jsxs)("div",{className:(0,s.f)("relative h-44 w-44 rounded-full flex items-center justify-center text-white font-bold",i),children:[(0,t.jsx)("div",{className:"absolute w-full h-full bg-white/[0.8] dark:bg-black/[0.8] blur-sm rounded-full"}),(0,t.jsx)("span",{className:"dark:text-white text-black z-20",children:e})]})})]})})}],74700)},4814,e=>{"use strict";var t=e.i(47167),n=e.i(43476),r=e.i(71645),i=e.i(47163);let a=["#7C6AF7","#7DD3C7","#E8B4D4"];function l(e="auto"){if("dark"===e)return!0;if("light"===e||"u"<typeof document)return!1;let t=document.documentElement;if(t.classList.contains("dark"))return!0;if(t.classList.contains("light"))return!1;let n=t.getAttribute("data-theme");return"dark"===n||"light"!==n&&window.matchMedia("(prefers-color-scheme: dark)").matches}function o(e){if("u"<typeof document)return()=>{};let t=new MutationObserver(e);t.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]});let n=window.matchMedia("(prefers-color-scheme: dark)");return n.addEventListener("change",e),()=>{t.disconnect(),n.removeEventListener("change",e)}}let s=`
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`,c=`
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_speed;
uniform vec2 u_look;
uniform float u_blink;
uniform float u_mode;
uniform vec3 u_body;
uniform vec3 u_eye;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

vec3 orient(vec3 p, vec2 look) {
  float yaw = look.x * 0.92;
  float pitch = -look.y * 0.78;
  float cy = cos(yaw);
  float sy = sin(yaw);
  float cp = cos(pitch);
  float sp = sin(pitch);
  vec3 q = vec3(p.x, p.y * cp - p.z * sp, p.y * sp + p.z * cp);
  return vec3(q.x * cy + q.z * sy, q.y, -q.x * sy + q.z * cy);
}

float eyeMask(vec3 n, vec3 e, vec3 right, vec3 up, float halfH, float rad) {
  float facing = dot(n, e);
  float x = dot(n, right) - dot(e, right);
  float y = dot(n, up) - dot(e, up);
  y -= clamp(y, -halfH, halfH);
  float d = length(vec2(x, y)) - rad;
  float fill = 1.0 - smoothstep(-0.01, 0.01, d);
  return fill * smoothstep(0.12, 0.32, facing);
}

vec3 wash(vec3 n, float t) {
  vec2 q = n.xy * 2.2 + n.z * 0.85;
  vec2 w1 = vec2(
    fbm(q * 1.4 + vec2(t * 0.22, t * 0.18)),
    fbm(q * 1.4 + vec2(-t * 0.16, t * 0.24) + 4.1)
  );
  q += (w1 - 0.5) * 0.72;
  float f = fbm(q * 2.1 + vec2(0.0, t * 0.12));
  float g = fbm(q * 4.6 - vec2(t * 0.2, 0.0));
  vec3 col = mix(u_c1, u_c2, smoothstep(0.28, 0.72, f));
  return mix(col, u_c3, pow(smoothstep(0.42, 0.9, g), 1.4));
}

void main() {
  vec2 uv = (gl_FragCoord.xy / u_resolution.xy) * 2.0 - 1.0;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  uv.x *= aspect;

  float radius = 0.94;
  vec2 p = uv / radius;
  float r2 = dot(p, p);
  float edge = 1.0 - smoothstep(0.985, 1.012, sqrt(max(r2, 0.0)));
  if (edge <= 0.001) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float z = sqrt(max(1.0 - r2, 0.0));
  vec3 n = normalize(vec3(p, z));

  vec2 look = u_look;
  float lm = length(look);
  if (lm > 1.0) look /= lm;

  vec3 right = orient(vec3(1.0, 0.0, 0.0), look);
  vec3 up = orient(vec3(0.0, 1.0, 0.0), look);
  vec3 eL = orient(normalize(vec3(-0.32, 0.08, 1.0)), look);
  vec3 eR = orient(normalize(vec3(0.32, 0.08, 1.0)), look);

  float halfH = mix(0.128, 0.012, u_blink);
  float rad = mix(0.054, 0.062, u_blink);
  float eyes = max(
    eyeMask(n, eL, right, up, halfH, rad),
    eyeMask(n, eR, right, up, halfH, rad)
  );

  vec3 body = u_mode > 0.5 ? wash(n, u_time * u_speed) : u_body;
  vec3 col = mix(body, u_eye, clamp(eyes, 0.0, 1.0));

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), edge);
}
`;function u(){return void 0!==t.default&&!1}function f(e){let t=e.replace("#","").trim(),n=Number.parseInt(3===t.length?t.split("").map(e=>e+e).join(""):t.padEnd(6,"0").slice(0,6),16);return Number.isNaN(n)?[.96,.96,.96]:[(n>>16&255)/255,(n>>8&255)/255,(255&n)/255]}function d(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))?r:(u()&&console.warn("LiveOrb: shader failed to compile\n",e.getShaderInfoLog(r)),e.deleteShader(r),null):null}function m(e,t,n,r,i=!1){let l="#F4F4F5",o="#09090B",s=0,c=a,u=e??(i?"white":"black");return"black"===u?(l="#18181B",o="#F4F4F5"):"webgl"===u?(l=(c=r&&r.length>0?r:a)[1]??a[1],o="#0C0C10",s=1):"custom"===u&&(l=t??"#7C5CFF",o=n??"#FAFAFA"),{body:l,eye:o,mode:s,palette:c}}let h={x:0,y:.08};e.s(["LiveOrb",0,function({className:e,size:t=280,variant:p,color:v,eyeColor:g,colors:x,interactive:b=!0,blink:y=!0,theme:w="auto"}){let k=(0,r.useRef)(null),_=(0,r.useRef)(null),[j,A]=(0,r.useState)(!1),[L,E]=(0,r.useState)(!1);(0,r.useEffect)(()=>{let e=()=>E(l(w));return e(),o(e)},[w]),(0,r.useEffect)(()=>{let e=k.current;if(e)return _.current=function(e,t={}){let n={interactive:!0,blink:!0,...t},r=l(n.theme),i={x:0,y:.08},p={x:0,y:.08},v={x:0,y:.08},g=e.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!g)return null;let x=null,b=null,y=null,w=null,k=null,_=null,j=null,A=null,L=null,E=null,N=null,M=null,S=null,C=null,F=null,z=()=>{if(x=d(g,g.VERTEX_SHADER,s),b=d(g,g.FRAGMENT_SHADER,c),!x||!b)return!1;let t=g.createProgram();if(!t)return!1;if(y=t,g.attachShader(t,x),g.attachShader(t,b),g.linkProgram(t),!g.getProgramParameter(t,g.LINK_STATUS))return u()&&console.warn("LiveOrb: program failed to link\n",g.getProgramInfoLog(t)),!1;g.useProgram(t),w=g.createBuffer(),g.bindBuffer(g.ARRAY_BUFFER,w),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),g.STATIC_DRAW);let n=g.getAttribLocation(t,"a_position");return g.enableVertexAttribArray(n),g.vertexAttribPointer(n,2,g.FLOAT,!1,0,0),k=g.getUniformLocation(t,"u_resolution"),_=g.getUniformLocation(t,"u_time"),j=g.getUniformLocation(t,"u_speed"),A=g.getUniformLocation(t,"u_look"),L=g.getUniformLocation(t,"u_blink"),E=g.getUniformLocation(t,"u_mode"),N=g.getUniformLocation(t,"u_body"),M=g.getUniformLocation(t,"u_eye"),S=g.getUniformLocation(t,"u_c1"),C=g.getUniformLocation(t,"u_c2"),F=g.getUniformLocation(t,"u_c3"),g.enable(g.BLEND),g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA),g.viewport(0,0,e.width,e.height),!0};if(!z())return null;n.onHasGl?.(!0);let R=0,q=!1,U=!1,H=!0,B=0,O=0,P=1800+2400*Math.random(),T=-1e4,I=600+900*Math.random(),D=-1/0,G=()=>{let t=e.parentElement;if(!t)return!1;let n=Math.min(window.devicePixelRatio||1,2),r=t.clientWidth,i=t.clientHeight;if(r<=0||i<=0)return!1;let a=Math.max(1,Math.floor(r*n)),l=Math.max(1,Math.floor(i*n));return e.style.width=`${r}px`,e.style.height=`${i}px`,(a!==e.width||l!==e.height)&&(e.width=a,e.height=l,g.viewport(0,0,e.width,e.height),!0)},$=window.matchMedia("(prefers-reduced-motion: reduce)");function W(){R||q||U||(B=performance.now(),R=requestAnimationFrame(X))}let Y=t=>{if(!n.interactive)return;let r=e.parentElement;if(!r)return;let i=r.getBoundingClientRect();if(i.width<=0||i.height<=0)return;let a=(t.clientX-(i.left+i.width/2))/(i.width/2),l=(i.top+i.height/2-t.clientY)/(i.height/2);p.x=Math.min(1,Math.max(-1,a)),p.y=Math.min(1,Math.max(-1,l)),D=performance.now(),H&&W()};window.addEventListener("pointermove",Y,{passive:!0});let X=t=>{if(R=0,U)return;let l=Math.min(50,Math.max(0,t-B));B=t;let o=H&&!$.matches&&"hidden"!==document.visibilityState;o&&(O+=l);let s=$.matches,c=m(n.variant,n.color,n.eyeColor,n.colors,r),u=O/1e3,d=n.interactive&&t-D<3e3;if(!d&&o&&O>=I){let e=.3>Math.random();v.x=e?0:(2*Math.random()-1)*.8,v.y=e?.08:(2*Math.random()-1)*.5,I=O+900+2100*Math.random()}let x=d?p:s?h:v,b=o?d?.16:.1:1;i.x+=(x.x-i.x)*b,i.y+=(x.y-i.y)*b,!s&&n.blink&&O>=P&&(T=O,P=O+2200+3800*Math.random());let y=(O-T)/1e3,w=0;!s&&n.blink&&(y<.055?w=y/.055:y<.1?w=1:y<.18&&(w=1-(y-.1)/.08));let z=f(c.body),G=f(c.eye),W=[0,1,2].map(e=>f(c.palette[e%c.palette.length]??a[e]));g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),g.uniform2f(k,e.width,e.height),g.uniform1f(_,s?0:u),g.uniform1f(j,.55*!s),g.uniform2f(A,i.x,i.y),g.uniform1f(L,w),g.uniform1f(E,c.mode),g.uniform3f(N,z[0],z[1],z[2]),g.uniform3f(M,G[0],G[1],G[2]),g.uniform3f(S,W[0][0],W[0][1],W[0][2]),g.uniform3f(C,W[1][0],W[1][1],W[1][2]),g.uniform3f(F,W[2][0],W[2][1],W[2][2]),g.drawArrays(g.TRIANGLES,0,6),o&&!q&&(R=requestAnimationFrame(X))},K=new ResizeObserver(()=>{G()&&(q||U||(cancelAnimationFrame(R),R=0,X(B=performance.now())))});e.parentElement&&K.observe(e.parentElement);let V=new IntersectionObserver(([e])=>{H=e?.isIntersecting??!0,W()});V.observe(e);let J=()=>W();document.addEventListener("visibilitychange",J);let Z=()=>W();$.addEventListener("change",Z);let Q=o(()=>{let e=l(n.theme);e!==r&&(r=e,W())}),ee=t=>{t.preventDefault(),U=!0,cancelAnimationFrame(R),R=0,e.style.visibility="hidden",n.onHasGl?.(!1)},et=()=>{q||z()&&(U=!1,e.style.visibility="",n.onHasGl?.(!0),W())};return e.addEventListener("webglcontextlost",ee),e.addEventListener("webglcontextrestored",et),G(),W(),{setOptions(e){r=l((n={...n,...e}).theme),W()},destroy(){q=!0,cancelAnimationFrame(R),R=0,K.disconnect(),V.disconnect(),document.removeEventListener("visibilitychange",J),$.removeEventListener("change",Z),Q(),window.removeEventListener("pointermove",Y),e.removeEventListener("webglcontextlost",ee),e.removeEventListener("webglcontextrestored",et),U&&(e.style.visibility=""),n.onHasGl?.(!1),g.deleteProgram(y),g.deleteShader(x),g.deleteShader(b),g.deleteBuffer(w);let t=g.getExtension("WEBGL_lose_context");queueMicrotask(()=>{e.isConnected||g.isContextLost()||t?.loseContext()})}}}(e,{variant:p,color:v,eyeColor:g,colors:x,interactive:b,blink:y,theme:w,onHasGl:A}),()=>{_.current?.destroy(),_.current=null}},[]),(0,r.useEffect)(()=>{_.current?.setOptions({variant:p,color:v,eyeColor:g,colors:x,interactive:b,blink:y,theme:w,onHasGl:A})},[p,v,g,x,b,y,w]);let N=m(p,v,g,x,L);return(0,n.jsxs)("div",{"data-slot":"live-orb",role:"img","aria-label":"Orb character",className:(0,i.f)("relative shrink-0",e),style:{width:t,height:t},children:[j?null:(0,n.jsxs)("div",{"aria-hidden":!0,className:"absolute inset-[2%] overflow-hidden rounded-full",style:function(e){if(1===e.mode){let t=e.palette[0]??a[0],n=e.palette[1]??a[1],r=e.palette[2]??a[2];return{backgroundImage:`linear-gradient(135deg, ${t}, ${n}, ${r})`}}return{backgroundColor:e.body}}(N),children:[(0,n.jsx)("span",{className:"absolute rounded-full",style:{backgroundColor:N.eye,width:"13%",height:"28%",left:"31%",top:"34%"}}),(0,n.jsx)("span",{className:"absolute rounded-full",style:{backgroundColor:N.eye,width:"13%",height:"28%",left:"56%",top:"34%"}})]}),(0,n.jsx)("canvas",{ref:k,className:"absolute inset-0 size-full"})]})}])},22170,e=>{e.v(t=>Promise.all(["static/chunks/2b_482u3ei61e.js","static/chunks/02xbzbexc6p-3.js","static/chunks/1dmvpg_vf9zjh.js","static/chunks/1pq214l_o-s4b.js","static/chunks/35ky_ky2b-2ek.js","static/chunks/128qp9t4xs0u1.js","static/chunks/0tie-5d0q0gci.js","static/chunks/3k9l6wpxuszd4.js","static/chunks/2rzpn3tphuoa8.js"].map(t=>e.l(t))).then(()=>t(26502)))}]);