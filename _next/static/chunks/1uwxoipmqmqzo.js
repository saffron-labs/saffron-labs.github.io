(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,31287,e=>{"use strict";var t=e.i(43476),n=e.i(22016),i=e.i(71645);let r=(0,i.lazy)(()=>e.A(22170));function o({scene:e,className:n}){return(0,t.jsx)(i.Suspense,{fallback:(0,t.jsx)("div",{className:"w-full h-full flex items-center justify-center",children:(0,t.jsx)("span",{className:"size-6 animate-spin rounded-full border-2 border-zinc-500 border-t-transparent"})}),children:(0,t.jsx)(r,{scene:e,className:n})})}var a=e.i(46932),l=e.i(91994),s=e.i(95420),c=e.i(47163);function u({className:e,size:n=200,springOptions:r={bounce:0}}){let o=(0,i.useRef)(null),[d,f]=(0,i.useState)(!1),[m,h]=(0,i.useState)(null),v=(0,l.f)(0,r),p=(0,l.f)(0,r),g=(0,s.f)(v,e=>`${e-n/2}px`),x=(0,s.f)(p,e=>`${e-n/2}px`);(0,i.useEffect)(()=>{if(o.current){let e=o.current.parentElement;e&&(e.style.position="relative",e.style.overflow="hidden",h(e))}},[]);let b=(0,i.useCallback)(e=>{if(!m)return;let{left:t,top:n}=m.getBoundingClientRect();v.set(e.clientX-t),p.set(e.clientY-n)},[v,p,m]);return(0,i.useEffect)(()=>{if(m)return m.addEventListener("mousemove",b),m.addEventListener("mouseenter",()=>f(!0)),m.addEventListener("mouseleave",()=>f(!1)),()=>{m.removeEventListener("mousemove",b),m.removeEventListener("mouseenter",()=>f(!0)),m.removeEventListener("mouseleave",()=>f(!1))}},[m,b]),(0,t.jsx)(a.f.div,{ref:o,className:(0,c.f)("pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_80%)] blur-xl transition-opacity duration-200","from-zinc-50 via-zinc-100 to-zinc-200",d?"opacity-100":"opacity-0",e),style:{width:n,height:n,left:g,top:x}})}e.s(["Hero",0,function(){return(0,t.jsxs)("section",{className:"relative isolate overflow-hidden bg-[#0a0a0a] text-white",children:[(0,t.jsx)(u,{className:"-top-40 left-0 md:-top-20 md:left-60"}),(0,t.jsxs)("div",{className:"mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center px-6 md:min-h-[min(780px,calc(100svh-4rem))] md:grid-cols-2",children:[(0,t.jsxs)("div",{className:"relative z-10 pb-4 pt-16 md:py-24",children:[(0,t.jsxs)("p",{className:"mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400",children:[(0,t.jsx)("span",{className:"size-1.5 rounded-full bg-white"}),"AI solutions lab"]}),(0,t.jsx)("h1",{className:"bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text text-5xl font-bold leading-[1.05] tracking-tight text-transparent md:text-7xl",children:"AI that works like part of your team."}),(0,t.jsx)("p",{className:"mt-6 max-w-lg text-lg leading-relaxed text-neutral-300",children:"Saffron Labs pairs sharp creative thinking with the AI and software that make a growing business move. We find where it pays off, design the solution, and bring it to life."}),(0,t.jsxs)("div",{className:"mt-9 flex flex-wrap gap-3",children:[(0,t.jsx)(n.default,{href:"/contact",className:"inline-flex h-12 items-center rounded-xl bg-white px-6 font-semibold text-zinc-900 transition hover:bg-neutral-200",children:"Book a free consultation"}),(0,t.jsx)(n.default,{href:"/solutions",className:"inline-flex h-12 items-center rounded-xl border border-white/20 px-6 font-semibold text-white transition hover:bg-white/10",children:"See what we build"})]})]}),(0,t.jsx)("div",{className:"relative h-[420px] md:h-[680px]",children:(0,t.jsx)(o,{scene:"https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode",className:"h-full w-full"})})]})]})}],31287)},4814,e=>{"use strict";var t=e.i(47167),n=e.i(43476),i=e.i(71645),r=e.i(47163);let o=["#7C6AF7","#7DD3C7","#E8B4D4"];function a(e="auto"){if("dark"===e)return!0;if("light"===e||"u"<typeof document)return!1;let t=document.documentElement;if(t.classList.contains("dark"))return!0;if(t.classList.contains("light"))return!1;let n=t.getAttribute("data-theme");return"dark"===n||"light"!==n&&window.matchMedia("(prefers-color-scheme: dark)").matches}function l(e){if("u"<typeof document)return()=>{};let t=new MutationObserver(e);t.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]});let n=window.matchMedia("(prefers-color-scheme: dark)");return n.addEventListener("change",e),()=>{t.disconnect(),n.removeEventListener("change",e)}}let s=`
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
`;function u(){return void 0!==t.default&&!1}function d(e){let t=e.replace("#","").trim(),n=Number.parseInt(3===t.length?t.split("").map(e=>e+e).join(""):t.padEnd(6,"0").slice(0,6),16);return Number.isNaN(n)?[.96,.96,.96]:[(n>>16&255)/255,(n>>8&255)/255,(255&n)/255]}function f(e,t,n){let i=e.createShader(t);return i?(e.shaderSource(i,n),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(u()&&console.warn("LiveOrb: shader failed to compile\n",e.getShaderInfoLog(i)),e.deleteShader(i),null):null}function m(e,t,n,i,r=!1){let a="#F4F4F5",l="#09090B",s=0,c=o,u=e??(r?"white":"black");return"black"===u?(a="#18181B",l="#F4F4F5"):"webgl"===u?(a=(c=i&&i.length>0?i:o)[1]??o[1],l="#0C0C10",s=1):"custom"===u&&(a=t??"#7C5CFF",l=n??"#FAFAFA"),{body:a,eye:l,mode:s,palette:c}}let h={x:0,y:.08};e.s(["LiveOrb",0,function({className:e,size:t=280,variant:v,color:p,eyeColor:g,colors:x,interactive:b=!0,blink:y=!0,theme:w="auto"}){let _=(0,i.useRef)(null),k=(0,i.useRef)(null),[L,E]=(0,i.useState)(!1),[A,j]=(0,i.useState)(!1);(0,i.useEffect)(()=>{let e=()=>j(a(w));return e(),l(e)},[w]),(0,i.useEffect)(()=>{let e=_.current;if(e)return k.current=function(e,t={}){let n={interactive:!0,blink:!0,...t},i=a(n.theme),r={x:0,y:.08},v={x:0,y:.08},p={x:0,y:.08},g=e.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!g)return null;let x=null,b=null,y=null,w=null,_=null,k=null,L=null,E=null,A=null,j=null,N=null,F=null,M=null,S=null,C=null,R=()=>{if(x=f(g,g.VERTEX_SHADER,s),b=f(g,g.FRAGMENT_SHADER,c),!x||!b)return!1;let t=g.createProgram();if(!t)return!1;if(y=t,g.attachShader(t,x),g.attachShader(t,b),g.linkProgram(t),!g.getProgramParameter(t,g.LINK_STATUS))return u()&&console.warn("LiveOrb: program failed to link\n",g.getProgramInfoLog(t)),!1;g.useProgram(t),w=g.createBuffer(),g.bindBuffer(g.ARRAY_BUFFER,w),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),g.STATIC_DRAW);let n=g.getAttribLocation(t,"a_position");return g.enableVertexAttribArray(n),g.vertexAttribPointer(n,2,g.FLOAT,!1,0,0),_=g.getUniformLocation(t,"u_resolution"),k=g.getUniformLocation(t,"u_time"),L=g.getUniformLocation(t,"u_speed"),E=g.getUniformLocation(t,"u_look"),A=g.getUniformLocation(t,"u_blink"),j=g.getUniformLocation(t,"u_mode"),N=g.getUniformLocation(t,"u_body"),F=g.getUniformLocation(t,"u_eye"),M=g.getUniformLocation(t,"u_c1"),S=g.getUniformLocation(t,"u_c2"),C=g.getUniformLocation(t,"u_c3"),g.enable(g.BLEND),g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA),g.viewport(0,0,e.width,e.height),!0};if(!R())return null;n.onHasGl?.(!0);let z=0,q=!1,U=!1,H=!0,P=0,B=0,O=1800+2400*Math.random(),I=-1e4,T=600+900*Math.random(),D=-1/0,G=()=>{let t=e.parentElement;if(!t)return!1;let n=Math.min(window.devicePixelRatio||1,2),i=t.clientWidth,r=t.clientHeight;if(i<=0||r<=0)return!1;let o=Math.max(1,Math.floor(i*n)),a=Math.max(1,Math.floor(r*n));return e.style.width=`${i}px`,e.style.height=`${r}px`,(o!==e.width||a!==e.height)&&(e.width=o,e.height=a,g.viewport(0,0,e.width,e.height),!0)},$=window.matchMedia("(prefers-reduced-motion: reduce)");function W(){z||q||U||(P=performance.now(),z=requestAnimationFrame(K))}let Y=t=>{if(!n.interactive)return;let i=e.parentElement;if(!i)return;let r=i.getBoundingClientRect();if(r.width<=0||r.height<=0)return;let o=(t.clientX-(r.left+r.width/2))/(r.width/2),a=(r.top+r.height/2-t.clientY)/(r.height/2);v.x=Math.min(1,Math.max(-1,o)),v.y=Math.min(1,Math.max(-1,a)),D=performance.now(),H&&W()};window.addEventListener("pointermove",Y,{passive:!0});let K=t=>{if(z=0,U)return;let a=Math.min(50,Math.max(0,t-P));P=t;let l=H&&!$.matches&&"hidden"!==document.visibilityState;l&&(B+=a);let s=$.matches,c=m(n.variant,n.color,n.eyeColor,n.colors,i),u=B/1e3,f=n.interactive&&t-D<3e3;if(!f&&l&&B>=T){let e=.3>Math.random();p.x=e?0:(2*Math.random()-1)*.8,p.y=e?.08:(2*Math.random()-1)*.5,T=B+900+2100*Math.random()}let x=f?v:s?h:p,b=l?f?.16:.1:1;r.x+=(x.x-r.x)*b,r.y+=(x.y-r.y)*b,!s&&n.blink&&B>=O&&(I=B,O=B+2200+3800*Math.random());let y=(B-I)/1e3,w=0;!s&&n.blink&&(y<.055?w=y/.055:y<.1?w=1:y<.18&&(w=1-(y-.1)/.08));let R=d(c.body),G=d(c.eye),W=[0,1,2].map(e=>d(c.palette[e%c.palette.length]??o[e]));g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),g.uniform2f(_,e.width,e.height),g.uniform1f(k,s?0:u),g.uniform1f(L,.55*!s),g.uniform2f(E,r.x,r.y),g.uniform1f(A,w),g.uniform1f(j,c.mode),g.uniform3f(N,R[0],R[1],R[2]),g.uniform3f(F,G[0],G[1],G[2]),g.uniform3f(M,W[0][0],W[0][1],W[0][2]),g.uniform3f(S,W[1][0],W[1][1],W[1][2]),g.uniform3f(C,W[2][0],W[2][1],W[2][2]),g.drawArrays(g.TRIANGLES,0,6),l&&!q&&(z=requestAnimationFrame(K))},X=new ResizeObserver(()=>{G()&&(q||U||(cancelAnimationFrame(z),z=0,K(P=performance.now())))});e.parentElement&&X.observe(e.parentElement);let V=new IntersectionObserver(([e])=>{H=e?.isIntersecting??!0,W()});V.observe(e);let J=()=>W();document.addEventListener("visibilitychange",J);let Z=()=>W();$.addEventListener("change",Z);let Q=l(()=>{let e=a(n.theme);e!==i&&(i=e,W())}),ee=t=>{t.preventDefault(),U=!0,cancelAnimationFrame(z),z=0,e.style.visibility="hidden",n.onHasGl?.(!1)},et=()=>{q||R()&&(U=!1,e.style.visibility="",n.onHasGl?.(!0),W())};return e.addEventListener("webglcontextlost",ee),e.addEventListener("webglcontextrestored",et),G(),W(),{setOptions(e){i=a((n={...n,...e}).theme),W()},destroy(){q=!0,cancelAnimationFrame(z),z=0,X.disconnect(),V.disconnect(),document.removeEventListener("visibilitychange",J),$.removeEventListener("change",Z),Q(),window.removeEventListener("pointermove",Y),e.removeEventListener("webglcontextlost",ee),e.removeEventListener("webglcontextrestored",et),U&&(e.style.visibility=""),n.onHasGl?.(!1),g.deleteProgram(y),g.deleteShader(x),g.deleteShader(b),g.deleteBuffer(w);let t=g.getExtension("WEBGL_lose_context");queueMicrotask(()=>{e.isConnected||g.isContextLost()||t?.loseContext()})}}}(e,{variant:v,color:p,eyeColor:g,colors:x,interactive:b,blink:y,theme:w,onHasGl:E}),()=>{k.current?.destroy(),k.current=null}},[]),(0,i.useEffect)(()=>{k.current?.setOptions({variant:v,color:p,eyeColor:g,colors:x,interactive:b,blink:y,theme:w,onHasGl:E})},[v,p,g,x,b,y,w]);let N=m(v,p,g,x,A);return(0,n.jsxs)("div",{"data-slot":"live-orb",role:"img","aria-label":"Orb character",className:(0,r.f)("relative shrink-0",e),style:{width:t,height:t},children:[L?null:(0,n.jsxs)("div",{"aria-hidden":!0,className:"absolute inset-[2%] overflow-hidden rounded-full",style:function(e){if(1===e.mode){let t=e.palette[0]??o[0],n=e.palette[1]??o[1],i=e.palette[2]??o[2];return{backgroundImage:`linear-gradient(135deg, ${t}, ${n}, ${i})`}}return{backgroundColor:e.body}}(N),children:[(0,n.jsx)("span",{className:"absolute rounded-full",style:{backgroundColor:N.eye,width:"13%",height:"28%",left:"31%",top:"34%"}}),(0,n.jsx)("span",{className:"absolute rounded-full",style:{backgroundColor:N.eye,width:"13%",height:"28%",left:"56%",top:"34%"}})]}),(0,n.jsx)("canvas",{ref:_,className:"absolute inset-0 size-full"})]})}])},22170,e=>{e.v(t=>Promise.all(["static/chunks/2b_482u3ei61e.js","static/chunks/02xbzbexc6p-3.js","static/chunks/1dmvpg_vf9zjh.js","static/chunks/1pq214l_o-s4b.js","static/chunks/35ky_ky2b-2ek.js","static/chunks/128qp9t4xs0u1.js","static/chunks/0tie-5d0q0gci.js","static/chunks/3k9l6wpxuszd4.js","static/chunks/2rzpn3tphuoa8.js"].map(t=>e.l(t))).then(()=>t(26502)))}]);