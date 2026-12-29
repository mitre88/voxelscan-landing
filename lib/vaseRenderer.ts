// Orthographic study of the sample mesh. There is no render loop while idle.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 colour;
uniform vec2 angles;
uniform vec2 scale;
uniform float pointSize;
out vec3 N, C, edges, modelPosition;
out float plane;
vec3 rotate(vec3 p) {
  vec2 c = cos(angles), s = sin(angles);
  p.xz = mat2(c.x,-s.x,s.x,c.x) * p.xz;
  p.yz = mat2(c.y,s.y,-s.y,c.y) * p.yz;
  return p;
}
void main(){
  vec3 v = rotate(position/25600.);
  gl_Position = vec4(v.xy*scale, -v.z*.65, 1.);
  gl_PointSize = pointSize;
  N = rotate(normal);
  C = colour;
  modelPosition = position;
  edges = vec3(0.);
  edges[gl_VertexID%3] = 1.;
  plane = v.x - v.y*.16;
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 N, C, edges, modelPosition;
in float plane;
uniform int mode;
out vec4 result;
void main(){
  vec3 n = normalize(N);
  vec3 key = normalize(vec3(-.65,.79,.64));
  float light = max(0., dot(n,key));
  float rim = pow(1.-abs(n.z), 3.);
  float glaze = pow(max(0., dot(n,normalize(key+vec3(0,0,1)))), 34.);
  float bounce = max(0.,dot(n,normalize(vec3(.9,-.3,.2))));
  float grain = fract(sin(dot(floor(modelPosition*.033),vec3(31.3,23.9,13.6)))*9471.);
  vec3 ceramic = pow(C,vec3(.62))*(.42 + .84*light + .21*bounce)
    + vec3(1.,.88,.67)*(.19*glaze+.16*rim+.035*grain);
  vec3 width = fwidth(edges);
  vec3 edge = smoothstep(vec3(0.),width*.95,edges);
  float line = 1.-min(min(edge.x,edge.y),edge.z);
  vec3 wire = mix(vec3(.035,.16,.19),vec3(.51,.95,.92),line*.89) * (.51+.41*abs(n.z)+.20*light);
  vec3 col = ceramic;
  if(mode==0) {
    col = mix(ceramic,wire,smoothstep(-.004,.004,plane));
    col += vec3(.75, .84, .72)*exp(-165.*abs(plane));
  } else if(mode==2) col = wire;
  else if(mode==3) {
    if(distance(gl_PointCoord,vec2(.5))>.49) discard;
    col = mix(vec3(.18,.50,.52),vec3(.82,1.,.92),smoothstep(-.65,.85,n.z));
  }
  result = vec4(col,1.);
}`;

export function createVaseRenderer(canvas: HTMLCanvasElement, data: ArrayBuffer) {
  // Little-endian counts followed by 12-byte vertices (xyz, normal, RGB) and uint16 indices.
  const header = new Uint32Array(data, 0, 2);
  const count = header[0], length = header[1];
  if (data.byteLength !== 8 + count * 12 + length * 2 || length !== 12170 * 3)
    throw new Error("Invalid example mesh");
  const points = new Uint8Array(data, 8, count * 12);
  const indices = new Uint16Array(data, 8 + points.byteLength);
  // Keep local triangle corners for antialiased barycentric wireframe lines.
  const triangles = new Uint8Array(length * 12);
  indices.forEach((v, i) => triangles.set(points.subarray(v*12, v*12+12), i*12));

  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) throw new Error("WebGL2 unavailable");
  const program = gl.createProgram();
  if (!program) throw new Error("Cannot create program");
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Cannot create shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    throw new Error("Cannot link shaders");
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const buffers = [triangles, points].map(values => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    return buffer;
  });
  const uniforms = ["angles", "scale", "pointSize", "mode"].map(name => gl.getUniformLocation(program, name));
  return {
    render(yaw: number, pitch: number, mode: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[mode === 3 ? 1 : 0]);
      gl.vertexAttribPointer(0, 3, gl.SHORT, false, 12, 0);
      gl.vertexAttribPointer(1, 3, gl.BYTE, true, 12, 6);
      gl.vertexAttribPointer(2, 3, gl.UNSIGNED_BYTE, true, 12, 9);
      for (let i = 0; i < 3; i++) gl.enableVertexAttribArray(i);
      gl.uniform2f(uniforms[0], yaw, pitch);
      const scale = Math.min(h * .86, w * .98);
      gl.uniform2f(uniforms[1], scale/w, scale/h);
      gl.uniform1f(uniforms[2], Math.max(1.55*dpr, scale/156));
      gl.uniform1i(uniforms[3], mode);
      if (mode === 3) gl.drawArrays(gl.POINTS, 0, count);
      else gl.drawArrays(gl.TRIANGLES, 0, length);
    },
    dispose() {
      buffers.forEach(buffer => gl.deleteBuffer(buffer));
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
