// 3D Loader with Three.js
const loaderElement = document.getElementById('loader');
const loaderCanvas = document.getElementById('loader-canvas');
const progressFill = document.querySelector('.progress-fill');
const loaderPercent = document.querySelector('.loader-percent');

if (loaderCanvas) {
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    loaderCanvas.appendChild(renderer.domElement);

    // Create geometry particles forming "R" shape
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);

    // Create particles in a circular pattern that will morph
    for (let i = 0; i < particlesCount * 3; i += 3) {
        const angle = (i / 3) * 0.1;
        const radius = 5 + Math.random() * 3;

        posArray[i] = Math.cos(angle) * radius;
        posArray[i + 1] = Math.sin(angle) * radius;
        posArray[i + 2] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.08,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Add geometric shapes
    const shapes = [];
    const geometries = [
        new THREE.OctahedronGeometry(1.5, 0),
        new THREE.IcosahedronGeometry(1.2, 0),
        new THREE.TetrahedronGeometry(1.3, 0)
    ];

    for (let i = 0; i < 3; i++) {
        const geometry = geometries[i];
        const material = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        const mesh = new THREE.Mesh(geometry, material);

        const angle = (i / 3) * Math.PI * 2;
        mesh.position.x = Math.cos(angle) * 4;
        mesh.position.y = Math.sin(angle) * 4;
        mesh.position.z = -2;

        scene.add(mesh);
        shapes.push(mesh);
    }

    // Animation
    let progress = 0;
    const duration = 3000; // 3 seconds
    const startTime = Date.now();

    const animate = () => {
        const elapsed = Date.now() - startTime;
        progress = Math.min(elapsed / duration, 1);

        // Update progress bar
        progressFill.style.width = `${progress * 100}%`;
        loaderPercent.textContent = `${Math.floor(progress * 100)}%`;

        // Rotate particles
        particlesMesh.rotation.y += 0.01;
        particlesMesh.rotation.x = Math.sin(elapsed * 0.001) * 0.2;

        // Rotate shapes
        shapes.forEach((shape, i) => {
            shape.rotation.x += 0.01;
            shape.rotation.y += 0.015;

            // Pulsing effect
            const scale = 1 + Math.sin(elapsed * 0.003 + i) * 0.1;
            shape.scale.set(scale, scale, scale);
        });

        // Particle wave effect
        const positions = particlesGeometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] = Math.sin(elapsed * 0.002 + positions[i] * 0.5) * 2;
        }
        particlesGeometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Fade out loader
            setTimeout(() => {
                loaderElement.style.opacity = '0';
                setTimeout(() => {
                    loaderElement.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 600);
            }, 300);
        }
    };

    // Hide page scroll during loading
    document.body.style.overflow = 'hidden';
    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
