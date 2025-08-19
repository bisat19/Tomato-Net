import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- FUNGSI UTAMA ---
function main() {
    const container = document.getElementById('tomato-viewer');
    if (!container) return;

    // 1. Scene, Camera, dan Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0.1, 1.0, 1.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 2. Pencahayaan
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // 3. Muat Model GLTF dan Beri Warna Spesifik
    const loader = new GLTFLoader();
    loader.load('uploads_files_4564576_Tomato.glb', (gltf) => {
        const model = gltf.scene;
        
        // ## PERBAIKAN: Buat dua material warna ##
        const redMaterial = new THREE.MeshStandardMaterial({ color: 0xcc0000 }); // Merah Tomat
        const greenMaterial = new THREE.MeshStandardMaterial({ color: 0x006400 }); // Hijau Daun (lebih gelap)

        // Terapkan material berdasarkan nama mesh
        model.traverse((child) => {
            if (child.isMesh) {
                // Jika nama mesh mengandung kata 'leaf', beri warna hijau
                if (child.name.includes('leaf')) {
                    child.material = greenMaterial;
                } 
                // Jika tidak, beri warna merah
                else {
                    child.material = redMaterial;
                }
            }
        });
        
        // Atur posisi dan skala
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center);
        model.position.y = -0.3;
        model.scale.set(18, 18, 18);
        
        scene.add(model);

    }, undefined, (error) => {
        console.error('An error happened while loading the model:', error);
    });

    // 4. Kontrol Orbit
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.5;
    controls.target.set(0, 0, 0);

    // 5. Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // 6. Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// --- FUNGSI TAMBAHAN (TETAP SAMA) ---
function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(navItem => navItem.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    const particleCount = window.innerWidth <= 768 ? 25 : 50;
    if (particlesContainer.children.length > 0) return;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 6}s`;
        particle.style.animationDuration = `${6 + Math.random() * 4}s`;
        particlesContainer.appendChild(particle);
    }
}

// --- JALANKAN SEMUA SAAT HALAMAN SIAP ---
document.addEventListener('DOMContentLoaded', () => {
    main();
    createParticles();
});