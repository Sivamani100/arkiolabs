// Behards WebGL ASCII-Mesh Full-Frame 2-Color Atmosphere Engine (Desktop & Mobile HiDPI + Touch Responsive)
(function () {
  const VERTEX_SHADER = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision mediump float;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_hover;
    uniform float u_mode;
    uniform float u_dpr;

    // Crisp architectural ASCII stipple glyphs (scaled cleanly across desktop & mobile HiDPI)
    float asciiGlyph(vec2 cellUv, float level) {
      vec2 c = abs(cellUv - 0.5);
      if (level < 0.07) {
        return smoothstep(0.08, 0.02, length(c)) * 0.14;
      } else if (level < 0.25) {
        return smoothstep(0.11, 0.04, length(c)) * 0.45;
      } else if (level < 0.55) {
        float h = step(c.y, 0.048) * step(c.x, 0.24);
        float v = step(c.x, 0.048) * step(c.y, 0.24);
        return max(h, v) * 0.65;
      } else {
        float d1 = abs((cellUv.x - 0.5) - (cellUv.y - 0.5));
        float d2 = abs((cellUv.x - 0.5) + (cellUv.y - 0.5));
        float box = step(max(c.x, c.y), 0.22);
        float diag = max(step(d1, 0.054), step(d2, 0.054)) * box;
        float h = step(c.y, 0.044) * step(c.x, 0.28);
        float v = step(c.x, 0.044) * step(c.y, 0.28);
        return max(diag * 0.72, max(h, v) * 0.58);
      }
    }

    vec3 evalAurora(vec2 p, vec2 uv, float t, vec2 mp, float hover, out float totalEnergy) {
      // Portrait & landscape responsive 2-color ribbons (Emerald Green #209830 & Golden Yellow #F8C800)
      float isPortrait = step(u_resolution.x, u_resolution.y);
      float xSpan = p.x * mix(1.0, 1.35, isPortrait);
      float ySpan = p.y * mix(1.0, 0.72, isPortrait);

      float curveG1 = -0.18 + 0.22 * sin(xSpan * 1.15 + t * 0.68) + 0.07 * cos(xSpan * 2.1 - t * 0.44);
      float curveG2 =  0.26 + 0.16 * cos(xSpan * 1.05 + t * 0.54) - 0.06 * sin(xSpan * 1.8 - t * 0.36);
      float curveY  =  0.03 + 0.22 * sin(xSpan * 0.95 - t * 0.58 + 0.8) + 0.06 * cos(xSpan * 1.9 + t * 0.38);
      float bottomFloor = smoothstep(0.36, 0.0, uv.y) * 0.30;

      float distG1 = abs(ySpan - curveG1);
      float distG2 = abs(ySpan - curveG2);
      float distY  = abs(ySpan - curveY);

      float glowG = (exp(-distG1 * 2.3) * 0.78 + exp(-distG1 * 9.5) * 0.38)
                  + (exp(-distG2 * 2.8) * 0.42 + exp(-distG2 * 10.5) * 0.22)
                  + bottomFloor;
      float glowY = exp(-distY * 3.1) * 0.46 + exp(-distY * 11.5) * 0.24 + bottomFloor * 0.25;

      float driftAura = (0.5 + 0.5 * sin(xSpan * 1.9 + ySpan * 1.7 - t * 0.62)) * 0.25;
      glowG += driftAura;

      float distMouse = length(p - mp);
      float cursorBoost = hover * exp(-distMouse * 2.2) * 0.44;

      float logoCorner = 1.0 - 0.46 * exp(-length(uv - vec2(0.12, 0.93)) * 4.5);
      float centerCalm = 1.0 - 0.42 * exp(-dot(vec2(xSpan * 0.8, ySpan * 1.25), vec2(xSpan * 0.8, ySpan * 1.25)) * 1.45);
      float mod = centerCalm * logoCorner;

      glowG = clamp((glowG + cursorBoost * 0.85) * mod, 0.0, 1.15);
      glowY = clamp((glowY + cursorBoost * 0.55) * mod, 0.0, 1.0);

      vec3 cBase = vec3(0.024, 0.048, 0.030);
      vec3 cGreen = vec3(0.125, 0.596, 0.188);
      vec3 cYellow = vec3(0.973, 0.784, 0.000);

      vec3 col = cBase;
      col += cGreen * glowG * 0.88;
      col += cYellow * glowY * 0.64;

      totalEnergy = clamp(max(glowG * 0.92, glowY * 0.95), 0.0, 1.0);
      return col;
    }

    vec3 evalHorizon(vec2 p, vec2 uv, float t, vec2 mp, float hover, out float totalEnergy) {
      float isPortrait = step(u_resolution.x, u_resolution.y);
      vec2 origin = vec2(0.0, -0.18);
      vec2 rel = vec2((p.x - origin.x) * mix(0.58, 0.78, isPortrait), (p.y - origin.y) * mix(1.16, 0.82, isPortrait));
      float r = length(rel);

      float waveA = exp(-abs(r - 0.52 - 0.06 * sin(p.x * 2.0 + t * 0.58)) * 3.0) * 0.76;
      float waveB = exp(-abs(r - 0.84 + 0.05 * cos(p.x * 1.75 - t * 0.48)) * 3.4) * 0.64;
      float ripple = 0.68 + 0.32 * sin(r * 9.0 - t * 1.25);
      float corePool = exp(-r * 1.9) * 0.48;

      float distMouse = length(p - mp);
      float cursorBoost = hover * exp(-distMouse * 2.4) * 0.34;

      float centerCalm = 1.0 - 0.36 * exp(-dot(p * vec2(0.85, 1.15), p * vec2(0.85, 1.15)) * 1.5);
      float edgeFade = smoothstep(1.55, 0.14, length(p * vec2(0.72, 0.82)));

      float gEnergy = (waveB * ripple + corePool * 0.58 + cursorBoost * 0.72) * centerCalm * edgeFade;
      float yEnergy = (waveA * ripple + corePool * 0.42 + cursorBoost * 0.48) * centerCalm * edgeFade;

      vec3 cBase = vec3(0.026, 0.046, 0.031);
      vec3 cGreen = vec3(0.125, 0.596, 0.188);
      vec3 cYellow = vec3(0.973, 0.784, 0.000);

      vec3 col = cBase;
      col += cGreen * gEnergy * 0.90;
      col += cYellow * yEnergy * 0.66;

      totalEnergy = clamp(max(gEnergy, yEnergy), 0.0, 1.0);
      return col;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution;
      float scaleDim = mix(min(u_resolution.x, u_resolution.y), max(u_resolution.x, u_resolution.y), 0.32);
      float t = u_time * 0.38;

      // Consistent CSS pixel matrix cell size across desktop & Retina phones
      float cellSize = 14.0 * max(u_dpr, 1.0);
      vec2 cellId = floor(gl_FragCoord.xy / cellSize);
      vec2 cellCenterPx = (cellId + 0.5) * cellSize;
      vec2 cellUv = fract(gl_FragCoord.xy / cellSize);

      vec2 pSmooth = (gl_FragCoord.xy - 0.5 * u_resolution) / scaleDim;
      vec2 pCell = (cellCenterPx - 0.5 * u_resolution) / scaleDim;
      vec2 mp = (u_mouse * u_resolution - 0.5 * u_resolution) / scaleDim;

      float smoothEnergy = 0.0;
      float cellEnergy = 0.0;
      vec3 smoothCol;
      vec3 glyphTint;

      if (u_mode < 0.5) {
        smoothCol = evalAurora(pSmooth, uv, t, mp, u_hover, smoothEnergy);
        glyphTint = evalAurora(pCell, uv, t, mp, u_hover, cellEnergy);
      } else {
        smoothCol = evalHorizon(pSmooth, uv, t, mp, u_hover, smoothEnergy);
        glyphTint = evalHorizon(pCell, uv, t, mp, u_hover, cellEnergy);
      }

      float glyph = asciiGlyph(cellUv, cellEnergy);
      vec3 crispTint = max(glyphTint * 2.1, vec3(0.16, 0.55, 0.22));
      vec3 col = smoothCol + crispTint * glyph * (0.15 + 0.26 * cellEnergy);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  function createShader(gl, type, src) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl) {
    const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function initWebGLScene(canvas, mode) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' })
      || canvas.getContext('experimental-webgl');
    if (!gl) return false;

    const program = createProgram(gl);
    if (!program) return false;

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const hoverLoc = gl.getUniformLocation(program, 'u_hover');
    const modeLoc = gl.getUniformLocation(program, 'u_mode');
    const dprLoc = gl.getUniformLocation(program, 'u_dpr');

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, hover: 0, thover: 0 };
    const startTime = performance.now();
    let visible = true;
    let currentDpr = 1;

    function resize() {
      const host = canvas.parentElement || canvas;
      const rect = host.getBoundingClientRect();
      currentDpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(300, Math.floor(rect.width * currentDpr));
      const h = Math.max(240, Math.floor(rect.height * currentDpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    }

    function updatePointerFromClient(clientX, clientY, active) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouse.tx = (clientX - rect.left) / rect.width;
      mouse.ty = 1.0 - (clientY - rect.top) / rect.height;
      mouse.thover = active;
    }

    const pointerTarget = canvas.closest('section, footer') || canvas.parentElement || window;
    pointerTarget.addEventListener('mousemove', function (e) {
      updatePointerFromClient(e.clientX, e.clientY, 1.0);
    });
    pointerTarget.addEventListener('mouseleave', function () {
      mouse.thover = 0.0;
    });
    pointerTarget.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches[0]) {
        updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY, 0.9);
      }
    }, { passive: true });
    pointerTarget.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) {
        updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY, 0.9);
      }
    }, { passive: true });
    pointerTarget.addEventListener('touchend', function () {
      mouse.thover = 0.0;
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
        });
      }, { threshold: 0.01 });
      observer.observe(canvas);
    }

    window.addEventListener('resize', resize);
    resize();

    function render(now) {
      if (visible) {
        mouse.x += (mouse.tx - mouse.x) * 0.07;
        mouse.y += (mouse.ty - mouse.y) * 0.07;
        mouse.hover += (mouse.thover - mouse.hover) * 0.06;

        const elapsed = reducedMotion ? 2.4 : (now - startTime) * 0.001;
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, elapsed);
        gl.uniform2f(mouseLoc, mouse.x, mouse.y);
        gl.uniform1f(hoverLoc, mouse.hover);
        gl.uniform1f(modeLoc, mode === 'horizon' ? 1.0 : 0.0);
        gl.uniform1f(dprLoc, currentDpr);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      if (!reducedMotion) {
        requestAnimationFrame(render);
      }
    }

    requestAnimationFrame(render);
    return true;
  }

  function init2DFallback(canvas, mode) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cell = 16;
    let w = 0;
    let h = 0;
    let t = 0;

    function resize() {
      const host = canvas.parentElement || canvas;
      const rect = host.getBoundingClientRect();
      w = Math.max(300, Math.floor(rect.width));
      h = Math.max(240, Math.floor(rect.height));
      canvas.width = w;
      canvas.height = h;
    }

    window.addEventListener('resize', resize);
    resize();

    function draw() {
      t += 0.015;
      ctx.fillStyle = mode === 'horizon' ? '#071109' : '#060b08';
      ctx.fillRect(0, 0, w, h);

      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = x * cell;
          const py = y * cell;
          const nx = px / w - 0.5;
          const ny = py / h - 0.5;
          const wave = Math.sin(nx * 4.5 + t + Math.sin(ny * 3.5 - t * 0.7)) * 0.5 + 0.5;
          if (wave > 0.45) {
            const alpha = (wave - 0.45) * 0.45;
            ctx.fillStyle = wave > 0.80
              ? `rgba(248, 200, 0, ${alpha})`
              : `rgba(32, 152, 48, ${alpha})`;
            ctx.fillRect(px + 6, py + 6, 2, 2);
          }
        }
      }
      requestAnimationFrame(draw);
    }

    draw();
  }

  function bootstrapCanvases() {
    const canvases = document.querySelectorAll('.behards-webgl-canvas, #behards-grid-canvas');
    canvases.forEach(function (canvas) {
      const mode = canvas.getAttribute('data-bg-mode') || 'aurora';
      if (!initWebGLScene(canvas, mode)) {
        init2DFallback(canvas, mode);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapCanvases);
  } else {
    bootstrapCanvases();
  }
})();
