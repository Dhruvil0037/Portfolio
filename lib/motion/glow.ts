import { isPhone, prefersCalm } from "./utils";

/** The soft moving background. Colours come from the CSS variables, so light and dark stay in one place. */

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// Sine waves instead of hashed noise: low-precision phone GPUs drew visible seams with the noise version.
const FRAGMENT = `uniform vec2 size,pointer;uniform float time,strength;uniform vec3 base,a,b,c;
float wave(vec2 p,float s){return .5+.25*(sin(p.x*1.7+s+sin(p.y*1.3-s*.7))+sin(p.y*1.9-s*.8+cos(p.x*1.5+s*.6)));}
void main(){
  vec2 uv=gl_FragCoord.xy/size,q=(uv-.5)*vec2(size.x/size.y,1.)*2.1;
  vec2 d=q+vec2(wave(q,time*.5),wave(q.yx+3.,time*.4))*1.4;
  float A=wave(d*1.1,time*.35),B=wave(d.yx*1.25+5.,-time*.3),C=wave(d*.9+9.,time*.25);
  vec3 color=mix(base,a,smoothstep(.42,.95,A)*strength);
  color=mix(color,b,smoothstep(.5,.98,B)*strength);
  color=mix(color,c,smoothstep(.62,1.,C)*strength*.8);
  color=mix(color,mix(a,b,.5),smoothstep(.5,0.,distance(uv,pointer))*strength*.35);
  float dither=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor=vec4(color+(dither-.5)/200.,1.);
}`;

const COLOURS = { base: "--bg", a: "--g1", b: "--g2", c: "--g3" };

export function startGlow(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: true,
  });
  if (!gl) return () => {};

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const highp = (gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision ?? 0) > 0;
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `precision ${highp ? "highp" : "mediump"} float;${FRAGMENT}`));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const size = uniform("size");
  const pointerAt = uniform("pointer");
  const time = uniform("time");
  const strength = uniform("strength");
  const calm = prefersCalm();
  const pointer = { x: 0.5, y: 0.6, toX: 0.5, toY: 0.6 };
  const abort = new AbortController();
  const options = { signal: abort.signal, passive: true };
  let frame = 0;
  let count = 0;

  const draw = (ms: number) => {
    pointer.x += (pointer.toX - pointer.x) * 0.05;
    pointer.y += (pointer.toY - pointer.y) * 0.05;
    gl.uniform2f(pointerAt, pointer.x, 1 - pointer.y);
    gl.uniform1f(time, calm ? 3 : ms / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  // Draws straight away, so the light and dark reveal never shows the old colours.
  const recolour = () => {
    const style = getComputedStyle(document.documentElement);
    for (const [name, variable] of Object.entries(COLOURS)) {
      const hex = parseInt(style.getPropertyValue(variable).trim().slice(1), 16);
      gl.uniform3f(uniform(name), (hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
    }
    gl.uniform1f(strength, document.documentElement.dataset.mode === "dark" ? 0.8 : 0.85);
    draw(performance.now());
  };
  // The glow is blurry anyway, so a small canvas looks the same and costs far less.
  const resize = () => {
    const shrink = isPhone() ? 4 : 2.5;
    canvas.width = Math.max(2, innerWidth / shrink);
    canvas.height = Math.max(2, canvas.clientHeight / shrink);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    recolour();
  };
  const loop = (ms: number) => {
    if (count++ % 2) draw(ms);
    frame = requestAnimationFrame(loop);
  };

  resize();
  addEventListener("resize", resize, options);
  addEventListener("modechange", recolour, options);
  addEventListener(
    "pointermove",
    (e) => {
      pointer.toX = e.clientX / innerWidth;
      pointer.toY = e.clientY / innerHeight;
    },
    options,
  );
  if (!calm) frame = requestAnimationFrame(loop);

  return () => {
    abort.abort();
    cancelAnimationFrame(frame);
  };
}
