// Hero Section Particle System
const heroContainer = document.getElementById('hero-canvas-container');

if (heroContainer) {
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // Cap pixel ratio
    heroContainer.appendChild(renderer.domElement);

    // Particles - fewer on mobile
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = isMobile ? 1000 : 2000; // Reduced from 3000

    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 150;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    // Material
    const particlesMaterial = new THREE.PointsMaterial({
        size: isMobile ? 0.3 : 0.2,
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    // Mesh
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Mouse interaction - throttled
    let mouseX = 0;
    let mouseY = 0;

    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    // Throttle mouse tracking for better performance
    let lastMouseUpdate = 0;
    document.addEventListener('mousemove', (event) => {
        const now = Date.now();
        if (now - lastMouseUpdate > 50) { // Throttle to ~20fps
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
            lastMouseUpdate = now;
        }
    });

    // Animation Loop
    let lastFrame = Date.now();

    const animate = () => {
        const now = Date.now();
        const delta = (now - lastFrame) / 1000;
        lastFrame = now;

        targetX = mouseX * 0.0003;
        targetY = mouseY * 0.0003;

        // Rotate slowly
        particlesMesh.rotation.y += delta * 0.05;

        // Mouse parallax easing
        particlesMesh.rotation.y += 0.02 * (targetX - particlesMesh.rotation.y);
        particlesMesh.rotation.x += 0.02 * (targetY - particlesMesh.rotation.x);

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };

    animate();

    // Resize handler - debounced
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }, 250);
    });
}
