import React, { useRef, useEffect, useState, useCallback } from 'react';
import { X, Sparkles, Move, Info, CheckCircle2 } from 'lucide-react';
import { TechLogo } from './TechLogos';

/**
 * 13 Verified Technologies divided into 3 Progressive Batches
 * Sourced strictly from PORTOFOLIO_DATA.md — zero fake or invented skills.
 */
const SKILL_BATCHES = {
  batch1: [
    {
      id: 'python',
      name: 'Python',
      batch: 1,
      category: 'Programming Languages',
      role: 'Core AI/ML Pipelines, FastAPI & Algorithmic Systems',
      impactXPercent: 0.50,
      targetRestingXPercent: 0.50,
      targetRestingYPercent: 0.40,
      accentColor: '#3776ab',
    },
    {
      id: 'react',
      name: 'React',
      batch: 1,
      category: 'Frontend Development',
      role: 'High-Performance Interactive SPAs & Three.js UI',
      impactXPercent: 0.22,
      targetRestingXPercent: 0.22,
      targetRestingYPercent: 0.28,
      accentColor: '#61dafb',
    },
    {
      id: 'node',
      name: 'Node.js',
      batch: 1,
      category: 'Backend Development',
      role: 'Asynchronous APIs, Express.js & Microservices',
      impactXPercent: 0.16,
      targetRestingXPercent: 0.16,
      targetRestingYPercent: 0.48,
      accentColor: '#5fa04e',
    },
    {
      id: 'java',
      name: 'Java (17+)',
      batch: 1,
      category: 'Programming Languages',
      role: 'Spring Boot Microservices & Enterprise Architecture',
      impactXPercent: 0.82,
      targetRestingXPercent: 0.82,
      targetRestingYPercent: 0.32,
      accentColor: '#ea2d2e',
    },
  ],
  batch2: [
    {
      id: 'angular',
      name: 'Angular',
      batch: 2,
      category: 'Frontend Development',
      role: 'Enterprise Claimora Forensic Investigation Platform',
      impactXPercent: 0.62,
      targetRestingXPercent: 0.62,
      targetRestingYPercent: 0.20,
      accentColor: '#dd0031',
    },
    {
      id: 'docker',
      name: 'Docker',
      batch: 2,
      category: 'DevOps & Tools',
      role: 'Containerization across Microservices & Production',
      impactXPercent: 0.68,
      targetRestingXPercent: 0.68,
      targetRestingYPercent: 0.46,
      accentColor: '#2496ed',
    },
    {
      id: 'tensorflow',
      name: 'TensorFlow',
      batch: 2,
      category: 'AI / Machine Learning',
      role: '1D-CNN Brainwave Signal Classification & Models',
      impactXPercent: 0.30,
      targetRestingXPercent: 0.30,
      targetRestingYPercent: 0.58,
      accentColor: '#ff6f00',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      batch: 2,
      category: 'Databases',
      role: 'Document Store for Multi-Agent Digital Twins & Raaही',
      impactXPercent: 0.82,
      targetRestingXPercent: 0.82,
      targetRestingYPercent: 0.60,
      accentColor: '#47a248',
    },
    {
      id: 'github',
      name: 'Git & GitHub',
      batch: 2,
      category: 'DevOps & Tools',
      role: 'Version Control, Collaborative Architecture & CI/CD',
      impactXPercent: 0.60,
      targetRestingXPercent: 0.60,
      targetRestingYPercent: 0.64,
      accentColor: '#ffffff',
    },
  ],
  batch3: [
    {
      id: 'typescript',
      name: 'TypeScript',
      batch: 3,
      category: 'Programming Languages',
      role: 'Strict Type Safety across Next.js & Spring Boot',
      impactXPercent: 0.38,
      targetRestingXPercent: 0.38,
      targetRestingYPercent: 0.20,
      accentColor: '#3178c6',
    },
    {
      id: 'next',
      name: 'Next.js 16',
      batch: 3,
      category: 'Frontend Development',
      role: 'Server Components, SSR & Lakshya Platform',
      impactXPercent: 0.34,
      targetRestingXPercent: 0.34,
      targetRestingYPercent: 0.40,
      accentColor: '#ffffff',
    },
    {
      id: 'postgres',
      name: 'PostgreSQL',
      batch: 3,
      category: 'Databases',
      role: 'Relational Schemas, Constraints & Audit Chains',
      impactXPercent: 0.74,
      targetRestingXPercent: 0.74,
      targetRestingYPercent: 0.24,
      accentColor: '#336791',
    },
    {
      id: 'gemini',
      name: 'Google Gemini AI',
      batch: 3,
      category: 'AI / Machine Learning',
      role: 'Saathi Contextual Study Companion & LLMs',
      impactXPercent: 0.46,
      targetRestingXPercent: 0.46,
      targetRestingYPercent: 0.62,
      accentColor: '#4285f4',
    },
  ],
};

