"use client"

import React, { useEffect, useRef } from "react";

const vertexSource = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentSource = `#version 300 es
precision highp float;
uniform float width;
uniform float height;
uniform float time;
out vec4 fragColour;
void main(){
  vec2 resolution = vec2(width, height);
  vec2 uv = gl_FragCoord.xy / resolution;
  fragColour = vec4(uv, 0.5 + 0.5 * sin(time), 1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  source: string,
  type: number
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  const ok = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
  if (!ok) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error("Shader compile failed: " + info);
  }
  return shader;
}

function getAttribLocationSafe(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  name: string
): number {
  const loc = gl.getAttribLocation(program, name);
  if (loc === -1) {
    console.warn(`Cannot find attribute <${name}>. It may have been optimized out.`);
  }
  return loc;
}

function getUniformLocationSafe(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  name: string
): WebGLUniformLocation | null {
  const loc = gl.getUniformLocation(program, name);
  if (loc === null) {
    console.warn(`Cannot find uniform <${name}>. It may have been optimized out.`);
  }
  return loc;
}

export const WebglCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Resize canvas to window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const gl = canvas.getContext("webgl2") as WebGL2RenderingContext | null;
    if (!gl) {
      console.error("Unable to initialize WebGL2.");
      return;
    }

    // Compile shaders and program
    let program: WebGLProgram;
    try {
      const v = compileShader(gl, vertexSource, gl.VERTEX_SHADER);
      const f = compileShader(gl, fragmentSource, gl.FRAGMENT_SHADER);

      program = gl.createProgram() as WebGLProgram;
      gl.attachShader(program, v);
      gl.attachShader(program, f);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const info = gl.getProgramInfoLog(program);
        throw new Error("Program link failed: " + info);
      }
      gl.useProgram(program);
    } catch (err) {
      console.error(err);
      return;
    }

    // Vertex data (full-screen rectangle using TRIANGLE_STRIP)
    const vertexData = new Float32Array([
      -1.0, 1.0, // top left
      -1.0, -1.0, // bottom left
      1.0, 1.0, // top right
      1.0, -1.0, // bottom right
    ]);

    const vertexDataBuffer = gl.createBuffer();
    if (!vertexDataBuffer) {
      console.error("Failed to create buffer");
      return;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexDataBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertexData, gl.STATIC_DRAW);

    // Attribute setup
    const positionHandle = getAttribLocationSafe(gl, program, "position");
    if (positionHandle >= 0) {
      gl.enableVertexAttribArray(positionHandle);
      gl.vertexAttribPointer(positionHandle, 2, gl.FLOAT, false, 2 * 4, 0);
    }

    // Uniforms
    const timeHandle = getUniformLocationSafe(gl, program, "time");
    const widthHandle = getUniformLocationSafe(gl, program, "width");
    const heightHandle = getUniformLocationSafe(gl, program, "height");

    // Set initial width/height uniforms
    if (widthHandle) gl.uniform1f(widthHandle, window.innerWidth);
    if (heightHandle) gl.uniform1f(heightHandle, window.innerHeight);

    gl.viewport(0, 0, canvas.width, canvas.height);

    // Handle resizing
    const onWindowResize = () => {
      resizeCanvas();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (widthHandle) gl.uniform1f(widthHandle, window.innerWidth);
      if (heightHandle) gl.uniform1f(heightHandle, window.innerHeight);
    };
    window.addEventListener("resize", onWindowResize);

    // Animation loop
    let time = 0.0;
    let lastFrame = Date.now();

    const draw = () => {
      const thisFrame = Date.now();
      time += (thisFrame - lastFrame) / 500;
      lastFrame = thisFrame;

      if (timeHandle) gl.uniform1f(timeHandle, time);

      // clear is optional here; shader covers full-screen
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafRef.current = requestAnimationFrame(draw);
    };

    // Start drawing
    rafRef.current = requestAnimationFrame(draw);

    // Cleanup on unmount
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onWindowResize);
      // Try to delete GL resources if possible
      try {
        if (program) {
          gl.useProgram(null);
          // shaders and buffers can be deleted if wanted
        }
      } catch (e) {
        // ignore
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="webgl-canvas"
      style={{
        display: "block",
        width: "100vw",
        height: "100vh",
        background: "#000",
        margin: 0,
      }}
    />
  );
};

export default WebglCanvas;
