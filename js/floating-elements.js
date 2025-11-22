// Floating 3D Elements
const floatingContainer = document.getElementById('floating-elements-container');
const isMobile = window.innerWidth < 768;

// Disable on mobile for performance
if (floatingContainer && !isMobile) {
    // Setup Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // Set style for fixed background behavior
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.zIndex = '-2';
    renderer.domElement.style.pointerEvents = 'none';

    floatingContainer.appendChild(renderer.domElement);

    // Materials
    const wireframeMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.05
    });

    // Shapes
    const shapes = [];
    const geometries = [
        new THREE.IcosahedronGeometry(2, 0),
        new THREE.TorusGeometry(1.5, 0.4, 8, 50), // Reduced segments
        new THREE.OctahedronGeometry(2),
        new THREE.SphereGeometry(1.5, 8, 8) // Reduced segments
    ];

    // Create shapes - reduced count
    for (let i = 0; i < 6; i++) { // Only 6 shapes
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const mesh = new THREE.Mesh(geometry, wireframeMaterial);

        // Random position
        mesh.position.x = (Math.random() - 0.5) * 40;
        mesh.position.y = (Math.random() - 0.5) * 40;
        mesh.position.z = (Math.random() - 0.5) * 20;

        // Random rotation
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        scene.add(mesh);
        shapes.push({
            mesh: mesh,
            speedRot: (Math.random() - 0.5) * 0.008, // Slower rotation
            initialY: mesh.position.y
        });
    }

    // Animation
    let lastFrame = Date.now();

    const animate = () => {
        const now = Date.now();
        const delta = (now - lastFrame) / 1000;
        lastFrame = now;

        shapes.forEach(shape => {
            // Rotate
            shape.mesh.rotation.x += shape.speedRot;
            shape.mesh.rotation.y += shape.speedRot;

            // Float
            shape.mesh.position.y = shape.initialY + Math.sin(now * 0.001 + shape.mesh.position.x) * 2;
        });

        // Parallax based on scroll - throttled
        const scrollY = window.scrollY;
        camera.position.y = -scrollY * 0.008;

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };

    animate();

    // Resize - debounced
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
