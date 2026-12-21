import { createSignal, onSettled, Show } from "solid-js";
import { usePortfolio } from "../store/portfolioStore";

type ThreeModule = typeof import("three");

function getPalette(isDark: boolean, energy: "dual" | "teal" | "amber") {
  const teal = isDark ? 0x2dd4bf : 0x0f766e;
  const amber = isDark ? 0xfbbf24 : 0xb45309;
  const neutral = isDark ? 0x525252 : 0x737373;
  const softNeutral = isDark ? 0x3f3f3f : 0xa3a3a3;

  if (energy === "teal") {
    return { primary: teal, secondary: teal, neutral, softNeutral };
  }
  if (energy === "amber") {
    return { primary: amber, secondary: amber, neutral, softNeutral };
  }
  return { primary: teal, secondary: amber, neutral, softNeutral };
}

export function ThreeCanvas() {
  const [store] = usePortfolio();
  const [fallback, setFallback] = createSignal(false);
  const [ready, setReady] = createSignal(false);

  let hostRef: HTMLDivElement | undefined;

  onSettled(() => {
    const container = hostRef;
    if (!container) return;

    if (store.fxQuality === "minimal") {
      setFallback(true);
      return;
    }

    let disposed = false;
    let rafId = 0;
    let cleanupFns: Array<() => void> = [];
    let isInView = true;
    let isTabVisible = !document.hidden;

    const startThree = async () => {
      if (disposed || !container) return;

      let THREE: ThreeModule;
      try {
        THREE = await import("three");
      } catch {
        if (!disposed) setFallback(true);
        return;
      }
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: store.fxQuality === "high",
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        if (!disposed) setFallback(true);
        return;
      }

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      const maxDpr = store.fxQuality === "high" ? 2 : 1.5;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
      camera.position.set(0, 0.8, 12.5);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Keep geometries & materials for clean disposal
      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      // =========================================================
      // MODE 1: Constellation (Geodesic Core + Orbiting Cluster)
      // =========================================================
      const constellationGroup = new THREE.Group();
      rootGroup.add(constellationGroup);

      const icoGeo = track(new THREE.IcosahedronGeometry(3.1, 1));
      const icoEdges = track(new THREE.EdgesGeometry(icoGeo));
      const icoLineMat = track(
        new THREE.LineBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.42 })
      );
      const icoWire = new THREE.LineSegments(icoEdges, icoLineMat);
      icoWire.position.set(-1.6, 0.1, -0.5);
      constellationGroup.add(icoWire);

      const innerOctaGeo = track(new THREE.OctahedronGeometry(1.55, 0));
      const innerOctaEdges = track(new THREE.EdgesGeometry(innerOctaGeo));
      const innerOctaMat = track(
        new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.52 })
      );
      const innerOcta = new THREE.LineSegments(innerOctaEdges, innerOctaMat);
      innerOcta.position.copy(icoWire.position);
      constellationGroup.add(innerOcta);

      // Ambient orbital particles
      const starCount = store.fxQuality === "high" ? 240 : 140;
      const starPositions = new Float32Array(starCount * 3);
      const starColors = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const radius = 4.2 + Math.random() * 8.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
        starPositions[i * 3 + 2] = radius * Math.cos(phi) - 2.2;
      }
      const starGeo = track(new THREE.BufferGeometry());
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const starColorAttr = new THREE.BufferAttribute(starColors, 3);
      starGeo.setAttribute("color", starColorAttr);
      const starMat = track(
        new THREE.PointsMaterial({
          size: 0.12,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        })
      );
      const starPoints = new THREE.Points(starGeo, starMat);
      constellationGroup.add(starPoints);

      // Cluster orbiting nodes
      const nodeCount = 12;
      const nodeGeo = track(new THREE.SphereGeometry(0.11, 10, 10));
      const nodeMatTeal = track(new THREE.MeshBasicMaterial({ color: 0x2dd4bf }));
      const nodeMatAmber = track(new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
      const nodes: Array<{
        mesh: import("three").Mesh;
        radius: number;
        speed: number;
        offset: number;
        tilt: number;
      }> = [];
      for (let i = 0; i < nodeCount; i++) {
        const mesh = new THREE.Mesh(nodeGeo, i % 3 === 0 ? nodeMatAmber : nodeMatTeal);
        constellationGroup.add(mesh);
        nodes.push({
          mesh,
          radius: 3.6 + (i % 4) * 0.55,
          speed: 0.25 + (i % 5) * 0.08,
          offset: (Math.PI * 2 * i) / nodeCount,
          tilt: ((i % 3) - 1) * 0.45,
        });
      }

      // Outer thin neutral ring
      const orbitRingGeo = track(new THREE.TorusGeometry(4.5, 0.018, 6, 96));
      const orbitRingMat = track(
        new THREE.MeshBasicMaterial({ color: 0x525252, transparent: true, opacity: 0.4 })
      );
      const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
      orbitRing.position.copy(icoWire.position);
      orbitRing.rotation.x = Math.PI * 0.36;
      constellationGroup.add(orbitRing);

      // =========================================================
      // MODE 2: Kinetic Wave Mesh (Undulating Cloud Fabric)
      // =========================================================
      const meshGroup = new THREE.Group();
      rootGroup.add(meshGroup);

      const cols = store.fxQuality === "high" ? 30 : 22;
      const rows = store.fxQuality === "high" ? 20 : 15;
      const gridTotal = cols * rows;
      const meshPositions = new Float32Array(gridTotal * 3);
      const meshColors = new Float32Array(gridTotal * 3);
      const meshBase = new Float32Array(gridTotal * 2);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const x = (c - (cols - 1) / 2) * 0.72;
          const z = (r - (rows - 1) / 2) * 0.72;
          meshBase[idx * 2] = x;
          meshBase[idx * 2 + 1] = z;
          meshPositions[idx * 3] = x;
          meshPositions[idx * 3 + 1] = 0;
          meshPositions[idx * 3 + 2] = z;
        }
      }
      const waveGeo = track(new THREE.BufferGeometry());
      const wavePosAttr = new THREE.BufferAttribute(meshPositions, 3);
      const waveColorAttr = new THREE.BufferAttribute(meshColors, 3);
      waveGeo.setAttribute("position", wavePosAttr);
      waveGeo.setAttribute("color", waveColorAttr);
      const waveMat = track(
        new THREE.PointsMaterial({
          size: 0.14,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        })
      );
      const wavePoints = new THREE.Points(waveGeo, waveMat);
      wavePoints.position.set(0, -1.35, -1.5);
      wavePoints.rotation.x = 0.28;
      meshGroup.add(wavePoints);

      // Subtle wireframe plane underneath
      const planeGeo = track(new THREE.PlaneGeometry(21, 14, 18, 12));
      const planeMat = track(
        new THREE.MeshBasicMaterial({
          color: 0x525252,
          wireframe: true,
          transparent: true,
          opacity: 0.18,
        })
      );
      const planeMesh = new THREE.Mesh(planeGeo, planeMat);
      planeMesh.rotation.x = -Math.PI / 2 + 0.28;
      planeMesh.position.set(0, -1.65, -1.8);
      meshGroup.add(planeMesh);

      // =========================================================
      // MODE 3: Rollout Traffic Stream (Canary / Blue-Green Rings)
      // =========================================================
      const rolloutGroup = new THREE.Group();
      rootGroup.add(rolloutGroup);

      const streamCount = store.fxQuality === "high" ? 260 : 160;
      const streamPositions = new Float32Array(streamCount * 3);
      const streamColors = new Float32Array(streamCount * 3);
      const streamMeta: Array<{ angle: number; speed: number; radius: number; yOff: number }> = [];
      for (let i = 0; i < streamCount; i++) {
        const angle = (Math.PI * 2 * i) / streamCount + Math.random() * 0.18;
        const radius = 3.1 + (i % 5) * 0.42;
        streamMeta.push({
          angle,
          speed: 0.35 + (i % 7) * 0.06,
          radius,
          yOff: ((i % 9) - 4) * 0.16,
        });
      }
      const streamGeo = track(new THREE.BufferGeometry());
      const streamPosAttr = new THREE.BufferAttribute(streamPositions, 3);
      const streamColorAttr = new THREE.BufferAttribute(streamColors, 3);
      streamGeo.setAttribute("position", streamPosAttr);
      streamGeo.setAttribute("color", streamColorAttr);
      const streamMat = track(
        new THREE.PointsMaterial({
          size: 0.16,
          vertexColors: true,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        })
      );
      const streamPoints = new THREE.Points(streamGeo, streamMat);
      streamPoints.rotation.x = 0.55;
      streamPoints.rotation.z = -0.18;
      streamPoints.position.set(-0.6, 0.0, -0.8);
      rolloutGroup.add(streamPoints);

      const coreRingGeo = track(new THREE.TorusGeometry(2.65, 0.04, 10, 96));
      const coreRingMat = track(
        new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.65 })
      );
      const coreRing = new THREE.Mesh(coreRingGeo, coreRingMat);
      coreRing.rotation.copy(streamPoints.rotation);
      coreRing.position.copy(streamPoints.position);
      rolloutGroup.add(coreRing);

      // Cutover shockwave ring
      const shockGeo = track(new THREE.RingGeometry(2.6, 2.82, 72));
      const shockMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xfbbf24,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
        })
      );
      const shockRing = new THREE.Mesh(shockGeo, shockMat);
      shockRing.rotation.copy(streamPoints.rotation);
      shockRing.position.copy(streamPoints.position);
      rolloutGroup.add(shockRing);

      let lastPulse = store.cutoverPulse;
      let shockProgress = 1;

      const tmpColorA = new THREE.Color();
      const tmpColorB = new THREE.Color();
      const tmpColorN = new THREE.Color();

      const syncColors = () => {
        const pal = getPalette(store.isDark, store.accentEnergy);
        tmpColorA.setHex(pal.primary);
        tmpColorB.setHex(pal.secondary);
        tmpColorN.setHex(pal.neutral);

        icoLineMat.color.setHex(pal.primary);
        icoLineMat.opacity = store.isDark ? 0.44 : 0.34;
        innerOctaMat.color.setHex(pal.secondary);
        innerOctaMat.opacity = store.isDark ? 0.56 : 0.42;
        orbitRingMat.color.setHex(pal.neutral);
        orbitRingMat.opacity = store.isDark ? 0.36 : 0.28;
        nodeMatTeal.color.setHex(pal.primary);
        nodeMatAmber.color.setHex(pal.secondary);
        planeMat.color.setHex(pal.softNeutral);
        planeMat.opacity = store.isDark ? 0.16 : 0.18;

        for (let i = 0; i < starCount; i++) {
          const pick = i % 5 === 0 ? tmpColorB : i % 2 === 0 ? tmpColorA : tmpColorN;
          starColors[i * 3] = pick.r;
          starColors[i * 3 + 1] = pick.g;
          starColors[i * 3 + 2] = pick.b;
        }
        starColorAttr.needsUpdate = true;

        // Rollout stream reflects canaryWeight or activeSlot
        const amberRatio =
          store.deployStrategy === "canary"
            ? store.canaryWeight / 100
            : store.activeSlot === "green"
              ? 1
              : 0;

        coreRingMat.color.setHex(amberRatio > 0.5 ? pal.secondary : pal.primary);
        shockMat.color.setHex(store.activeSlot === "green" ? pal.secondary : pal.primary);

        for (let i = 0; i < streamCount; i++) {
          const isAmber = i / streamCount < amberRatio;
          const pick = isAmber ? tmpColorB : tmpColorA;
          streamColors[i * 3] = pick.r;
          streamColors[i * 3 + 1] = pick.g;
          streamColors[i * 3 + 2] = pick.b;
        }
        streamColorAttr.needsUpdate = true;
      };

      // Mouse parallax
      let targetMouseX = 0;
      let targetMouseY = 0;
      let mouseX = 0;
      let mouseY = 0;

      const onPointerMove = (event: PointerEvent) => {
        targetMouseX = (event.clientX / window.innerWidth - 0.5) * 1.4;
        targetMouseY = (event.clientY / window.innerHeight - 0.5) * 0.9;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      cleanupFns.push(() => window.removeEventListener("pointermove", onPointerMove));

      // Resize observer
      const onResize = () => {
        if (!container) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      window.addEventListener("resize", onResize, { passive: true });
      cleanupFns.push(() => window.removeEventListener("resize", onResize));

      // Visibility observers
      const io = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          if (isInView && isTabVisible && !store.scenePaused && !rafId) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(animate);
          }
        },
        { threshold: 0.01 }
      );
      io.observe(container);
      cleanupFns.push(() => io.disconnect());

      const onVisChange = () => {
        isTabVisible = !document.hidden;
        if (isInView && isTabVisible && !store.scenePaused && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(animate);
        }
      };
      document.addEventListener("visibilitychange", onVisChange);
      cleanupFns.push(() => document.removeEventListener("visibilitychange", onVisChange));

      // Initial render
      let elapsed = 0;
      let lastTime = performance.now();

      const renderFrame = (dt: number) => {
        elapsed += dt;
        syncColors();

        // Trigger shockwave when Blue-Green slot switches
        if (store.cutoverPulse !== lastPulse) {
          lastPulse = store.cutoverPulse;
          shockProgress = 0;
        }

        // Toggle active mode groups
        constellationGroup.visible = store.sceneMode === "constellation";
        meshGroup.visible = store.sceneMode === "mesh";
        rolloutGroup.visible = store.sceneMode === "rollout";

        // Smooth camera parallax
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
        camera.position.x = mouseX;
        camera.position.y = 0.8 - mouseY;
        camera.lookAt(0, 0, -1);

        if (constellationGroup.visible) {
          icoWire.rotation.y = elapsed * 0.14;
          icoWire.rotation.x = elapsed * 0.09;
          innerOcta.rotation.y = -elapsed * 0.28;
          innerOcta.rotation.z = elapsed * 0.18;
          orbitRing.rotation.z = elapsed * 0.1;
          starPoints.rotation.y = elapsed * 0.025;

          for (const node of nodes) {
            const a = elapsed * node.speed + node.offset;
            node.mesh.position.x = icoWire.position.x + Math.cos(a) * node.radius;
            node.mesh.position.y =
              icoWire.position.y + Math.sin(a) * node.radius * Math.sin(node.tilt + 0.5);
            node.mesh.position.z =
              icoWire.position.z + Math.sin(a) * node.radius * Math.cos(node.tilt + 0.5);
          }
        }

        if (meshGroup.visible) {
          const pal = getPalette(store.isDark, store.accentEnergy);
          tmpColorA.setHex(pal.primary);
          tmpColorB.setHex(pal.secondary);

          for (let i = 0; i < gridTotal; i++) {
            const x = meshBase[i * 2];
            const z = meshBase[i * 2 + 1];
            const y =
              Math.sin(x * 0.55 + elapsed * 1.15) * 0.55 +
              Math.cos(z * 0.65 - elapsed * 0.9) * 0.45;
            meshPositions[i * 3 + 1] = y;
            const t = Math.max(0, Math.min(1, (y + 1) / 2));
            meshColors[i * 3] = tmpColorA.r + (tmpColorB.r - tmpColorA.r) * t;
            meshColors[i * 3 + 1] = tmpColorA.g + (tmpColorB.g - tmpColorA.g) * t;
            meshColors[i * 3 + 2] = tmpColorA.b + (tmpColorB.b - tmpColorA.b) * t;
          }
          wavePosAttr.needsUpdate = true;
          waveColorAttr.needsUpdate = true;
        }

        if (rolloutGroup.visible) {
          for (let i = 0; i < streamCount; i++) {
            const m = streamMeta[i];
            const a = m.angle + elapsed * m.speed;
            streamPositions[i * 3] = Math.cos(a) * m.radius;
            streamPositions[i * 3 + 1] = Math.sin(a) * m.radius;
            streamPositions[i * 3 + 2] = m.yOff + Math.sin(a * 3 + elapsed) * 0.14;
          }
          streamPosAttr.needsUpdate = true;
          coreRing.rotation.z = elapsed * 0.22;

          if (shockProgress < 1) {
            shockProgress = Math.min(1, shockProgress + dt * 1.1);
            const scale = 1 + shockProgress * 1.75;
            shockRing.scale.set(scale, scale, 1);
            shockMat.opacity = (1 - shockProgress) * 0.72;
          } else {
            shockMat.opacity = 0;
          }
        }

        renderer.render(scene, camera);
      };

      const animate = (now: number) => {
        if (disposed || !isInView || !isTabVisible) {
          rafId = 0;
          return;
        }
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        if (!store.scenePaused) {
          renderFrame(dt);
        } else {
          // Still sync static theme/slider changes while paused
          syncColors();
          renderer.render(scene, camera);
        }
        rafId = window.requestAnimationFrame(animate);
      };

      renderFrame(0.016);
      setReady(true);
      rafId = window.requestAnimationFrame(animate);

      cleanupFns.push(() => {
        if (rafId) window.cancelAnimationFrame(rafId);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      });
    };

    // Defer Three.js import until browser is idle so FCP/LCP stays fast
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(() => void startThree(), { timeout: 600 });
    } else {
      timeoutId = window.setTimeout(() => void startThree(), 150);
    }

    return () => {
      disposed = true;
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanupFns.forEach((fn) => fn());
    };
  });

  return (
    <div
      class={ready() ? "ui-three-stage is-ready" : "ui-three-stage"}
      aria-hidden="true"
    >
      <div ref={(el) => (hostRef = el)} class="ui-three-canvas" />
      <Show when={fallback() || !ready()}>
        <div class="ui-three-fallback">
          <div class="ui-orb ui-orb-teal" />
          <div class="ui-orb ui-orb-amber" />
          <div class="ui-orbital-ring" />
        </div>
      </Show>
    </div>
  );
}
