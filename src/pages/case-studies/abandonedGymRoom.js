/* The Abandoned Gym hero: her render, with only the things that would move. Lamps that fail, a wet floor, the light through the roof.
   The mask picture says where each of them is (left half: lamp A, lamp B, water; right half: vines, daylight). */
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uPic,uMask; uniform vec2 uRes; uniform vec4 uBox; uniform float uT,uDpr,uA,uB,uUp,uDay,uSway,uWet,uAspect;
out vec4 O;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
vec3 one(vec2 u){ return texture(uMask,vec2(clamp(u.x,.001,.997)*.5,u.y)).rgb; }
vec2 two(vec2 u){ return texture(uMask,vec2(.5+clamp(u.x,.003,.999)*.5,u.y)).rg; }
void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr,uv=(px-uBox.xy)/uBox.zw;
  vec3 m=one(uv); vec2 n=two(uv);
  // wet floor: long, flat ripples, larger towards the viewer
  float near=smoothstep(.55,1.,uv.y),k=mix(1.,.32,near);
  vec2 q=vec2(uv.x*uAspect,uv.y)*vec2(16.,74.)*k;
  float r1=noise(q+vec2(uT*.22,uT*.62))-.5,r2=noise(q*1.9+vec2(-uT*.34,uT*.95)+9.)-.5,rip=r1+r2*.55;
  vec2 d=vec2(rip*.0052,rip*.0030)*mix(.45,1.,near)*m.b*uWet;
  // vines: a slow draught, a little more at the free end
  float sw=n.x*uSway; d+=vec2(sin(uT*.55+uv.y*7.+uv.x*11.),sin(uT*.43+uv.x*9.)*.25)*.0021*sw;
  vec3 c=texture(uPic,uv+d).rgb;
  c*=1.+rip*.34*m.b*uWet*smoothstep(.02,.35,lum(c));
  // light through the roof: clouds pass over it
  float cloud=noise(vec2(uv.x*1.5-uT*.050,uv.y*1.1+uT*.021))*.65+noise(vec2(uv.x*3.6-uT*.082,uv.y*2.7)+4.)*.35;
  c*=1.+(cloud-.48)*uDay*n.y;
  // a lamp that is out leaves the cold light of the room behind it
  vec3 cold=vec3(lum(c))*vec3(.62,.82,.90);
  c=mix(c,cold*.42,m.r*(1.-uA)); c=mix(c,cold*.46,m.g*(1.-uB));
  c*=mix(.52,1.,uUp+(1.-uUp)*max(m.r*uA,m.g*uB)*.8);
  c+=(hash(px+fract(uT)*61.)-.5)*.014;
  O=vec4(c,1.);
}`
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = no; i.src = src })

/* s holds the live numbers; the picture's place is read from the <img> under the canvas, so both always line up */
export async function room(canvas, img, picture, masks, s, moving, alive) {
  const [pic, mask] = await Promise.all([load(picture), load(masks)]); if (!alive()) return null
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false }); if (!gl) return null
  const sh = (t, c) => { const o = gl.createShader(t); gl.shaderSource(o, c); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) || 'shader'); return o }
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  const U = {}, u = (n) => (n in U ? U[n] : (U[n] = gl.getUniformLocation(pr, n)))
  ;[['uPic', pic, true], ['uMask', mask, false]].forEach(([n, im, mip], i) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform1i(u(n), i)
  })
  gl.uniform1f(u('uAspect'), pic.naturalWidth / pic.naturalHeight)
  let raf = 0, on = false; const t0 = performance.now()
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, w > 1700 ? 1.5 : 2); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(u('uRes'), canvas.width, canvas.height); gl.uniform1f(u('uDpr'), dpr); gl.uniform4f(u('uBox'), img.offsetLeft, img.offsetTop, img.offsetWidth, img.offsetHeight)
  }
  const draw = () => { gl.uniform1f(u('uT'), moving ? (performance.now() - t0) / 1000 : 3); for (const k in s) gl.uniform1f(u(k), s[k]); gl.drawArrays(gl.TRIANGLES, 0, 3) }
  const loop = () => { draw(); raf = on && moving ? requestAnimationFrame(loop) : 0 }
  const ro = new ResizeObserver(() => { fit(); draw() }); ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) loop() }); io.observe(canvas)
  fit(); draw(); canvas.classList.add('is-on')
  return () => { on = false; canvas.classList.remove('is-on'); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); setTimeout(() => { if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext() }) }
}