// Size scale hierarchy: Large (latest), Medium (previous), Small (first)
const SIZE_SCALE = {
  large: 58,
  medium: 46,
  small: 36,
};

export const LunarMeteorCanvas = ({ scrollProgress = 0 }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Active bubbles rendered in DOM for interaction
  const [activeBubbles, setActiveBubbles] = useState([]);
  const [activeStage, setActiveStage] = useState(0); // 0, 1, 2, 3
  const [selectedSkill, setSelectedSkill] = useState(null);

  // References for 60fps direct DOM updating
  const bubbleElsRef = useRef({});

  // Physics simulation state ref
  const simRef = useRef({
    bubbles: [],
    meteors: [],
    impacts: [],
    sparks: [],
    stars: [],
    spawnedBatches: { batch1: false, batch2: false, batch3: false },
    activeStage: 0,
    width: 0,
    height: 0,
    animId: null,
    dragState: null,
  });

  // Calculate target radius for a bubble based on its batch and current active stage
  const getTargetRadiusForSkill = useCallback((skillBatch, currentStage, screenW) => {
    const scaleFactor = screenW < 480 ? 0.52 : screenW < 768 ? 0.68 : screenW < 1024 ? 0.85 : 1.0;
    
    // Latest batch = Large, Previous = Medium, Earliest = Small
    let baseR = SIZE_SCALE.large;
    if (currentStage === 2) {
      if (skillBatch === 1) baseR = SIZE_SCALE.medium;
      if (skillBatch === 2) baseR = SIZE_SCALE.large;
    } else if (currentStage === 3) {
      if (skillBatch === 1) baseR = SIZE_SCALE.small;
      if (skillBatch === 2) baseR = SIZE_SCALE.medium;
      if (skillBatch === 3) baseR = SIZE_SCALE.large;
    }
    return Math.round(baseR * scaleFactor);
  }, []);

  // Launch a simultaneous meteor batch
  const launchSimultaneousBatch = useCallback(
    (skillsBatch, stageNum) => {
      const sim = simRef.current;
      const w = sim.width || window.innerWidth || 1200;
      const h = sim.height || 720;
      const surfaceY = h * 0.84; // Lunar horizon at 84%

      // Update simulation active stage
      sim.activeStage = stageNum;
      setActiveStage(stageNum);

      // Smoothly update target radii of all existing bubbles based on new stage
      sim.bubbles.forEach((b) => {
        b.targetRadius = getTargetRadiusForSkill(b.batch, stageNum, w);
        b.mass = b.targetRadius;
      });

      // Launch all meteors in this batch simultaneously from different positions & angles!
      skillsBatch.forEach((skill, idx) => {
        const targetRadius = getTargetRadiusForSkill(skill.batch, stageNum, w);
        const targetX = w * skill.impactXPercent;
        const targetY = surfaceY;

        // Varied diagonal trajectories: angle between 48° and 58°
        const deltaY = targetY - (-40);
        const angleFactor = 0.58 + (idx % 3) * 0.08;
        const deltaX = deltaY * angleFactor;
        const startX = targetX - deltaX + (Math.random() - 0.5) * 40;
        const startY = -40 - Math.random() * 60;

        const travelDist = Math.hypot(targetX - startX, targetY - startY);
        // High simultaneous speed so they fall together within ~25 frames
        const speed = 21 + Math.random() * 4;
        const totalFrames = Math.max(22, Math.round(travelDist / speed));

        sim.meteors.push({
          id: `meteor-${skill.id}-${Date.now()}-${idx}`,
          skill: { ...skill, targetRadius },
          startX,
          startY,
          currentX: startX,
          currentY: startY,
          targetX,
          targetY,
          vx: (targetX - startX) / totalFrames,
          vy: (targetY - startY) / totalFrames,
          framesRemaining: totalFrames,
          length: 110 + Math.random() * 40,
          brightness: 0.9 + Math.random() * 0.1,
          delay: Math.random() * 60, // Minimal delay: true simultaneous shower!
          bornAt: Date.now(),
        });
      });

      // Pre-seed bubbles in simulation state at target impact point with 0 radius & opacity
      // to guarantee zero chance of mounting or clustering at (0, 0)
      skillsBatch.forEach((skill) => {
        const targetRadius = getTargetRadiusForSkill(skill.batch, stageNum, w);
        const targetX = w * skill.impactXPercent;
        const targetY = surfaceY;

        const existingIdx = sim.bubbles.findIndex((b) => b.id === skill.id);
        if (existingIdx === -1) {
          sim.bubbles.push({
            id: skill.id,
            name: skill.name,
            batch: skill.batch,
            category: skill.category,
            role: skill.role,
            accentColor: skill.accentColor,
            x: targetX,
            y: targetY,
            vx: 0,
            vy: 0,
            targetRestingX: w * skill.targetRestingXPercent,
            targetRestingY: h * skill.targetRestingYPercent,
            currentRadius: 0,
            targetRadius,
            mass: targetRadius,
            opacity: 0,
            isAscending: false,
            isDragging: false,
            hasImpacted: false,
          });
        }
      });

      // Add to React active bubbles list for DOM rendering
      setActiveBubbles((prev) => {
        const existingIds = new Set(prev.map((s) => s.id));
        const newToAdd = skillsBatch.filter((s) => !existingIds.has(s.id));
        return [...prev, ...newToAdd];
      });
    },
    [getTargetRadiusForSkill]
  );

  // Monitor Scroll Progress to trigger the 3 Progressive Batches
  useEffect(() => {
    const sim = simRef.current;

    let currentStage = 0;
    if (scrollProgress >= 0.70) currentStage = 3;
    else if (scrollProgress >= 0.38) currentStage = 2;
    else if (scrollProgress >= 0.06) currentStage = 1;

    // Stage 1: Triggered when visitor scrolls into Skills (threshold >= 0.06)
    if (currentStage >= 1 && !sim.spawnedBatches.batch1) {
      sim.spawnedBatches.batch1 = true;
      launchSimultaneousBatch(SKILL_BATCHES.batch1, 1);
    }

    // Stage 2: Triggered as visitor scrolls further (threshold >= 0.38)
    if (currentStage >= 2 && !sim.spawnedBatches.batch2) {
      sim.spawnedBatches.batch2 = true;
      launchSimultaneousBatch(SKILL_BATCHES.batch2, 2);
    }

    // Stage 3: Triggered toward the end of Skills (threshold >= 0.70)
    if (currentStage >= 3 && !sim.spawnedBatches.batch3) {
      sim.spawnedBatches.batch3 = true;
      launchSimultaneousBatch(SKILL_BATCHES.batch3, 3);
    }

    // Smoothly update radii if stage changed
    if (currentStage > 0 && currentStage !== sim.activeStage) {
      sim.activeStage = currentStage;
      setActiveStage(currentStage);
      const w = sim.width || window.innerWidth || 1200;
      sim.bubbles.forEach((b) => {
        b.targetRadius = getTargetRadiusForSkill(b.batch, currentStage, w);
        b.mass = b.targetRadius;
      });
    }
  }, [scrollProgress, launchSimultaneousBatch, getTargetRadiusForSkill]);

  // Main 60fps Physics & Canvas Animation Loop
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    const sim = simRef.current;

    const updateDimensions = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      sim.width = w;
      sim.height = h;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // Re-anchor existing bubbles to new container dimensions
      const allSkills = [
        ...SKILL_BATCHES.batch1,
        ...SKILL_BATCHES.batch2,
        ...SKILL_BATCHES.batch3,
      ];
      sim.bubbles.forEach((b) => {
        const meta = allSkills.find((s) => s.id === b.id);
        if (meta) {
          b.targetRestingX = w * meta.targetRestingXPercent;
          b.targetRestingY = h * meta.targetRestingYPercent;
        }
      });

      // Generate subtle stars once
      if (sim.stars.length === 0) {
        sim.stars = [];
        const starCount = Math.floor((w * h) / 7500);
        for (let i = 0; i < starCount; i++) {
          sim.stars.push({
            x: Math.random() * w,
            y: Math.random() * (h * 0.80),
            r: Math.random() * 1.1 + 0.3,
            alpha: Math.random() * 0.6 + 0.2,
            twinkleSpeed: 0.015 + Math.random() * 0.025,
            twinklePhase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    updateDimensions();

    let isVisible = true;

    const loop = () => {
      if (!isVisible) {
        sim.animId = null;
        return;
      }
      sim.animId = requestAnimationFrame(loop);

      const w = sim.width;
      const h = sim.height;
      if (!w || !h) return;

      const surfaceY = h * 0.84;
      ctx.clearRect(0, 0, w, h);

      // ====================================================================
      // 0. SUBTLE TWINKLING STAR PARTICLES
      // ====================================================================
      for (let i = 0; i < sim.stars.length; i++) {
        const star = sim.stars[i];
        star.twinklePhase += star.twinkleSpeed;
        const currentAlpha = star.alpha * (0.65 + 0.35 * Math.sin(star.twinklePhase));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.fill();
      }

      // ====================================================================
      // 1. UPDATE & DRAW METEORS (Simultaneous Meteor Streaks)
      // ====================================================================
      const activeMeteors = [];
      const now = Date.now();

      for (let i = 0; i < sim.meteors.length; i++) {
        const m = sim.meteors[i];
        if (now < m.bornAt + m.delay) {
          activeMeteors.push(m);
          continue;
        }

        m.currentX += m.vx;
        m.currentY += m.vy;
        m.framesRemaining--;

        // Glowing golden motion blur trail
        const angle = Math.atan2(m.vy, m.vx);
        const tailX = m.currentX - Math.cos(angle) * m.length;
        const tailY = m.currentY - Math.sin(angle) * m.length;

        const grad = ctx.createLinearGradient(tailX, tailY, m.currentX, m.currentY);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.65, 'rgba(250, 204, 21, 0.45)');
        grad.addColorStop(0.88, 'rgba(254, 240, 138, 0.9)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 1)');

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.currentX, m.currentY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.6 * m.brightness;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Incandescent Meteor Head
        ctx.beginPath();
        ctx.arc(m.currentX, m.currentY, 3.4 * m.brightness, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Lunar Impact Detection
        if (m.framesRemaining <= 0 || m.currentY >= m.targetY) {
          const impactX = m.targetX;
          const impactY = m.targetY;

          // 1. Concentric Golden Shockwave Rings on Lunar Surface
          sim.impacts.push({
            id: `imp-${Date.now()}-${Math.random()}`,
            x: impactX,
            y: impactY,
            radius: 6,
            maxRadius: 54,
            life: 1.0,
          });

          // 2. High-speed Spark Ejecta
          for (let s = 0; s < 14; s++) {
            const sparkAngle = Math.PI + (Math.random() - 0.5) * Math.PI * 0.95;
            const sparkSpeed = 2.0 + Math.random() * 4.0;
            sim.sparks.push({
              x: impactX,
              y: impactY,
              vx: Math.cos(sparkAngle) * sparkSpeed,
              vy: Math.sin(sparkAngle) * sparkSpeed - 1.5,
              life: 1.0,
              decay: 0.022 + Math.random() * 0.025,
              size: 1.5 + Math.random() * 2,
            });
          }

          // 3. Spawn / Ascend Technology Bubble
          const skill = m.skill;
          const targetYRest = h * skill.targetRestingYPercent;
          const targetXRest = w * skill.targetRestingXPercent;

          const existingIdx = sim.bubbles.findIndex((b) => b.id === skill.id);
          const bubbleData = {
            id: skill.id,
            name: skill.name,
            batch: skill.batch,
            category: skill.category,
            role: skill.role,
            accentColor: skill.accentColor,
            x: impactX,
            y: impactY,
            vx: (Math.random() - 0.5) * 0.4,
            vy: -4.5, // Initial upward launch velocity
            targetRestingX: targetXRest,
            targetRestingY: targetYRest,
            currentRadius: 8,
            targetRadius: skill.targetRadius,
            mass: skill.targetRadius,
            opacity: 0.35,
            isAscending: true,
            isDragging: false,
            hasImpacted: true,
          };

          if (existingIdx >= 0) {
            sim.bubbles[existingIdx] = bubbleData;
          } else {
            sim.bubbles.push(bubbleData);
          }
        } else {
          activeMeteors.push(m);
        }
      }
      sim.meteors = activeMeteors;

      // ====================================================================
      // 2. UPDATE & DRAW IMPACT SHOCKWAVES & LIGHT COLUMNS
      // ====================================================================
      const activeImpacts = [];
      for (let i = 0; i < sim.impacts.length; i++) {
        const imp = sim.impacts[i];
        imp.radius += 1.0;
        imp.life -= 0.016;

        if (imp.life > 0) {
          ctx.beginPath();
          ctx.ellipse(imp.x, imp.y, imp.radius * 1.6, imp.radius * 0.45, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(250, 204, 21, ${imp.life * 0.9})`;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.ellipse(imp.x, imp.y, imp.radius * 0.85, imp.radius * 0.25, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(254, 240, 138, ${imp.life * 0.95})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Upward light column
          if (imp.life > 0.25) {
            const beamHeight = 85 * imp.life;
            const beamGrad = ctx.createLinearGradient(imp.x, imp.y, imp.x, imp.y - beamHeight);
            beamGrad.addColorStop(0, `rgba(250, 204, 21, ${imp.life * 0.7})`);
            beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
            ctx.fillStyle = beamGrad;
            ctx.fillRect(imp.x - 4, imp.y - beamHeight, 8, beamHeight);
          }

          activeImpacts.push(imp);
        }
      }
      sim.impacts = activeImpacts;

      // ====================================================================
      // 3. UPDATE & DRAW SPARKS
      // ====================================================================
      const activeSparks = [];
      for (let s = 0; s < sim.sparks.length; s++) {
        const sp = sim.sparks[s];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.08;
        sp.life -= sp.decay;

        if (sp.life > 0) {
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(254, 240, 138, ${sp.life * 0.9})`;
          ctx.fill();
          activeSparks.push(sp);
        }
      }
      sim.sparks = activeSparks;

      // ====================================================================
      // 4. BUBBLE PHYSICS, DYNAMIC RESIZING & 2D COLLISION RESOLUTION
      // ====================================================================
      const bubbles = sim.bubbles;

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];

        // If meteor hasn't hit lunar surface yet, keep bubble hidden & skip physics
        if (b.hasImpacted === false) {
          b.opacity = 0;
          b.currentRadius = 0;
          continue;
        }

        // Smoothly resize radius towards targetRadius
        if (Math.abs(b.currentRadius - b.targetRadius) > 0.4) {
          b.currentRadius += (b.targetRadius - b.currentRadius) * 0.055;
          b.mass = b.currentRadius;
        } else {
          b.currentRadius = b.targetRadius;
          b.mass = b.targetRadius;
        }
        b.opacity = Math.min(1, b.currentRadius / (b.targetRadius * 0.6));

        // Skip normal velocity updates if currently being dragged by user pointer
        if (b.isDragging) continue;

        // Apply velocities
        b.x += b.vx;
        b.y += b.vy;

        // Ascent vs Zero-G Floating behavior
        if (b.isAscending) {
          const dy = b.targetRestingY - b.y;
          const dx = b.targetRestingX - b.x;
          b.vx += dx * 0.002;
          if (dy < -6) {
            b.vy = Math.max(-4.5, dy * 0.045);
          } else {
            b.isAscending = false;
            b.vy = (Math.random() - 0.5) * 0.3;
            b.vx = (Math.random() - 0.5) * 0.3;
          }
        } else {
          // Organic, gentle zero-g Brownian oscillation
          const dy = b.targetRestingY - b.y;
          const dx = b.targetRestingX - b.x;
          // Very gentle home anchor spring keeping bubbles distributed across sky
          b.vx += dx * 0.0006 + (Math.random() - 0.5) * 0.02;
          b.vy += dy * 0.0006 + (Math.random() - 0.5) * 0.02;
          b.vx *= 0.985;
          b.vy *= 0.985;
        }

        // Boundary constraints (reflect smoothly off viewport walls and above lunar ground)
        const padX = b.currentRadius + 18;
        const padTop = b.currentRadius + 80; // Keep safely below 80px sticky top navbar
        const padBottom = surfaceY - b.currentRadius - 8;

        if (b.x < padX) {
          b.x = padX;
          b.vx = Math.abs(b.vx) * 0.88;
        } else if (b.x > w - padX) {
          b.x = w - padX;
          b.vx = -Math.abs(b.vx) * 0.88;
        }

        if (b.y < padTop) {
          b.y = padTop;
          b.vy = Math.abs(b.vy) * 0.88;
        } else if (b.y > padBottom) {
          b.y = padBottom;
          b.vy = -Math.abs(b.vy) * 0.88;
        }
      }

      // Pairwise Elastic Circle-to-Circle Collision Resolution
      for (let i = 0; i < bubbles.length; i++) {
        for (let j = i + 1; j < bubbles.length; j++) {
          const b1 = bubbles[i];
          const b2 = bubbles[j];

          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;
          const dist = Math.hypot(dx, dy);
          const minDist = b1.currentRadius + b2.currentRadius + 6;

          if (dist < minDist && dist > 0.001) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;

            // Handle dragging bubble collision: dragged bubble stays pinned to pointer, other bubble gets pushed!
            if (b1.isDragging && !b2.isDragging) {
              b2.x += nx * overlap;
              b2.y += ny * overlap;
              b2.vx += nx * 1.5;
              b2.vy += ny * 1.5;
              continue;
            } else if (!b1.isDragging && b2.isDragging) {
              b1.x -= nx * overlap;
              b1.y -= ny * overlap;
              b1.vx -= nx * 1.5;
              b1.vy -= ny * 1.5;
              continue;
            }

            // Normal symmetrical collision separation based on mass
            const totalMass = (b1.mass || 30) + (b2.mass || 30);
            const m1Ratio = (b2.mass || 30) / totalMass;
            const m2Ratio = (b1.mass || 30) / totalMass;

            b1.x -= nx * overlap * m1Ratio;
            b1.y -= ny * overlap * m1Ratio;
            b2.x += nx * overlap * m2Ratio;
            b2.y += ny * overlap * m2Ratio;

            // Elastic impulse response
            // relVx, relVy is velocity of b2 relative to b1: (v2 - v1)
            // nx, ny is unit vector pointing from b1 to b2
            const relVx = b2.vx - b1.vx;
            const relVy = b2.vy - b1.vy;
            const vn = relVx * nx + relVy * ny;

            // vn < 0 means b1 and b2 are moving towards each other along normal
            if (vn < 0) {
              const restitution = 0.85;
              const impulse = -((1 + restitution) * vn) / (1 / b1.mass + 1 / b2.mass);

              b1.vx -= (impulse / b1.mass) * nx;
              b1.vy -= (impulse / b1.mass) * ny;
              b2.vx += (impulse / b2.mass) * nx;
              b2.vy += (impulse / b2.mass) * ny;

              const maxV = 2.0;
              b1.vx = Math.max(-maxV, Math.min(maxV, b1.vx));
              b1.vy = Math.max(-maxV, Math.min(maxV, b1.vy));
              b2.vx = Math.max(-maxV, Math.min(maxV, b2.vx));
              b2.vy = Math.max(-maxV, Math.min(maxV, b2.vy));
            }
          }
        }
      }

      // ====================================================================
      // 5. UPDATE DOM ELEMENTS AT 60FPS VIA DIRECT REF TRANSFORMS
      // ====================================================================
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        const el = bubbleElsRef.current[b.id];
        if (el) {
          if (b.hasImpacted && b.opacity > 0 && b.currentRadius > 0) {
            const r = b.currentRadius;
            el.style.transform = `translate3d(${b.x - r}px, ${b.y - r}px, 0)`;
            el.style.width = `${r * 2}px`;
            el.style.height = `${r * 2}px`;
            el.style.opacity = `${b.opacity}`;
            el.style.pointerEvents = b.opacity > 0.35 ? 'auto' : 'none';
          } else {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            el.style.transform = 'translate3d(-9999px, -9999px, 0)';
          }
        }
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !sim.animId) {
          sim.animId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    sim.animId = requestAnimationFrame(loop);

    const handleResize = () => {
      updateDimensions();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(sim.animId);
      intersectionObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [getTargetRadiusForSkill]);

  // ====================================================================
  // DRAG & POINTER INTERACTION ENGINE (Mouse & Touch)
  // ====================================================================
  const handlePointerDown = (e, skill) => {
    e.stopPropagation();
    const sim = simRef.current;
    const b = sim.bubbles.find((item) => item.id === skill.id);
    if (!b) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const initialBx = b.x;
    const initialBy = b.y;

    b.isDragging = true;
    b.vx = 0;
    b.vy = 0;

    let lastTime = performance.now();
    let lastX = startX;
    let lastY = startY;
    let hasMoved = false;

    const onPointerMove = (moveEvent) => {
      const curX = moveEvent.clientX;
      const curY = moveEvent.clientY;
      const deltaX = curX - startX;
      const deltaY = curY - startY;

      if (Math.hypot(deltaX, deltaY) > 5) {
        hasMoved = true;
      }

      const now = performance.now();
      const dt = Math.max((now - lastTime) / 1000, 0.016);
      b.vx = ((curX - lastX) / dt) * 0.025;
      b.vy = ((curY - lastY) / dt) * 0.025;
      lastX = curX;
      lastY = curY;
      lastTime = now;

      // Update position within section boundaries
      const surfaceY = sim.height * 0.84;
      const padX = b.currentRadius + 18;
      const padTop = b.currentRadius + 18;
      const padBottom = surfaceY - b.currentRadius - 8;

      b.x = Math.max(padX, Math.min(sim.width - padX, initialBx + deltaX));
      b.y = Math.max(padTop, Math.min(padBottom, initialBy + deltaY));
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      b.isDragging = false;
      // Clamp throw release velocity
      b.vx = Math.max(-2.2, Math.min(2.2, b.vx));
      b.vy = Math.max(-2.2, Math.min(2.2, b.vy));

      // If it was a click without dragging, toggle the info panel!
      if (!hasMoved) {
        setSelectedSkill((prev) => (prev?.id === skill.id ? null : skill));
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  return (
    <div
      ref={containerRef}
      className="lunar-meteor-viewport"
      role="region"
      aria-label="Lunar Meteor Shower and Interactive Technology Bubbles"
    >
      {/* 1. Deep Space Twinkling Stars & Real-Time Meteors Canvas */}
      <canvas ref={canvasRef} className="lunar-simulation-canvas" />

      {/* 2. Floating & Draggable Technology Glass Bubbles Layer */}
      <div className="lunar-bubbles-dom-layer">
        {activeBubbles.map((skill) => {
          const isSelected = selectedSkill?.id === skill.id;

          return (
            <div
              key={skill.id}
              ref={(el) => {
                if (el) bubbleElsRef.current[skill.id] = el;
              }}
              className={`tech-glass-bubble bubble-batch-${skill.batch} ${
                isSelected ? 'bubble-selected' : ''
              }`}
              style={{
                '--skill-accent': skill.accentColor,
                opacity: 0,
                pointerEvents: 'none',
                transform: 'translate3d(-9999px, -9999px, 0)',
              }}
              onPointerDown={(e) => handlePointerDown(e, skill)}
              tabIndex={0}
              role="button"
              aria-label={`${skill.name} - Click for verified details, drag to float`}
              title={`${skill.name} — Click to inspect, drag to float`}
            >
              {/* Glass Sphere Body Shading & Reflections */}
              <div className="bubble-glass-body">
                <div className="glass-crescent-highlight" />
                <div className="glass-ambient-rim" />
                <div className="glass-bottom-sheen" />
              </div>

              {/* Centered Vector Logo (Enlarged to 58% of bubble diameter without increasing bubble size) */}
              <div className="bubble-logo-container">
                <TechLogo name={skill.id} size="100%" />
              </div>

              {/* Selection Ring */}
              {isSelected && <div className="bubble-selected-ring" />}
            </div>
          );
        })}
      </div>

      {/* 3. Top-Right Floating Technology Details Panel (Click to reveal, lightweight & cinematic) */}
      {selectedSkill && (
        <div className="skills-tech-info-card" role="region" aria-label="Technology Information">
          <div className="info-card-header">
            <div className="info-card-badge-col">
              <span className="info-card-tag">// VERIFIED ARCHITECTURE</span>
              <h3 className="info-card-name">{selectedSkill.name}</h3>
            </div>
            <button
              type="button"
              className="info-card-close-btn"
              onClick={() => setSelectedSkill(null)}
              aria-label="Close Information Panel"
            >
              <X size={16} />
            </button>
          </div>

          <div className="info-card-category-row">
            <span className="info-card-cat-pill">{selectedSkill.category}</span>
            <span className="info-card-batch-pill">Batch 0{selectedSkill.batch}</span>
          </div>

          <p className="info-card-role">{selectedSkill.role}</p>

          <div className="info-card-footer">
            <CheckCircle2 size={13} className="verified-check-icon" />
            <span>Sourced from verified production project records</span>
          </div>
        </div>
      )}

      {/* 4. Bottom HUD Progress Status Indicator */}
      <div className="lunar-hud-stage-tracker" aria-hidden="true">
        <div className="tracker-stage-dots">
          <span className={`tracker-dot ${activeStage >= 1 ? 'dot-active' : ''}`} />
          <span className={`tracker-dot ${activeStage >= 2 ? 'dot-active' : ''}`} />
          <span className={`tracker-dot ${activeStage >= 3 ? 'dot-active' : ''}`} />
        </div>
        <div className="tracker-status-text">
          {activeStage === 0 && 'SCROLL TO INITIATE METEOR SHOWER'}
          {activeStage === 1 && 'STAGE 1 // 4 CORE FOUNDATION BUBBLES'}
          {activeStage === 2 && 'STAGE 2 // 9 SYSTEMS & ENTERPRISE BUBBLES'}
          {activeStage === 3 && 'STAGE 3 // ALL 13 ZERO-GRAVITY BUBBLES ACTIVE'}
        </div>
        <div className="tracker-hint-pill">
          <Move size={12} />
          <span>DRAG BUBBLES · CLICK TO INSPECT</span>
        </div>
      </div>
    </div>
  );
};
