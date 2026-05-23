// bg.js - Three.js Animated Background

// 1. Initialize Scene, Camera, and Renderer
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75, // Field of view
    window.innerWidth / window.innerHeight, // Aspect ratio
    0.1, // Near clipping plane
    1000 // Far clipping plane
);
camera.position.z = 30;

// Create WebGLRenderer with transparent background and antialiasing
const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Safely use devicePixelRatio for performance

// Apply canvas styling directly
renderer.domElement.style.position = 'fixed';
renderer.domElement.style.top = '0';
renderer.domElement.style.left = '0';
renderer.domElement.style.width = '100%';
renderer.domElement.style.height = '100%';
renderer.domElement.style.zIndex = '-1';
renderer.domElement.style.pointerEvents = 'none';

// Append renderer to body
document.body.appendChild(renderer.domElement);

// 2. Create the 3D Object (Torus Knot)
const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
const material = new THREE.MeshStandardMaterial({
    color: 0x00ffff,
    emissive: 0x00ffff,
    emissiveIntensity: 0.5,
    metalness: 0.8,
    roughness: 0.2,
    flatShading: false
});

const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// 3. Add Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Soft futuristic glow
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(20, 20, 20);
scene.add(pointLight);

// 4. Handle Window Resize
window.addEventListener('resize', () => {
    // Update camera aspect ratio
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Update renderer size
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// 5. Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Slowly rotate on X and Y axes
    torusKnot.rotation.x += 0.005;
    torusKnot.rotation.y += 0.005;

    // Render the scene
    renderer.render(scene, camera);
}

// Start animation
animate();
