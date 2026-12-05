import { useEffect, useRef } from 'react'

export default function GrainientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const config = {
      grainStrength: 0.00,
      animationSpeed: 0.2,
      colors: {
        light: { bg: '#EBEBF0', c1: '#D9CCE6', c2: '#CCE0EB' },
        dark: { bg: '#05050D', c1: '#260D40', c2: '#0D2633' },
      },
    }

    const gl = canvas.getContext('webgl')
    if (!gl) {
      console.warn('WebGL not supported, gradient disabled.')
      return
    }

    const vsSource = `
      attribute vec4 a_position;
      void main() {
        gl_Position = a_position;
      }
    `

    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform float u_speed;
      uniform float u_grain;
      uniform vec3 u_bg;
      uniform vec3 u_c1;
      uniform vec3 u_c2;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
      }

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        float t = u_time * u_speed;
        vec2 p1 = vec2(0.5 + 0.4 * sin(t), 0.5 + 0.4 * cos(t * 0.8));
        vec2 p2 = vec2(0.5 + 0.4 * cos(t * 1.2), 0.5 + 0.4 * sin(t * 0.9));
        vec3 bg = u_bg;
        vec3 color1 = u_c1;
        vec3 color2 = u_c2;
        float d1 = distance(st, p1);
        float d2 = distance(st, p2);
        vec3 color = bg;
        color = mix(color, color1, smoothstep(0.8, 0.0, d1));
        color = mix(color, color2, smoothstep(0.8, 0.0, d2));
        float noise = random(st + t);
        color += (noise - 0.5) * u_grain;
        gl_FragColor = vec4(color, 1.0);
      }
    `

    function createShader(type, source) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null
      return shader
    }

    const vs = createShader(gl.VERTEX_SHADER, vsSource)
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource)
    const program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)

    const positionLocation = gl.getAttribLocation(program, 'a_position')
    const resolutionLocation = gl.getUniformLocation(program, 'u_resolution')
    const timeLocation = gl.getUniformLocation(program, 'u_time')
    const speedLocation = gl.getUniformLocation(program, 'u_speed')
    const grainLocation = gl.getUniformLocation(program, 'u_grain')
    const bgLocation = gl.getUniformLocation(program, 'u_bg')
    const c1Location = gl.getUniformLocation(program, 'u_c1')
    const c2Location = gl.getUniformLocation(program, 'u_c2')

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    let currentTheme = null
    let cachedColors = { bg: [0, 0, 0], c1: [0, 0, 0], c2: [0, 0, 0] }

    function hexToWebgl(hex) {
      hex = hex.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (m, r, g, b) => r + r + g + g + b + b)
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      if (!result) return [0, 0, 0]
      return [
        parseInt(result[1], 16) / 255,
        parseInt(result[2], 16) / 255,
        parseInt(result[3], 16) / 255,
      ]
    }

    let rafId = null
    let active = true

    function render(time) {
      if (!active) return

      if (
        canvas.width !== canvas.clientWidth ||
        canvas.height !== canvas.clientHeight
      ) {
        canvas.width = canvas.clientWidth
        canvas.height = canvas.clientHeight
        gl.viewport(0, 0, canvas.width, canvas.height)
      }

      gl.useProgram(program)
      gl.enableVertexAttribArray(positionLocation)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

      gl.uniform2f(resolutionLocation, canvas.width, canvas.height)
      gl.uniform1f(timeLocation, time * 0.001)

      const themeAttr = document.documentElement.getAttribute('data-theme')
      if (themeAttr !== currentTheme) {
        currentTheme = themeAttr
        const isDark = currentTheme === 'dark'
        const palette = isDark ? config.colors.dark : config.colors.light
        cachedColors.bg = hexToWebgl(palette.bg)
        cachedColors.c1 = hexToWebgl(palette.c1)
        cachedColors.c2 = hexToWebgl(palette.c2)
      }

      gl.uniform1f(speedLocation, config.animationSpeed)
      gl.uniform1f(grainLocation, config.grainStrength)
      gl.uniform3fv(bgLocation, cachedColors.bg)
      gl.uniform3fv(c1Location, cachedColors.c1)
      gl.uniform3fv(c2Location, cachedColors.c2)

      gl.drawArrays(gl.TRIANGLES, 0, 6)
      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      active = false
      if (rafId) cancelAnimationFrame(rafId)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 w-full h-full overflow-hidden"
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  )
}
