import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MILESTONES_DATA } from '../../config/experienceData';

/**
 * AsteroidCanvas: Realistic 3D floating rocky asteroids with champagne metallic
 * orbital rings, orbiting fragments, and soft atmospheric lighting matching Section 04.
 * Coordinates are fully synchronized with the 6-milestone S-curve path.
 * Size increased for tactile presence (rockRadius: 58).
 * Active asteroid is highlighted with lustrous emissive rings and key spotlighting.
 */
export const AsteroidCanvas = ({
  activeIndex = 0,
  shipPoint = { x: 500, y: 200 },
  onSelectMilestone,
}) => {
  const mountRef = useRef(null);
  const activeRef = useRef(activeIndex);
  const shipPointRef = useRef(shipPoint);

  useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    shipPointRef.current = shipPoint;
  }, [shipPoint]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera Setup (Orthographic for exact SVG coordinate alignment)
    const scene = new THREE.Scene();

    const aspect = width / height;
    const frustumHeight = 1000;
    const frustumWidth = frustumHeight * aspect;
    const camera = new THREE.OrthographicCamera(
      -frustumWidth / 2,
      frustumWidth / 2,
      frustumHeight / 2,
      -frustumHeight / 2,
      0.1,
      3000
    );

    const initialCamX = (shipPointRef.current?.x || 500) - 500;
    const initialCamY = -((shipPointRef.current?.y || 200) - 500);
    camera.position.set(initialCamX, initialCamY, 800);
    camera.lookAt(initialCamX, initialCamY, 0);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // 3. Lighting: White Key + Warm Champagne Rim + Electric Cyan Fill + Dynamic Active Spot
    const sunLight = new THREE.DirectionalLight(0xffffff, 3.4);
    sunLight.position.set(400, 500, 600);
    scene.add(sunLight);

    const champagneRimLight = new THREE.DirectionalLight(0xf5e6be, 2.8);
    champagneRimLight.position.set(-500, -250, 400);
    scene.add(champagneRimLight);

    const cyanFillLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
    cyanFillLight.position.set(200, -350, 350);
    scene.add(cyanFillLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    // Dynamic spotlight highlighting the active orb
    const highlightSpot = new THREE.PointLight(0x38bdf8, 2.5, 600);
    highlightSpot.position.set(0, 0, 300);
    scene.add(highlightSpot);

    // Helper: Generate procedural noise-deformed rocky geometry for realistic craters
    const createRockyGeometry = (radius, detail = 4) => {
      const geo = new THREE.IcosahedronGeometry(radius, detail);
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();

      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const n1 = Math.sin(v.x * 0.08) * Math.cos(v.y * 0.08) * Math.sin(v.z * 0.08);
        const n2 = Math.sin(v.x * 0.16 + 1.2) * Math.cos(v.z * 0.16 + 0.8) * 0.5;
        const n3 = Math.cos(v.y * 0.32 + 2.1) * 0.25;
        const displacement = 1 + (n1 + n2 + n3) * 0.22;
        v.multiplyScalar(displacement);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    // Shared Materials
    const asteroidMat = new THREE.MeshStandardMaterial({
      color: 0x334460, // Rich deep slate blue with visible crater geometry
      roughness: 0.62,
      metalness: 0.35,
      bumpScale: 0.28,
    });

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xf5d77f, // Lustrous metallic champagne gold
      roughness: 0.16,
      metalness: 0.94,
      emissive: 0x997526,
      emissiveIntensity: 0.55,
    });

    const fragmentMat = new THREE.MeshStandardMaterial({
      color: 0x2d3748,
      roughness: 0.85,
      metalness: 0.3,
    });

    // 4. Build 6 Milestone Asteroid Systems (Scaled up: rockRadius = 58)
    const asteroidSystems = [];
    const rockRadius = 58;

    MILESTONES_DATA.forEach((milestone, idx) => {
      const group = new THREE.Group();
      const initialScale = idx === activeIndex ? 1.0 : 0.0001;
      group.scale.set(initialScale, initialScale, initialScale);
      group.visible = idx === activeIndex;

      // Convert SVG coordinates to Three.js centered space
      const worldX = milestone.asteroidPos.x - 500;
      const worldY = -(milestone.asteroidPos.y - 500);
      group.position.set(worldX, worldY, 0);

      // Main Asteroid Rock Sphere
      const rockGeo = createRockyGeometry(rockRadius, 4);
      const rockMesh = new THREE.Mesh(rockGeo, asteroidMat.clone());
      rockMesh.castShadow = true;
      group.add(rockMesh);

      // Metallic Champagne Orbital Ring
      const ringGeo = new THREE.TorusGeometry(rockRadius * 1.55, 2.8, 16, 90);
      const customRingMat = ringMat.clone();
      const ringMesh = new THREE.Mesh(ringGeo, customRingMat);
      ringMesh.rotation.x = Math.PI / 2.7;
      ringMesh.rotation.y = 0.22;
      group.add(ringMesh);

      // Floating Rock Fragment Cluster
      const fragmentGroup = new THREE.Group();
      const fragmentCount = 16;
      const fragments = [];

      for (let f = 0; f < fragmentCount; f++) {
        const fRadius = 2.6 + Math.random() * 4.2;
        const fGeo = createRockyGeometry(fRadius, 1);
        const fMesh = new THREE.Mesh(fGeo, fragmentMat);

        const fAngle = (f / fragmentCount) * Math.PI * 2 + Math.random() * 0.4;
        const fDist = rockRadius * 1.35 + Math.random() * 36;
        const fZ = (Math.random() - 0.5) * 28;

        fMesh.position.set(Math.cos(fAngle) * fDist, Math.sin(fAngle) * fDist * 0.55, fZ);
        fragmentGroup.add(fMesh);
        fragments.push({ mesh: fMesh, speed: 0.008 + Math.random() * 0.012, angle: fAngle, dist: fDist });
      }
      group.add(fragmentGroup);

      // Click Interaction Target
      const hitGeo = new THREE.SphereGeometry(rockRadius * 2.2, 12, 12);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { milestoneIndex: idx };
      group.add(hitMesh);

      scene.add(group);
      asteroidSystems.push({
        group,
        rockMesh,
        ringMesh,
        customRingMat,
        fragmentGroup,
        fragments,
        hitMesh,
        index: idx,
        targetScale: idx === activeIndex ? 1.0 : 0.0001,
      });
    });

    // 5. Raycasting for Clicking Asteroids
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerDown = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const hitMeshes = asteroidSystems.map((s) => s.hitMesh);
      const intersects = raycaster.intersectObjects(hitMeshes, false);

      if (intersects.length > 0) {
        const clickedIndex = intersects[0].object.userData.milestoneIndex;
        if (onSelectMilestone && clickedIndex !== undefined) {
          onSelectMilestone(clickedIndex);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    // 6. Smooth Animation Loop with Viewport Intersection Throttling
    let clock = new THREE.Clock();
    let isVisible = true;

    const animate = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Camera smoothly tracks shipPoint world position to center the current path coordinate
      const targetCamX = (shipPointRef.current?.x || 500) - 500;
      const targetCamY = -((shipPointRef.current?.y || 200) - 500);

      camera.position.x += (targetCamX - camera.position.x) * 0.12;
      camera.position.y += (targetCamY - camera.position.y) * 0.12;
      camera.lookAt(camera.position.x, camera.position.y, 0);

      // Animate active and inactive asteroid scaling, rotation & dynamic highlights
      const curActive = activeRef.current;

      asteroidSystems.forEach((system) => {
        const isActive = system.index === curActive;
        const targetScale = isActive ? 1.0 : 0.0001;

        // Smooth scale lerp
        system.group.scale.x += (targetScale - system.group.scale.x) * 0.12;
        system.group.scale.y = system.group.scale.x;
        system.group.scale.z = system.group.scale.x;
        system.group.visible = system.group.scale.x > 0.01;

        if (system.group.visible) {
          // Slow tumbling rotation
          system.rockMesh.rotation.y += 0.28 * delta;
          system.rockMesh.rotation.x += 0.14 * delta;

          // Gentle ring wobble
          system.ringMesh.rotation.z = Math.sin(time * 0.75 + system.index) * 0.08;

          // Highlight emissive boost on active ring
          const targetEmissive = isActive ? 0.85 : 0.35;
          system.customRingMat.emissiveIntensity +=
            (targetEmissive - system.customRingMat.emissiveIntensity) * 0.1;

          if (isActive) {
            highlightSpot.position.set(system.group.position.x, system.group.position.y, 250);
          }

          // Orbiting fragments
          system.fragments.forEach((frag) => {
            frag.angle += frag.speed;
            frag.mesh.position.x = Math.cos(frag.angle) * frag.dist;
            frag.mesh.position.y = Math.sin(frag.angle) * frag.dist * 0.55;
            frag.mesh.rotation.x += 0.02;
            frag.mesh.rotation.y += 0.03;
          });
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      const newAspect = newW / newH;
      camera.left = (-frustumHeight * newAspect) / 2;
      camera.right = (frustumHeight * newAspect) / 2;
      camera.top = frustumHeight / 2;
      camera.bottom = -frustumHeight / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    // Pause WebGL rendering loop when Mission Log is outside viewport
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animationFrameId) {
          animationFrameId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    if (mountRef.current) {
      intersectionObserver.observe(mountRef.current);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      intersectionObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      if (renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onSelectMilestone]);

  return <div ref={mountRef} className="asteroid-three-container" aria-hidden="true" />;
};
