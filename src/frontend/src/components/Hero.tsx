import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function ParticleCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // Graceful degrade: skip if reduced motion or low-end device
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isLowEnd =
      navigator.hardwareConcurrency !== undefined &&
      navigator.hardwareConcurrency <= 2;
    if (prefersReducedMotion || isLowEnd) return;

    const W = el.clientWidth || window.innerWidth;
    const H = el.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
    camera.position.z = 80;

    const COUNT = 180;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT);
    const sizes = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 160;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      velocities[i] = 0.04 + Math.random() * 0.12;
      sizes[i] = 0.8 + Math.random() * 2.2;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      color: 0xd8c3a5,
      size: 1.6,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Subtle ambient light orbs
    const orbGeo = new THREE.SphereGeometry(2, 8, 8);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0xd8c3a5,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
    });
    const orbs: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const orb = new THREE.Mesh(orbGeo, orbMat.clone());
      orb.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 20,
      );
      (orb.userData as { vy: number }).vy = 0.03 + Math.random() * 0.06;
      scene.add(orb);
      orbs.push(orb);
    }

    let animId: number;
    const pos = geometry.attributes.position as THREE.BufferAttribute;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      for (let i = 0; i < COUNT; i++) {
        pos.array[i * 3 + 1] += velocities[i];
        if ((pos.array as Float32Array)[i * 3 + 1] > 60)
          (pos.array as Float32Array)[i * 3 + 1] = -60;
      }
      pos.needsUpdate = true;
      for (const orb of orbs) {
        orb.position.y += (orb.userData as { vy: number }).vy;
        if (orb.position.y > 50) orb.position.y = -50;
      }
      particles.rotation.y += 0.00035;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  const [pressed, setPressed] = useState(false);

  const handleBookClick = () => {
    const el = document.querySelector("#booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center px-5 overflow-hidden"
      style={{
        background:
          "linear-gradient(rgba(0,0,0,0.52),rgba(0,0,0,0.62)), url('/assets/generated/hero-salon.dim_1600x900.jpg') center/cover no-repeat",
      }}
      data-ocid="hero.section"
    >
      {/* Three.js particle canvas */}
      <ParticleCanvas />

      <div
        className="hero-fade-in max-w-4xl mx-auto text-white relative z-10"
        data-ocid="hero.content"
        data-parallax="-0.08"
      >
        <p
          className="uppercase tracking-[0.35em] text-sm font-medium mb-4"
          style={{ color: "#d8c3a5" }}
        >
          Premium Indian Style Salon
        </p>
        <h2
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
          style={{
            textShadow:
              "0 1px 0 rgba(0,0,0,0.8), 0 2px 0 rgba(0,0,0,0.7), 0 3px 0 rgba(0,0,0,0.6), 0 4px 0 rgba(0,0,0,0.5), 0 5px 0 rgba(0,0,0,0.4), 0 8px 15px rgba(0,0,0,0.6), 0 15px 35px rgba(0,0,0,0.5)",
          }}
        >
          Luxury Indian Style
          <br />
          Salon Experience
        </h2>
        <p className="text-base md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto opacity-90">
          Premium Hair Care, Stylish Haircuts, Grooming, Hair Colour, Spa &amp;
          Personal Care with Modern 3D Luxury Feel.
        </p>
        <button
          type="button"
          onClick={handleBookClick}
          onMouseDown={() => setPressed(true)}
          onMouseUp={() => setPressed(false)}
          onMouseLeave={() => setPressed(false)}
          className="inline-block px-10 py-4 rounded-full font-semibold text-base text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{
            background: "#1b4332",
            boxShadow: pressed
              ? "0 2px 6px rgba(0,0,0,0.45), inset 0 3px 8px rgba(0,0,0,0.35)"
              : "0 6px 0 #0f2a1e, 0 10px 30px rgba(0,0,0,0.45), 0 18px 40px rgba(0,0,0,0.3)",
            transform: pressed
              ? "translateY(4px) scale(0.97)"
              : "translateY(0) scale(1)",
            transition: "all 0.12s cubic-bezier(0.4,0,0.2,1)",
          }}
          data-ocid="hero.book_button"
        >
          Book Your Seat
        </button>
      </div>
    </section>
  );
}
