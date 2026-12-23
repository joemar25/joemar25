import { advance, blockHalf, createRun, track } from "@/lib/neon-drift.mjs";

// Plain WebGL 1. Loaded only after a visitor presses Play.

type Color = [number, number, number];
type Palette = Record<
  "sky" | "ground" | "grid" | "block" | "gem" | "ship",
  Color
>;

const rgb = (hex: number): Color => [
  (hex >> 16) / 255,
  ((hex >> 8) & 255) / 255,
  (hex & 255) / 255,
];
const palettes: Record<"vice" | "sage", Palette> = {
  vice: {
    sky: rgb(0x3a1d4d),
    ground: rgb(0x120d1c),
    grid: rgb(0x9a4f93),
    block: rgb(0xf06cce),
    gem: rgb(0x65e0df),
    ship: rgb(0xfaf3fa),
  },
  sage: {
    sky: rgb(0x2f5746),
    ground: rgb(0x10201a),
    grid: rgb(0x5f8262),
    block: rgb(0xc1d89a),
    gem: rgb(0xffcf7a),
    ship: rgb(0xf7f7f0),
  },
};

const follow = 0.25;
const camera = { y: 3.6, z: -6.8, sin: Math.sin(0.24), cos: Math.cos(0.24) };

const sceneVertex = `
attribute vec2 corner;
varying vec2 at;
void main() { at = corner; gl_Position = vec4(corner, 0.999, 1.0); }`;
const sceneFragment = `
precision highp float;
varying vec2 at;
uniform vec2 lens;
uniform vec3 camera;
uniform vec2 tilt;
uniform float travel;
uniform vec3 sky, ground, grid, sun;
float line(float value, float width) {
  float gap = abs(fract(value) - 0.5);
  return smoothstep(0.5 - width, 0.5, gap);
}
void main() {
  vec3 ray = vec3(at.x / lens.x, at.y / lens.y * tilt.y - tilt.x, tilt.y + at.y / lens.y * tilt.x);
  vec3 color;
  if (ray.y < -0.001) {
    float reach = camera.y / -ray.y;
    vec2 hit = vec2(camera.x + ray.x * reach, camera.z + ray.z * reach);
    float width = 0.02 + reach * 0.0016;
    float lines = max(line(hit.x / 2.5, width), line((hit.y + travel) / 5.0, width * 0.6));
    float fade = exp(-reach * 0.022);
    float side = smoothstep(5.0, 5.4, abs(hit.x));
    float edge = 1.0 - smoothstep(0.0, 0.1 + reach * 0.004, abs(abs(hit.x) - 5.2));
    color = mix(ground, grid, lines * fade * mix(0.75, 0.3, side));
    color = mix(color, sun, edge * fade);
    color = mix(sky, color, clamp(fade * 1.6, 0.0, 1.0));
  } else {
    color = mix(sky, ground, clamp(ray.y * 2.4, 0.0, 1.0));
    float disc = length(vec2(ray.x, ray.y - 0.06));
    float bands = step(0.28, fract(ray.y * 34.0)) + step(0.12, ray.y);
    color = mix(color, sun, (1.0 - smoothstep(0.2, 0.206, disc)) * min(bands, 1.0) * 0.8);
    color += sun * 0.16 * exp(-disc * 5.0);
  }
  gl_FragColor = vec4(color, 1.0);
}`;

const solidVertex = `
attribute vec3 point;
attribute vec3 rim;
uniform vec3 place, size, camera;
uniform vec2 lens, tilt, turn, roll;
varying vec3 edge;
varying float depth;
void main() {
  edge = rim;
  vec3 p = point * size;
  p = vec3(p.x * turn.y + p.z * turn.x, p.y, p.z * turn.y - p.x * turn.x);
  p = vec3(p.x * roll.y - p.y * roll.x, p.y * roll.y + p.x * roll.x, p.z);
  p += place - camera;
  depth = p.z * tilt.y - p.y * tilt.x;
  float up = p.y * tilt.y + p.z * tilt.x;
  gl_Position = vec4(p.x * lens.x, up * lens.y, (depth * 200.5 - 100.0) / 199.5, depth);
}`;
const solidFragment = `
precision mediump float;
varying vec3 edge;
varying float depth;
uniform vec3 color, sky;
uniform float body;
void main() {
  float near = min(edge.x, min(edge.y, edge.z));
  float glow = 1.0 - smoothstep(0.02, 0.12, near);
  vec3 lit = mix(color * body, mix(color, vec3(1.0), 0.25), glow);
  gl_FragColor = vec4(mix(sky, lit, clamp(1.6 - depth / 62.0, 0.0, 1.0)), 1.0);
}`;

