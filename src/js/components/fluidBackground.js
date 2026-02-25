import * as THREE from 'three';

export function initFluidBackground() {
  const container = document.createElement('div');
  container.id = 'webgl-fluid-bg';
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100vw';
  container.style.height = '100vh';
  container.style.zIndex = '-1';
  container.style.pointerEvents = 'none';
  // Insert exactly behind the body, before the main app
  document.body.insertBefore(container, document.body.firstChild);

  const scene = new THREE.Scene();
  // Using beige to match the CSS variables --color-bg
  scene.background = new THREE.Color(0xF5F2EE);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Shader Uniforms for Time and Mouse
  const uniforms = {
    u_time: { value: 0.0 },
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
  };

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `;

  // Abstract liquid ripple shader mimicking gentle harbor water
  const fragmentShader = `
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform vec2 u_resolution;
    varying vec2 vUv;

    // Classic Perlin 2D Noise
    vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }
    float cnoise(vec2 P) {
      vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
      vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
      Pi = mod(Pi, 289.0); // To avoid truncation effects in permutation
      vec4 ix = Pi.xzxz;
      vec4 iy = Pi.yyww;
      vec4 fx = Pf.xzxz;
      vec4 fy = Pf.yyww;
      vec4 i = permute(permute(ix) + iy);
      vec4 gx = 2.0 * fract(i * 0.0243902439) - 1.0; // 1/41 = 0.024...
      vec4 gy = abs(gx) - 0.5;
      vec4 tx = floor(gx + 0.5);
      gx = gx - tx;
      vec2 g00 = vec2(gx.x,gy.x);
      vec2 g10 = vec2(gx.y,gy.y);
      vec2 g01 = vec2(gx.z,gy.z);
      vec2 g11 = vec2(gx.w,gy.w);
      vec4 norm = 1.79284291400159 - 0.85373472095314 * 
        vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
      g00 *= norm.x;
      g01 *= norm.y;
      g10 *= norm.z;
      g11 *= norm.w;
      float n00 = dot(g00, vec2(fx.x, fy.x));
      float n10 = dot(g10, vec2(fx.y, fy.y));
      float n01 = dot(g01, vec2(fx.z, fy.z));
      float n11 = dot(g11, vec2(fx.w, fy.w));
      vec2 fade_xy = fade(Pf.xy);
      vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
      float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
      return 2.3 * n_xy;
    }

    void main() {
      // Normalize coordinates
      vec2 st = gl_FragCoord.xy / u_resolution.xy;
      st.x *= u_resolution.x / u_resolution.y;

      // Mouse displacement
      vec2 mouseDist = st - (u_mouse * vec2(u_resolution.x / u_resolution.y, 1.0));
      float mouseGlow = exp(-dot(mouseDist, mouseDist) * 5.0);

      vec2 noiseCoord = st * 3.0;
      float time = u_time * 0.4;
      
      // Noise layers for water texture and wave shape
      float n = cnoise(noiseCoord + vec2(time * 0.2, -time * 0.1));
      float n2 = cnoise(noiseCoord * 5.0 - vec2(time * 0.4, time * 0.3));
      
      // The wave rolls diagonally across the screen
      float wavePosition = (st.x + st.y) * 2.0;
      
      // Tide moves back and forth
      float tide = sin(time * 0.8) * 0.5 + 0.5; // 0.0 to 1.0
      
      // Wave edge combines position, noise, and tide
      float waveEdge = wavePosition - (tide * 1.5) + n * 0.8 + n2 * 0.2;
      
      // Mouse pushes the water
      waveEdge -= mouseGlow * 0.5;
      
      // Colors
      vec3 colorSand = vec3(0.96, 0.95, 0.93); // Light beige sand (#F5F2EE)
      vec3 colorWetSand = vec3(0.88, 0.85, 0.82); // Darker wet sand
      vec3 colorWater = vec3(0.35, 0.75, 0.85); // Shallow cyan water
      vec3 colorDeepWater = vec3(0.05, 0.3, 0.5); // Deep blue water
      vec3 colorFoam = vec3(1.0, 1.0, 1.0); // Sea foam
      
      // Masks
      float waterMask = smoothstep(1.5, 1.8, waveEdge);
      float wetSandMask = smoothstep(0.8, 1.5, waveEdge) - waterMask;
      float foamMask = smoothstep(1.6, 1.9, waveEdge) - smoothstep(1.9, 2.3, waveEdge);
      
      // Add extra foam texture using high frequency noise
      float foamTexture = cnoise(st * 20.0 + time) * 0.5 + 0.5;
      foamMask *= (foamTexture * 0.8 + 0.2);
      
      float depthMask = smoothstep(2.5, 4.0, waveEdge);
      
      // Mix colors
      vec3 finalColor = colorSand; // Base is dry sand
      finalColor = mix(finalColor, colorWetSand, wetSandMask); // Add wet sand up to the water edge
      finalColor = mix(finalColor, colorWater, waterMask); // Add shallow water
      finalColor = mix(finalColor, colorDeepWater, depthMask); // Add deep water gradient
      
      // Add foam on top
      finalColor = mix(finalColor, colorFoam, foamMask * waterMask * 1.5); // Boost white foam
      
      // Mouse interaction adds ripples/foam
      finalColor = mix(finalColor, colorFoam, mouseGlow * 0.4 * waterMask);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  // Event Listeners
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
  });

  // Smooth mouse tracking for the shader
  let targetMouse = new THREE.Vector2(0.5, 0.5);
  window.addEventListener('mousemove', (e) => {
    // Normalize mouse across screen
    targetMouse.x = e.clientX / window.innerWidth;
    // Y is inverted in WebGL
    targetMouse.y = 1.0 - (e.clientY / window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    // Ease mouse towards target for fluid feel
    uniforms.u_mouse.value.lerp(targetMouse, 0.05);
    uniforms.u_time.value = clock.getElapsedTime();

    renderer.render(scene, camera);
  }

  animate();
}
