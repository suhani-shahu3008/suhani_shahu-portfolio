/* The flood: her two renders of the same room, taken from the same camera. Above the water line it is the original gym,
   below it the gym after the flood. s.uL is the level, 0 at the bottom of the picture and 1 over the top of it.
   At 0 and at 1 nothing is drawn on top, so both renders are shown exactly as she made them. */
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uOld,uNew; uniform vec2 uRes; uniform vec4 uBox; uniform float uT,uDpr,uL;
out vec4 O;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr,uv=(px-uBox.xy)/uBox.zw;
  float H=uRes.y/uDpr,x=px.x/H;
  float on=smoothstep(0.,.05,uL)*(1.-smoothstep(.95,1.,uL));
  // the surface: slow swell, a little uneven
  float w=sin(x*2.7+uT*.7)*.0050+sin(x*6.9-uT*1.05)*.0026+(noise(vec2(x*4.+uT*.12,uT*.4))-.5)*.0130;
  float line=mix(1.04,-.05,uL)*H+w*H,d=px.y-line,dep=max(d,0.)/H,near=exp(-dep*9.);
  // the room bends just under the surface and settles further down
  vec2 q=vec2(x*8.,px.y/H*24.);
  float r1=noise(q+vec2(uT*.25,-uT*.55))-.5,r2=noise(q*1.8+vec2(-uT*.4,-uT*.8)+7.)-.5;
  vec3 b=texture(uNew,uv+vec2(r1+r2*.5,(r2+r1*.4)*.6)*.0095*near*on).rgb;
  // silt hangs at the top of the water
  b=mix(b,b*.62+vec3(.105,.118,.104),near*.62*on);
  // the original gym, damp where the water is about to reach it
  vec3 a=texture(uOld,uv).rgb; a*=1.-.34*exp(-max(-d,0.)/(H*.022))*on;
  vec3 c=mix(a,b,smoothstep(-.7,.7,d));
  c+=vec3(.80,.86,.82)*(exp(-abs(d-.8)/1.1)*.42+exp(-max(d,0.)/7.)*step(0.,d)*.07)*on;
  c+=(hash(px+fract(uT)*61.)-.5)*.010;
  O=vec4(c,1.);
}`
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = no; i.src = src })

/* the picture's place is read from the <img> under the canvas, so both always line up */
export async function flood(canvas, img, before, after, s, alive) {
  const [a, b] = await Promise.all([load(before), load(after)]); if (!alive()) return null
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false }); if (!gl) return null
  const sh = (t, c) => { const o = gl.createShader(t); gl.shaderSource(o, c); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) || 'shader'); return o }
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  const U = {}, u = (n) => (n in U ? U[n] : (U[n] = gl.getUniformLocation(pr, n)))
  ;[['uOld', a], ['uNew', b]].forEach(([n, im], i) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform1i(u(n), i)
  })
  let raf = 0, on = false; const t0 = performance.now()
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, w > 1700 ? 1.5 : 2); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(u('uRes'), canvas.width, canvas.height); gl.uniform1f(u('uDpr'), dpr); gl.uniform4f(u('uBox'), img.offsetLeft, img.offsetTop, img.offsetWidth, img.offsetHeight)
  }
  const draw = () => { gl.uniform1f(u('uT'), (performance.now() - t0) / 1000); gl.uniform1f(u('uL'), s.uL); gl.drawArrays(gl.TRIANGLES, 0, 3) }
  const loop = () => { draw(); raf = on ? requestAnimationFrame(loop) : 0 }
  const ro = new ResizeObserver(() => { fit(); draw() }); ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) loop() }); io.observe(canvas)
  fit(); draw(); canvas.classList.add('is-on')
  return () => { on = false; canvas.classList.remove('is-on'); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); setTimeout(() => { if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext() }) }
}