/** Triangles with per-corner rims: a component reaches 0 along a drawn edge. */
function triangles(faces: number[][][]) {
  return new Float32Array(
    faces.flatMap(([a, b, c]) => [...a, 1, 0, 0, ...b, 0, 1, 0, ...c, 0, 0, 1]),
  );
}

function boxData() {
  const data: number[] = [];
  // Holding one rim component at 1 hides the diagonal between a face's halves.
  const corners = [
    [-1, -1, 1, 1, 0],
    [1, -1, 0, 1, 0],
    [1, 1, 0, 1, 1],
    [-1, -1, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [-1, 1, 0, 0, 1],
  ];
  for (const axis of [0, 1, 2])
    for (const side of [-1, 1])
      for (const [u, v, ...rim] of corners) {
        const point = [0, 0, 0];
        point[axis] = side;
        point[(axis + 1) % 3] = u;
        point[(axis + 2) % 3] = v;
        data.push(...point, ...rim);
      }
  return new Float32Array(data);
}

function gemData() {
  const top = [0, 1, 0];
  const bottom = [0, -1, 0];
  const ring = [
    [1, 0, 0],
    [0, 0, 1],
    [-1, 0, 0],
    [0, 0, -1],
  ];
  return triangles(
    ring.flatMap((point, i) => [
      [top, point, ring[(i + 1) % 4]],
      [bottom, point, ring[(i + 1) % 4]],
    ]),
  );
}

function shipData() {
  const nose = [0, 0, 1.5];
  const left = [-1, -0.15, -1];
  const right = [1, -0.15, -1];
  const top = [0, 0.55, -0.7];
  return triangles([
    [nose, left, top],
    [nose, top, right],
    [left, right, top],
    [nose, right, left],
  ]);
}

function program(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const result = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("WebGL shader unavailable");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(result, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(result) ?? "WebGL link failed");
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  return {
    use: () => gl.useProgram(result),
    attribute: (name: string) => gl.getAttribLocation(result, name),
    set(name: string, ...values: number[]) {
      if (!uniforms.has(name))
        uniforms.set(name, gl.getUniformLocation(result, name));
      const at = uniforms.get(name) ?? null;
      if (values.length === 1) gl.uniform1f(at, values[0]);
      else if (values.length === 2) gl.uniform2f(at, values[0], values[1]);
      else gl.uniform3f(at, values[0], values[1], values[2]);
    },
  };
}

export type DriftEvents = {
  onScore: (score: number) => void;
  onOver: (score: number) => void;
  onLost: () => void;
};

// Narrow screens zoom out until the whole track fits.
const zoomFor = (aspect: number) => Math.min(1.25, aspect * 1.1);

/** Throws when WebGL is unavailable; the caller shows the fallback. */
export function createDrift(canvas: HTMLCanvasElement, events: DriftEvents) {
  const context = canvas.getContext("webgl", { alpha: false, antialias: true });
  if (!context) throw new Error("WebGL unavailable");
  const gl = context;
  const scene = program(gl, sceneVertex, sceneFragment);
  const solid = program(gl, solidVertex, solidFragment);
  const buffer = (data: Float32Array<ArrayBuffer>, stride: number) => {
    const id = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, id);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { id, count: data.length / stride };
  };
  const screen = buffer(new Float32Array([-1, -1, 3, -1, -1, 3]), 2);
  const box = buffer(boxData(), 6);
  const gem = buffer(gemData(), 6);
  const ship = buffer(shipData(), 6);
  gl.enable(gl.DEPTH_TEST);

  let palette = palettes.vice;
  let run = createRun();
  let calm = false;
  let frame = 0;
  let last = 0;
  let shown = -1;
  let steer = 0;
  let aim: number | null = null;

  function mesh(
    shape: { id: WebGLBuffer | null; count: number },
    color: Color,
    place: Color,
    size: Color,
    turn = 0,
    roll = 0,
    body = 0.32,
  ) {
    gl.bindBuffer(gl.ARRAY_BUFFER, shape.id);
    for (const [name, offset] of [
      ["point", 0],
      ["rim", 12],
    ] as const) {
      const at = solid.attribute(name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 24, offset);
    }
    solid.set("color", ...color);
    solid.set("place", ...place);
    solid.set("size", ...size);
    solid.set("turn", Math.sin(turn), Math.cos(turn));
    solid.set("roll", Math.sin(roll), Math.cos(roll));
    solid.set("body", body);
    gl.drawArrays(gl.TRIANGLES, 0, shape.count);
  }

  function draw() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * scale));
    const height = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    const aspect = width / height;
    const zoom = zoomFor(aspect);
    const eye: Color = [calm ? 0 : run.x * follow, camera.y, camera.z];

    scene.use();
    scene.set("lens", zoom / aspect, zoom);
    scene.set("camera", ...eye);
    scene.set("tilt", camera.sin, camera.cos);
    scene.set("travel", run.distance % 5);
    scene.set("sky", ...palette.sky);
    scene.set("ground", ...palette.ground);
    scene.set("grid", ...palette.grid);
    scene.set("sun", ...palette.block);
    gl.depthMask(false);
    gl.bindBuffer(gl.ARRAY_BUFFER, screen.id);
    const corner = scene.attribute("corner");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.depthMask(true);

    solid.use();
    solid.set("lens", zoom / aspect, zoom);
    solid.set("camera", ...eye);
    solid.set("tilt", camera.sin, camera.cos);
    solid.set("sky", ...palette.sky);
    for (const item of run.items) {
      if (item.z < camera.z + 1.5 || item.z > track.spawn) continue;
      if (item.kind === "block")
        mesh(
          box,
          palette.block,
          [item.x, 0.75, item.z],
          [blockHalf, 0.75, blockHalf],
        );
      else
        mesh(
          gem,
          palette.gem,
          [item.x, 0.9, item.z],
          [0.5, 0.7, 0.5],
          calm ? 0 : run.distance / 8,
          0,
          0.55,
        );
    }
    const roll = calm ? 0 : -run.velocity * 0.03;
    mesh(ship, palette.ship, [run.x, 0.45, 0], [0.55, 0.6, 0.7], 0, roll, 0.45);
  }

  function tick(time: number) {
    const seconds = last ? (time - last) / 1000 : 0;
    last = time;
    advance(run, seconds, { steer, aim }, Math.random);
    draw();
    if (run.score !== shown) events.onScore((shown = run.score));
    if (run.over) {
      frame = 0;
      events.onOver(run.score);
    } else frame = requestAnimationFrame(tick);
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    steer = 0;
  }
  function resume() {
    if (frame || run.over) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }
  function lost(event: Event) {
    event.preventDefault();
    pause();
    events.onLost();
  }
  canvas.addEventListener("webglcontextlost", lost);
  const resize = new ResizeObserver(() => {
    if (!frame) draw();
  });
  resize.observe(canvas);

  return {
    start(isCalm: boolean) {
      pause();
      calm = isCalm;
      run = createRun(isCalm);
      aim = null;
      resume();
    },
    pause,
    resume,
    steer(direction: number) {
      steer = direction;
      if (direction) aim = null;
    },
    /** Position across the stage, from 0 (left) to 1 (right). */
    aim(position: number) {
      // Undo the projection, so the ship ends up under the pointer.
      const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
      const depth = -camera.z * camera.cos + (camera.y - 0.45) * camera.sin;
      const spread = (depth * aspect) / zoomFor(aspect);
      aim = ((position * 2 - 1) * spread) / (calm ? 1 : 1 - follow);
    },
    theme(name: string | undefined) {
      palette = name === "sage" ? palettes.sage : palettes.vice;
      if (!frame) draw();
    },
    dispose() {
      pause();
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
