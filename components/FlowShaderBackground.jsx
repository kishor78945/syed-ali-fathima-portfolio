"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const FLOW_ROUTES = new Set([
  "/home",
  "/profile",
  "/contact",
  "/skills",
  "/archives"
]);

function isFlowRoute(pathname) {
  return (
    FLOW_ROUTES.has(pathname) ||
    pathname.startsWith("/archives/") ||
    pathname.startsWith("/projects/")
  );
}

const VERTEX_SHADER = `
  attribute vec2 a;
  void main() {
    gl_Position = vec4(a, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform float iTime;
  uniform vec2 iRes;
  uniform vec2 iMouse;

  void main() {
    vec2 uv = (gl_FragCoord.xy * 2.0 - iRes) / iRes.y;
    uv *= 1.85;

    vec2 m = (iMouse * 2.0 - iRes) / iRes.y;
    float t = iTime * 0.42;

    vec2 p = uv;

    for (float i = 1.0; i < 8.0; i++) {
      p.x += 0.42 / i * sin(i * 1.65 * p.y + t * 0.55 + m.x * 0.22);
      p.y += 0.42 / i * cos(i * 1.45 * p.x + t * 0.48 + m.y * 0.22);
    }

    float lines = abs(sin(p.x * 1.12 + p.y * 0.82 - t * 0.62));
    float glow = 0.055 / (lines + 0.075);
    glow = pow(glow, 0.95);

    vec3 brass = vec3(0.78, 0.62, 0.30);
    vec3 moss = vec3(0.44, 0.70, 0.40);
    vec3 base = vec3(0.012, 0.030, 0.018);

    vec3 col = mix(brass, moss, 0.55);
    col *= glow * 1.85;
    col += base;

    col = col / (1.0 + col);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function FlowShaderBackground() {
  const pathname = usePathname();
  const active = isFlowRoute(pathname);
  const isArchiveSector = pathname.startsWith("/archives/");
  const isArchiveIndex = pathname === "/archives";
  const isProjectDetail = pathname.startsWith("/projects/");
  const canvasRef = useRef(null);

  // Toggle body attributes so CSS can tune overlays and shader strength
  // by route without moving or rewriting the shader.
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const body = document.body;
    body.dataset.flow = active ? "on" : "off";
    body.dataset.archiveSector = isArchiveSector ? "on" : "off";
    body.dataset.archiveIndex = isArchiveIndex ? "on" : "off";
    body.dataset.projectDetail = isProjectDetail ? "on" : "off";

    return () => {
      body.dataset.flow = "off";
      body.dataset.archiveSector = "off";
      body.dataset.archiveIndex = "off";
      body.dataset.projectDetail = "off";
    };
  }, [active, isArchiveIndex, isArchiveSector, isProjectDetail, pathname]);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    const gl =
      canvas.getContext("webgl", { antialias: false, alpha: false }) ||
      canvas.getContext("experimental-webgl");

    if (!gl) return undefined;

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return undefined;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      iTime: gl.getUniformLocation(program, "iTime"),
      iRes: gl.getUniformLocation(program, "iRes"),
      iMouse: gl.getUniformLocation(program, "iMouse")
    };

    let animationFrame = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let mouseX = window.innerWidth * dpr * 0.5;
    let mouseY = window.innerHeight * dpr * 0.5;
    let targetX = mouseX;
    let targetY = mouseY;
    const start = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onMouseMove = (event) => {
      targetX = event.clientX * dpr;
      targetY = (window.innerHeight - event.clientY) * dpr;
    };

    const render = (now) => {
      if (document.hidden) {
        animationFrame = requestAnimationFrame(render);
        return;
      }
      mouseX += (targetX - mouseX) * 0.035;
      mouseY += (targetY - mouseY) * 0.035;

      gl.uniform1f(uniforms.iTime, (now - start) / 1000);
      gl.uniform2f(uniforms.iRes, canvas.width, canvas.height);
      gl.uniform2f(uniforms.iMouse, mouseX, mouseY);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      animationFrame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="flow-shader-bg"
      data-flow-shader="active"
      aria-hidden="true"
    />
  );
}
