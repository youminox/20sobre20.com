"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RESTAURANT } from "@/lib/site";
import { GALLERY_CHAPTERS, type GalleryChapter } from "./gallery-chapters";

type ViewMode = "gallery" | "list";

interface Pose {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
}

interface PrintHitData {
  chapterIndex: number;
  wall: "outer" | "inner";
  angle: number;
}

interface GlideState {
  startTime: number;
  duration: number;
  from: Pose;
  to: Pose;
  onComplete?: () => void;
}

const R_OUTER = 18;
const R_INNER = 12.2;
const WALL_H = 6.2;
const PY = 1.95;
const PW = 1.44;
const PH = 1.72;
const OUTER_COUNT = 36;
const INNER_COUNT = 24;
const STEP = (Math.PI * 2) / OUTER_COUNT;

function wrapAngleNear(angle: number, reference: number): number {
  let a = angle;
  while (a - reference > Math.PI) a -= Math.PI * 2;
  while (a - reference < -Math.PI) a += Math.PI * 2;
  return a;
}

function makeVerticalGradientTexture(stops: Array<[number, string]>): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    for (const [pos, col] of stops) grad.addColorStop(pos, col);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const innerR = (512 * R_INNER) / R_OUTER;
    const grad = ctx.createRadialGradient(512, 512, innerR * 0.85, 512, 512, 512);
    // Option A: rich 20sobre20 burgundy floor
    grad.addColorStop(0, "#6B1A2C");
    grad.addColorStop(0.55, "#822237");
    grad.addColorStop(1, "#5B1525");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCanopyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const wedges = 48;
    const stepAngle = (Math.PI * 2) / wedges;
    for (let i = 0; i < wedges; i++) {
      ctx.beginPath();
      ctx.moveTo(512, 512);
      ctx.arc(512, 512, 520, i * stepAngle, (i + 1) * stepAngle + 0.004);
      ctx.closePath();
      // Option A: warm parchment cream & soft toasted wood radial ceiling canopy
      ctx.fillStyle = i % 2 === 0 ? "#FCEFE2" : "#E5C7A8";
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRadialBlobTexture(innerColor: string, stopFrac: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(stopFrac, innerColor);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlaqueTexture(chapter: GalleryChapter): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 260;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 640, 260);
    ctx.fillStyle = "#2E120D";
    ctx.font = '500 50px Georgia, "Times New Roman", serif';
    ctx.fillText(`${chapter.year} · ${chapter.stage}`, 24, 78);

    ctx.font = 'italic 400 44px Georgia, "Times New Roman", serif';
    const shortTitle =
      chapter.title.length > 26 ? `${chapter.title.slice(0, 25)}…` : chapter.title;
    ctx.fillText(shortTitle, 24, 144);

    ctx.fillStyle = "rgba(46, 18, 13, 0.72)";
    ctx.font = '500 24px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(`CAP. ${chapter.indexLabel} · @20SOBRE20.RESTAURANTE`, 24, 206);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function applyCoverCrop(tex: THREE.Texture, frameAspect: number) {
  const img = tex.image as { width?: number; height?: number } | undefined;
  if (!img || !img.width || !img.height) return;
  const imgAspect = img.width / img.height;
  if (imgAspect > frameAspect) {
    const rx = frameAspect / imgAspect;
    tex.repeat.set(rx, 1);
    tex.offset.set((1 - rx) / 2, 0);
  } else {
    const ry = imgAspect / frameAspect;
    tex.repeat.set(1, ry);
    tex.offset.set(0, (1 - ry) / 2);
  }
  tex.needsUpdate = true;
}

const ALBUM_GROUPS = [
  { id: 0, range: "01–04", label: "Origen", items: GALLERY_CHAPTERS.slice(0, 4) },
  { id: 1, range: "05–08", label: "Maduración", items: GALLERY_CHAPTERS.slice(4, 8) },
  { id: 2, range: "09–12", label: "Parrilla", items: GALLERY_CHAPTERS.slice(8, 12) },
];

export default function CurvedGallery3D() {
  const outerContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const albumTouchXRef = useRef<number | null>(null);
  const albumTouchYRef = useRef<number | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [albumPage, setAlbumPage] = useState<number>(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [veilVisible, setVeilVisible] = useState(true);
  const [activeWalkChapter, setActiveWalkChapter] = useState(0);
  const [focusedHit, setFocusedHit] = useState<PrintHitData | null>(null);
  const [openChapterIdx, setOpenChapterIdx] = useState<number | null>(null);
  const [pillPos, setPillPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  // Refs shared with Three.js rAF loop so we never recreate the WebGL scene on state changes
  const viewModeRef = useRef<ViewMode>("gallery");
  const openChapterRef = useRef<number | null>(null);
  const focusedHitRef = useRef<PrintHitData | null>(null);
  const stepCallbackRef = useRef<((dir: 1 | -1) => void) | null>(null);
  const stepBackCallbackRef = useRef<(() => void) | null>(null);
  const focusChapterCallbackRef = useRef<((chapterIdx: number) => void) | null>(null);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    openChapterRef.current = openChapterIdx;
    if (openChapterIdx !== null) {
      setAlbumPage(Math.floor(openChapterIdx / 4));
    }
  }, [openChapterIdx]);

  const handleAlbumPrev = useCallback(() => {
    setAlbumPage((prev) => (prev + ALBUM_GROUPS.length - 1) % ALBUM_GROUPS.length);
  }, []);

  const handleAlbumNext = useCallback(() => {
    setAlbumPage((prev) => (prev + 1) % ALBUM_GROUPS.length);
  }, []);

  const handleAlbumTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    albumTouchXRef.current = t.clientX;
    albumTouchYRef.current = t.clientY;
  };

  const handleAlbumTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const sx = albumTouchXRef.current;
    const sy = albumTouchYRef.current;
    albumTouchXRef.current = null;
    albumTouchYRef.current = null;
    if (sx === null || sy === null) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - sx;
    const dy = t.clientY - sy;
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) handleAlbumNext();
      else handleAlbumPrev();
    }
  };

  useEffect(() => {
    focusedHitRef.current = focusedHit;
  }, [focusedHit]);

  const handleCloseDetail = useCallback(() => {
    const lastIdx = openChapterRef.current;
    setOpenChapterIdx(null);
    setViewMode("gallery");
    if (lastIdx !== null) {
      focusChapterCallbackRef.current?.(lastIdx);
    }
  }, []);

  const handleSwitchMode = useCallback((next: ViewMode) => {
    if (next === "list") {
      setOpenChapterIdx(null);
      setFocusedHit(null);
      setViewMode("list");
    } else {
      setOpenChapterIdx(null);
      setViewMode("gallery");
    }
  }, []);

  // Main Three.js First-Person Curved Gallery Corridor Engine
  useEffect(() => {
    const host = canvasHostRef.current;
    const outer = outerContainerRef.current;
    if (!host || !outer) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      setViewMode("list");
      setVeilVisible(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#FCEFE2");
    scene.fog = new THREE.Fog("#FCEFE2", 10, 46);

    const camera = new THREE.PerspectiveCamera(56, 1, 0.05, 100);

    // Track disposable GPU resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // 1. Curved Walls, Burgundy Floor & Striped Coffered Canopy (Option A)
    const outerWallTex = trackTex(
      makeVerticalGradientTexture([
        [0, "#F4E2CF"],
        [0.2, "#FBEEDF"],
        [0.6, "#FBEEDF"],
        [0.86, "#F6E3CF"],
        [1, "#E9C9AE"],
      ])
    );
    const outerWall = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(R_OUTER, R_OUTER, WALL_H, 160, 1, true)),
      trackMat(new THREE.MeshBasicMaterial({ map: outerWallTex, side: THREE.BackSide }))
    );
    outerWall.position.y = WALL_H / 2;
    scene.add(outerWall);

    const innerWallTex = trackTex(
      makeVerticalGradientTexture([
        [0, "#F6E7D6"],
        [0.3, "#FFF6EC"],
        [0.8, "#FCEFE2"],
        [1, "#EED6BE"],
      ])
    );
    const innerWall = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(R_INNER, R_INNER, WALL_H, 120, 1, true)),
      trackMat(new THREE.MeshBasicMaterial({ map: innerWallTex, side: THREE.FrontSide }))
    );
    innerWall.position.y = WALL_H / 2;
    scene.add(innerWall);

    const floorTex = trackTex(makeFloorTexture());
    const floor = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(R_OUTER, 160)),
      trackMat(new THREE.MeshBasicMaterial({ map: floorTex }))
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const canopyTex = trackTex(makeCanopyTexture());
    const ceiling = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(R_OUTER, 160)),
      trackMat(new THREE.MeshBasicMaterial({ map: canopyTex, side: THREE.BackSide }))
    );
    ceiling.rotation.x = -Math.PI / 2;
    ceiling.position.y = WALL_H;
    scene.add(ceiling);

    // 2. Shared Frame Group Geometries & Materials
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const loader = new THREE.TextureLoader();
    const photoWidth = PW - 0.1;
    const photoHeight = PH - 0.1;
    const photoAspect = photoWidth / photoHeight;

    let loadedTextures = 0;
    const chapterTextures: THREE.Texture[] = GALLERY_CHAPTERS.map((chap) => {
      const tex = trackTex(
        loader.load(chap.image, (t) => {
          applyCoverCrop(t, photoAspect);
          loadedTextures += 1;
          if (loadedTextures >= 4) {
            setVeilVisible(false);
          }
        })
      );
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      return tex;
    });

    const plaqueTextures: THREE.CanvasTexture[] = GALLERY_CHAPTERS.map((chap) => {
      const tex = trackTex(makePlaqueTexture(chap));
      tex.anisotropy = Math.min(4, maxAniso);
      return tex;
    });

    // Re-draw crisp plaques once custom fonts finish loading
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        GALLERY_CHAPTERS.forEach((chap, idx) => {
          const fresh = makePlaqueTexture(chap);
          plaqueTextures[idx].image = fresh.image;
          plaqueTextures[idx].needsUpdate = true;
          fresh.dispose();
        });
      });
    }

    const haloTex = trackTex(makeRadialBlobTexture("rgba(255, 232, 180, 0.58)", 0.35));
    const shadowTex = trackTex(makeRadialBlobTexture("rgba(90, 30, 20, 0.16)", 0.25));

    const haloGeo = trackGeo(new THREE.PlaneGeometry(PW * 2.1, PH * 1.75));
    const shadowGeo = trackGeo(new THREE.PlaneGeometry(PW * 1.25, PH * 1.18));
    const frameGeo = trackGeo(new THREE.BoxGeometry(PW + 0.08, PH + 0.08, 0.06));
    const matGeo = trackGeo(new THREE.PlaneGeometry(PW + 0.01, PH + 0.01));
    const printGeo = trackGeo(new THREE.PlaneGeometry(photoWidth, photoHeight));
    const plaqueGeo = trackGeo(new THREE.PlaneGeometry(0.96, (0.96 * 260) / 640));

    const haloMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
        fog: true,
      })
    );
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        fog: true,
      })
    );
    const frameMat = trackMat(new THREE.MeshBasicMaterial({ color: "#C99A3E" }));
    const creamMat = trackMat(new THREE.MeshBasicMaterial({ color: "#F7EFE2" }));

    const printMaterials = chapterTextures.map((tex) =>
      trackMat(new THREE.MeshBasicMaterial({ map: tex }))
    );
    const plaqueMaterials = plaqueTextures.map((tex) =>
      trackMat(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }))
    );

    const raycastTargets: THREE.Mesh[] = [];

    function addFramedWork(
      chapterIndex: number,
      wall: "outer" | "inner",
      angle: number,
      radius: number
    ) {
      const group = new THREE.Group();
      const gx = radius * Math.cos(angle);
      const gz = radius * Math.sin(angle);
      group.position.set(gx, 0, gz);
      if (wall === "outer") {
        group.lookAt(0, 0, 0);
      } else {
        group.lookAt(gx * 2, 0, gz * 2);
      }

      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(0, PY + 0.05, 0.005);
      group.add(halo);

      const shadow = new THREE.Mesh(shadowGeo, shadowMat);
      shadow.position.set(0.05, PY - 0.06, 0.01);
      group.add(shadow);

      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(0, PY, 0.045);
      group.add(frame);

      const matPlane = new THREE.Mesh(matGeo, creamMat);
      matPlane.position.set(0, PY, 0.076);
      group.add(matPlane);

      const printMesh = new THREE.Mesh(printGeo, printMaterials[chapterIndex]);
      printMesh.position.set(0, PY, 0.078);
      printMesh.userData = {
        chapterIndex,
        wall,
        angle,
      } satisfies PrintHitData;
      group.add(printMesh);
      raycastTargets.push(printMesh);

      const plaque = new THREE.Mesh(plaqueGeo, plaqueMaterials[chapterIndex]);
      plaque.position.set(-PW / 2 + 0.48, PY - PH / 2 - 0.36, 0.02);
      group.add(plaque);

      scene.add(group);
    }

    for (let s = 0; s < OUTER_COUNT; s++) {
      const ang = s * STEP;
      addFramedWork(s % GALLERY_CHAPTERS.length, "outer", ang, R_OUTER - 0.02);
    }
    for (let k = 0; k < INNER_COUNT; k++) {
      const ang = (k + 0.5) * ((Math.PI * 2) / INNER_COUNT);
      addFramedWork((k + 5) % GALLERY_CHAPTERS.length, "inner", ang, R_INNER + 0.02);
    }

    // Failsafe veil hide
    const veilTimer = window.setTimeout(() => setVeilVisible(false), 1800);

    // 3. Camera Pose & Interaction State
    let isPortraitSmall = false;
    const getWalkOffsetD = () => (isPortraitSmall ? 0.14 + 0.9 * STEP : 0.14);
    const getWalkPose = (th: number): Pose =>
      isPortraitSmall
        ? { th, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
        : { th, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };

    const getFocusPose = (hit: PrintHitData, currentTh: number): Pose => {
      const th = wrapAngleNear(hit.angle, currentTh);
      const dist = isPortraitSmall ? 5.1 : 4.26;
      const yOff = isPortraitSmall ? 0.72 : 0.46;
      return {
        th,
        r: hit.wall === "outer" ? R_OUTER - dist : R_INNER + dist,
        yaw: hit.wall === "outer" ? Math.PI / 2 : -Math.PI / 2,
        y: PY - yOff,
        pitch: 0,
      };
    };

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      isPortraitSmall = w < 768 || h > w * 1.05;
      camera.fov = w >= h ? 56 : 70;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const startD = getWalkOffsetD();
    let userTargetTh = startD;
    let scrollWalkOffset = 0;
    const pose: Pose = getWalkPose(startD);
    let glide: GlideState | null = null;
    let lastReportedChapter = -1;

    // Gentle intro glide once mounted
    if (!prefersReduced) {
      const introFrom = { ...pose, th: startD + 0.16, r: pose.r - 0.35 };
      Object.assign(pose, introFrom);
      glide = {
        startTime: performance.now(),
        duration: 1300,
        from: introFrom,
        to: getWalkPose(startD),
      };
    }

    const applyCameraPose = (p: Pose) => {
      const cx = p.r * Math.cos(p.th);
      const cz = p.r * Math.sin(p.th);
      camera.position.set(cx, p.y, cz);
      const tx = Math.sin(p.th);
      const tz = -Math.cos(p.th);
      const nx = Math.cos(p.th);
      const nz = Math.sin(p.th);
      const dx = Math.cos(p.yaw) * tx + Math.sin(p.yaw) * nx;
      const dz = Math.cos(p.yaw) * tz + Math.sin(p.yaw) * nz;
      camera.lookAt(cx + dx, p.y + p.pitch, cz + dz);
    };

    const startGlideTo = (to: Pose, durationMs: number, onComplete?: () => void) => {
      if (prefersReduced || durationMs <= 0) {
        Object.assign(pose, to);
        glide = null;
        onComplete?.();
        return;
      }
      glide = {
        startTime: performance.now(),
        duration: durationMs,
        from: { ...pose },
        to: { ...to },
        onComplete,
      };
    };

    const stepBack = () => {
      if (!focusedHitRef.current) return;
      const d = getWalkOffsetD();
      const targetWalkTh = pose.th + d;
      userTargetTh = targetWalkTh - scrollWalkOffset;
      setFocusedHit(null);
      setPillPos((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      startGlideTo(getWalkPose(targetWalkTh), 950);
    };

    const focusOnHit = (hit: PrintHitData) => {
      setFocusedHit(hit);
      const targetPose = getFocusPose(hit, pose.th);
      startGlideTo(targetPose, 950);
    };

    stepCallbackRef.current = (dir: 1 | -1) => {
      if (focusedHitRef.current) {
        stepBack();
      }
      const d = getWalkOffsetD();
      const combined = userTargetTh + scrollWalkOffset;
      const snapped = (Math.round((combined - d) / STEP) - dir) * STEP + d;
      userTargetTh = snapped - scrollWalkOffset;
    };

    stepBackCallbackRef.current = stepBack;

    focusChapterCallbackRef.current = (chapterIdx: number) => {
      // Find nearest outer-wall copy of chapterIdx
      let bestAngle = chapterIdx * STEP;
      let bestDiff = Infinity;
      for (let s = 0; s < OUTER_COUNT; s++) {
        if (s % GALLERY_CHAPTERS.length !== chapterIdx) continue;
        const cand = wrapAngleNear(s * STEP, pose.th);
        const diff = Math.abs(cand - pose.th);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestAngle = s * STEP;
        }
      }
      focusOnHit({ chapterIndex: chapterIdx, wall: "outer", angle: bestAngle });
    };

    // 4. Raycasting + Scroll-Safe Horizontal Drag & Click Controls
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDown = false;
    let isHorizontalDrag = false;
    let startX = 0;
    let startY = 0;
    let startTargetTh = 0;
    let activePointerId: number | null = null;

    const getHitAt = (clientX: number, clientY: number): PrintHitData | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(raycastTargets, false);
      if (hits.length === 0) return null;
      return hits[0].object.userData as PrintHitData;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (viewModeRef.current !== "gallery" || openChapterRef.current !== null) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      pointerDown = true;
      isHorizontalDrag = false;
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startTargetTh = userTargetTh;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (viewModeRef.current !== "gallery" || openChapterRef.current !== null) return;

      if (pointerDown && e.pointerId === activePointerId) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!isHorizontalDrag && Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy) * 0.95) {
          isHorizontalDrag = true;
          if (focusedHitRef.current) {
            stepBack();
            startTargetTh = userTargetTh;
            startX = e.clientX;
          }
          renderer.domElement.style.cursor = "grabbing";
        }
        if (isHorizontalDrag) {
          const sens = isPortraitSmall ? 0.0042 : 0.0024;
          userTargetTh = startTargetTh + (e.clientX - startX) * sens;
        }
        return;
      }

      // Desktop hover feedback & cursor pill over focused painting
      if (e.pointerType === "mouse") {
        const hit = getHitAt(e.clientX, e.clientY);
        renderer.domElement.style.cursor = hit ? "pointer" : "grab";
        const focused = focusedHitRef.current;
        if (
          focused &&
          hit &&
          hit.chapterIndex === focused.chapterIndex &&
          hit.wall === focused.wall
        ) {
          const rect = outer.getBoundingClientRect();
          setPillPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            visible: true,
          });
        } else {
          setPillPos((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointerDown || e.pointerId !== activePointerId) return;
      const dx = Math.abs(e.clientX - startX);
      const dy = Math.abs(e.clientY - startY);
      const wasDrag = isHorizontalDrag || dx > 8 || dy > 10;
      pointerDown = false;
      isHorizontalDrag = false;
      activePointerId = null;
      renderer.domElement.style.cursor = "grab";

      if (wasDrag || viewModeRef.current !== "gallery" || openChapterRef.current !== null) return;

      const hit = getHitAt(e.clientX, e.clientY);
      const focused = focusedHitRef.current;
      if (hit) {
        if (
          focused &&
          hit.chapterIndex === focused.chapterIndex &&
          hit.wall === focused.wall &&
          Math.abs(wrapAngleNear(hit.angle, focused.angle) - focused.angle) < 0.05
        ) {
          setOpenChapterIdx(hit.chapterIndex);
          setPillPos((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        } else {
          focusOnHit(hit);
        }
      } else if (focused) {
        stepBack();
      }
    };

    const onPointerCancel = () => {
      pointerDown = false;
      isHorizontalDrag = false;
      activePointerId = null;
      renderer.domElement.style.cursor = "grab";
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openChapterRef.current !== null) {
          handleCloseDetail();
        } else if (focusedHitRef.current) {
          stepBack();
        }
      }
    };

    // Passive vertical scroll coupling so the corridor advances naturally as user scrolls past #historia
    const onWindowScroll = () => {
      if (focusedHitRef.current || openChapterRef.current !== null) return;
      const rect = outer.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / Math.max(1, total)));
      scrollWalkOffset = -p * 0.72;
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    window.addEventListener("resize", resize);
    onWindowScroll();

    // Pause rAF loop whenever #historia is off-screen to preserve 0% idle GPU cost
    let isVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((en) => en.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    visObserver.observe(outer);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!isVisible || viewModeRef.current !== "gallery") return;

      if (glide) {
        const t = Math.min(1, (now - glide.startTime) / glide.duration);
        const eTh = 1 - Math.pow(1 - t, 4); // quartic ease-out
        const eYaw = 1 - Math.pow(1 - t, 2); // quadratic ease-out
        const ePos = 1 - Math.pow(1 - t, 3); // cubic ease-out

        pose.th = glide.from.th + (glide.to.th - glide.from.th) * eTh;
        pose.yaw = glide.from.yaw + (glide.to.yaw - glide.from.yaw) * eYaw;
        pose.r = glide.from.r + (glide.to.r - glide.from.r) * ePos;
        pose.y = glide.from.y + (glide.to.y - glide.from.y) * ePos;
        pose.pitch = glide.from.pitch + (glide.to.pitch - glide.from.pitch) * ePos;

        if (t >= 1) {
          const done = glide.onComplete;
          glide = null;
          done?.();
        }
      } else if (!focusedHitRef.current) {
        const combinedTarget = userTargetTh + scrollWalkOffset;
        const factor = prefersReduced ? 1 : 1 - Math.exp(-dt / 0.36);
        pose.th += (combinedTarget - pose.th) * factor;
        const walkTarget = getWalkPose(pose.th);
        pose.r += (walkTarget.r - pose.r) * factor;
        pose.yaw += (walkTarget.yaw - pose.yaw) * factor;
        pose.y += (walkTarget.y - pose.y) * factor;
        pose.pitch += (walkTarget.pitch - pose.pitch) * factor;

        // Track closest chapter on outer wall for live HUD caption
        const d = getWalkOffsetD();
        const slot = Math.round((pose.th - d) / STEP);
        const chapIdx = (((-slot) % GALLERY_CHAPTERS.length) + GALLERY_CHAPTERS.length) % GALLERY_CHAPTERS.length;
        if (chapIdx !== lastReportedChapter) {
          lastReportedChapter = chapIdx;
          setActiveWalkChapter(chapIdx);
        }
      }

      applyCameraPose(pose);
      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.clearTimeout(veilTimer);
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onWindowScroll);
      window.removeEventListener("resize", resize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [handleCloseDetail]);

  const currentHudChapter =
    focusedHit !== null ? GALLERY_CHAPTERS[focusedHit.chapterIndex] : GALLERY_CHAPTERS[activeWalkChapter];
  const openChapter = openChapterIdx !== null ? GALLERY_CHAPTERS[openChapterIdx] : null;
  const nextChapters =
    openChapterIdx !== null
      ? [1, 2, 3, 4].map(
          (offset) => GALLERY_CHAPTERS[(openChapterIdx + offset) % GALLERY_CHAPTERS.length]
        )
      : [];

  return (
    <div
      ref={outerContainerRef}
      data-testid="curved-gallery-stage"
      className="relative h-[82vh] min-h-[560px] max-h-[820px] w-full overflow-hidden rounded-[2rem] border border-[#f6ecdc]/18 bg-[#FCEFE2] text-[#2E120D] shadow-[0_28px_70px_rgba(12,6,3,0.62)] select-none"
    >
      {/* 1. WebGL 3D Curved Corridor Canvas */}
      <div
        ref={canvasHostRef}
        style={{ touchAction: "pan-y" }}
        className="absolute inset-0 h-full w-full"
      />

      {/* Load Veil */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-[#FCEFE2] transition-opacity duration-700 ${
          veilVisible && !webglUnavailable ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* 2. Top Archival Gallery Header Bar */}
      <div
        className={`absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-7 py-3.5 transition-colors duration-300 ${
          viewMode === "list" || openChapter !== null
            ? "border-b border-[#2E120D]/15 bg-[#FDF3E8]/95 backdrop-blur-sm"
            : "bg-gradient-to-b from-[#FCEFE2]/85 via-[#FCEFE2]/40 to-transparent"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => handleSwitchMode("gallery")}
            className="font-editorial text-base sm:text-lg font-semibold tracking-tight text-[#2E120D] cursor-pointer whitespace-nowrap"
          >
            <span className="sm:hidden">20sobre20</span>
            <span className="hidden sm:inline">veinte sobre veinte</span>
          </button>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E120D]/60">
            · Galería de Origen (@20sobre20.restaurante)
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {openChapter !== null ? (
            <button
              type="button"
              onClick={handleCloseDetail}
              className="rounded-full border border-[#2E120D]/35 bg-[#FCEFE2] px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2E120D] hover:bg-[#2E120D] hover:text-[#FFF6EC] transition-colors cursor-pointer"
            >
              ← Volver al corredor
            </button>
          ) : null}

          <div
            role="tablist"
            aria-label="Modo de visualización de la galería"
            className="inline-flex items-center rounded-full border border-[#2E120D]/35 bg-[#FCEFE2]/90 p-0.5"
          >
            {!webglUnavailable ? (
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "gallery"}
                onClick={() => handleSwitchMode("gallery")}
                className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  viewMode === "gallery" && openChapter === null
                    ? "bg-[#2E120D] text-[#FFF6EC]"
                    : "text-[#2E120D]/75 hover:text-[#2E120D]"
                }`}
              >
                Galería 3D
              </button>
            ) : null}
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "list"}
              onClick={() => handleSwitchMode("list")}
              className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#2E120D] text-[#FFF6EC]"
                  : "text-[#2E120D]/75 hover:text-[#2E120D]"
              }`}
            >
              Álbum (12)
            </button>
          </div>
        </div>
      </div>

      {/* 3. Gallery 3D HUD Overlay (Fades out while Album or Story Sheet is open) */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
          viewMode === "gallery" && openChapter === null && !webglUnavailable
            ? "opacity-100"
            : "opacity-0 invisible"
        }`}
      >
        {/* Subtle bottom scrim so cream/gold typography reads crisply over the deep burgundy floor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#240910]/85 via-[#240910]/45 to-transparent"
        />

        {/* Left Circular Step Arrows (Desktop vertical / Mobile bottom-left horizontal) */}
        <div className="pointer-events-auto absolute bottom-5 left-4 sm:left-7 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 flex flex-row sm:flex-col gap-2.5">
          <button
            type="button"
            onClick={() => stepCallbackRef.current?.(-1)}
            aria-label="Retroceder en la galería 3D"
            className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-[1.5px] border-[#2E120D] bg-[#FCEFE2]/92 text-lg text-[#2E120D] shadow-md backdrop-blur-xs transition-colors hover:bg-[#2E120D] hover:text-[#FCEFE2] cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => stepCallbackRef.current?.(1)}
            aria-label="Avanzar en la galería 3D"
            className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-[1.5px] border-[#2E120D] bg-[#FCEFE2]/92 text-lg text-[#2E120D] shadow-md backdrop-blur-xs transition-colors hover:bg-[#2E120D] hover:text-[#FCEFE2] cursor-pointer"
          >
            →
          </button>
        </div>

        {/* Right Hint Block (High-contrast cream over burgundy floor on desktop, pill over parchment on mobile top) */}
        <div className="absolute right-4 sm:right-7 top-16 sm:top-auto sm:bottom-9 text-right font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.13em] leading-[1.6]">
          {focusedHit ? (
            <div className="rounded-xl bg-[#240910]/78 px-3 py-1.5 text-[#FFF6EC] sm:bg-transparent sm:p-0 sm:drop-shadow-[0_2px_8px_rgba(20,6,9,0.75)]">
              <p className="font-semibold text-[#F4C070]">Toca el cuadro para leer su historia</p>
              <p className="text-[#FCEFE2]/90">Esc o toca fuera para retroceder</p>
            </div>
          ) : (
            <div className="rounded-xl bg-[#240910]/72 px-3 py-1.5 text-[#FCEFE2] sm:bg-transparent sm:p-0 sm:drop-shadow-[0_2px_8px_rgba(20,6,9,0.75)]">
              <p>Arrastra o usa ← → para caminar</p>
              <p className="text-[#F4C070]">Toca cualquier cuadro para acercarte</p>
            </div>
          )}
        </div>

        {/* Focused CTA Pill (Mobile auto-centered / Desktop tracks cursor or sits neatly below print) */}
        {focusedHit ? (
          <button
            type="button"
            onClick={() => setOpenChapterIdx(focusedHit.chapterIndex)}
            style={
              pillPos.visible
                ? {
                    left: `${pillPos.x}px`,
                    top: `${pillPos.y}px`,
                    transform: "translate(-50%, -50%)",
                  }
                : undefined
            }
            className={`pointer-events-auto absolute z-30 rounded-full bg-[#2E120D] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#FFF6EC] shadow-xl transition-transform hover:scale-105 hover:bg-[#6B1A2C] cursor-pointer ${
              pillPos.visible
                ? ""
                : "left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2"
            }`}
          >
            Leer historia →
          </button>
        ) : null}

        {/* Bottom-Left Ringside-Style Condensed Headline Caption (High-contrast cream & gold over burgundy floor) */}
        <div className="pointer-events-auto absolute bottom-20 left-4 right-4 sm:bottom-7 sm:left-7 sm:right-auto max-w-[92%]">
          <p className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F4C070] drop-shadow-[0_1px_6px_rgba(18,5,8,0.85)]">
            Estás recorriendo · {currentHudChapter.indexLabel} / 12 — {currentHudChapter.year} ·{" "}
            {currentHudChapter.stage}
          </p>
          <div className="mt-1 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:gap-5">
            <h2 className="font-condensed text-[46px] sm:text-[78px] lg:text-[96px] font-semibold uppercase leading-[0.86] tracking-[0.01em] text-[#FFF6EC] drop-shadow-[0_4px_18px_rgba(18,5,8,0.75)]">
              NUESTRA HISTORIA
            </h2>
            <button
              type="button"
              onClick={() => handleSwitchMode("list")}
              className="border-b border-[#F4C070]/85 pb-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-[#FFF6EC] transition-colors hover:border-[#FFF6EC] hover:text-[#F4C070] cursor-pointer sm:mb-1.5 drop-shadow-[0_2px_8px_rgba(18,5,8,0.8)]"
            >
              Ver álbum completo →
            </button>
          </div>
        </div>

        {/* Bottom-Right Quick Focus Exit Button when focused */}
        {focusedHit ? (
          <button
            type="button"
            onClick={() => stepBackCallbackRef.current?.()}
            className="pointer-events-auto absolute bottom-5 right-4 sm:bottom-24 sm:right-7 rounded-full border border-[#F4C070]/65 bg-[#240910]/88 px-3.5 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#FFF6EC] hover:bg-[#6B1A2C] transition-colors cursor-pointer"
          >
            ← Alejar cámara
          </button>
        ) : null}
      </div>

      {/* 4. Archival Album 4-by-4 Carousel View (3 Slides x 4 Real Instagram Photos = 12, Zero Clipping) */}
      {viewMode === "list" && openChapter === null ? (
        <div
          data-testid="gallery-album-list"
          className="absolute inset-0 z-[25] flex flex-col bg-[#FDF3E8] px-3.5 sm:px-8 pt-[58px] pb-3.5"
        >
          {/* Compact 1-Row Sub-Header */}
          <div className="shrink-0 flex items-baseline justify-between gap-3 border-b border-[#2E120D]/14 pb-2">
            <div className="min-w-0 flex items-baseline gap-2.5">
              <h3 className="truncate font-condensed text-xl sm:text-3xl font-semibold uppercase leading-none text-[#2E120D]">
                <span className="sm:hidden">Álbum de Historia</span>
                <span className="hidden sm:inline">Nuestra Historia — Álbum (12)</span>
              </h3>
              <span className="hidden md:inline font-mono text-[10.5px] text-[#2E120D]/60">
                · Toca cualquier foto para leer su historia
              </span>
            </div>
            <span className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6B1A2C]">
              Lámina {albumPage + 1} de {ALBUM_GROUPS.length}
            </span>
          </div>

          {/* 4-in-1 Horizontal Swipeable Carousel Track (Fits 100% height with 0 cut-off pixels) */}
          <div
            className="mt-2.5 flex-1 min-h-0 overflow-hidden"
            onTouchStart={handleAlbumTouchStart}
            onTouchEnd={handleAlbumTouchEnd}
          >
            <div
              data-testid="album-carousel-track"
              className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translate3d(-${albumPage * 100}%, 0, 0)` }}
            >
              {ALBUM_GROUPS.map((group) => (
                <div
                  key={group.id}
                  data-testid={`album-slide-${group.id}`}
                  className="grid h-full w-full shrink-0 grid-cols-2 grid-rows-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:grid-rows-1"
                >
                  {group.items.map((chap) => (
                    <button
                      key={chap.id}
                      type="button"
                      data-testid={`album-card-${chap.indexLabel}`}
                      onClick={() => setOpenChapterIdx(chap.id)}
                      className="group flex min-h-0 min-w-0 flex-col text-left focus:outline-none cursor-pointer"
                    >
                      <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-sm bg-[#F3DFC8] p-1.5 sm:p-2.5 shadow-[0_6px_18px_rgba(46,18,13,0.10)] transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="relative h-full w-full overflow-hidden bg-[#2b1a11]">
                          <img
                            src={chap.image}
                            alt={chap.alt}
                            width={480}
                            height={640}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-[#240910]/82 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#F4C070]">
                            {chap.indexLabel}
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0 pt-1.5">
                        <p className="line-clamp-1 font-editorial text-xs sm:text-sm font-semibold leading-tight text-[#2E120D] group-hover:text-[#6B1A2C] transition-colors">
                          {chap.title}
                        </p>
                        <p className="hidden lg:block line-clamp-1 font-editorial text-xs italic text-[#2E120D]/65">
                          {chap.subtitle}
                        </p>
                        <p className="mt-0.5 line-clamp-1 font-mono text-[10px] text-[#6B1A2C]">
                          {chap.year} · {chap.stage}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Bottom Carousel Bar (Arrows + 3 Clickable Stage Segments) */}
          <div
            data-testid="album-carousel-bar"
            className="mt-2.5 shrink-0 flex items-center justify-between gap-2.5 border-t border-[#2E120D]/14 pt-2.5"
          >
            <button
              type="button"
              onClick={handleAlbumPrev}
              aria-label="Cuatro fotos anteriores"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E120D]/35 bg-[#FCEFE2] text-sm font-bold text-[#2E120D] transition-colors hover:bg-[#2E120D] hover:text-[#FFF6EC] cursor-pointer"
            >
              ←
            </button>

            <div
              role="tablist"
              aria-label="Seleccionar grupo de 4 fotos"
              className="grid flex-1 max-w-md mx-auto grid-cols-3 gap-1.5"
            >
              {ALBUM_GROUPS.map((group) => {
                const isActive = albumPage === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setAlbumPage(group.id)}
                    className={`rounded-full border px-2 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      isActive
                        ? "border-[#6B1A2C] bg-[#6B1A2C] text-[#FFF6EC] shadow-xs"
                        : "border-[#2E120D]/20 bg-[#F8E6D6]/75 text-[#2E120D]/75 hover:border-[#6B1A2C]/50 hover:text-[#2E120D]"
                    }`}
                  >
                    <span>{group.range}</span>
                    <span className="hidden sm:inline"> · {group.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAlbumNext}
              aria-label="Siguientes cuatro fotos"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E120D]/35 bg-[#FCEFE2] text-sm font-bold text-[#2E120D] transition-colors hover:bg-[#2E120D] hover:text-[#FFF6EC] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      ) : null}

      {/* 5. Editorial Chapter Story Detail Sheet (Adapted from Ringside Print Page) */}
      {openChapter !== null ? (
        <div
          data-testid="gallery-story-sheet"
          data-lenis-prevent
          className="absolute inset-0 z-[25] overflow-y-auto bg-[#FDF3E8] pt-16"
        >
          {/* Prev / Next Chapter Navigation Bar inside Story Sheet */}
          <div className="border-b border-[#2E120D]/12 bg-[#F8E6D6]/65 px-4 sm:px-10 py-2.5">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setOpenChapterIdx(
                    (openChapter.id + GALLERY_CHAPTERS.length - 1) % GALLERY_CHAPTERS.length
                  )
                }
                className="rounded-full border border-[#2E120D]/25 bg-[#FDF3E8] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#2E120D] hover:bg-[#2E120D] hover:text-[#FFF6EC] transition-colors cursor-pointer"
              >
                ← Anterior
              </button>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B1A2C]">
                Foto {openChapter.indexLabel} / {GALLERY_CHAPTERS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setOpenChapterIdx((openChapter.id + 1) % GALLERY_CHAPTERS.length)
                }
                className="rounded-full border border-[#2E120D]/25 bg-[#FDF3E8] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#2E120D] hover:bg-[#2E120D] hover:text-[#FFF6EC] transition-colors cursor-pointer"
              >
                Siguiente →
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-5xl px-5 sm:px-10 py-6 sm:py-9">
            <div className="grid gap-8 md:grid-cols-12 items-start">
              {/* Left Framed Artwork with Archival Mat */}
              <div className="md:col-span-5">
                <div className="mx-auto max-w-[340px] rounded-sm bg-[#F3DFC8] p-3.5 shadow-[0_14px_34px_rgba(46,18,13,0.14)]">
                  <div className="aspect-[3/4] overflow-hidden bg-[#2b1a11]">
                    <img
                      src={openChapter.image}
                      alt={openChapter.alt}
                      width={600}
                      height={800}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mx-auto mt-3 flex max-w-[340px] items-center justify-between font-mono text-[11px] text-[#2E120D]/65">
                  <span>{openChapter.indexLabel} / 12</span>
                  <span>@20sobre20.restaurante</span>
                </div>
              </div>

              {/* Right Editorial Story Column */}
              <div className="md:col-span-7 space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B1A2C]">
                  Capítulo {openChapter.indexLabel} · {openChapter.year} · {openChapter.stage}
                </p>
                <h3 className="font-condensed text-4xl sm:text-5xl font-semibold uppercase leading-[0.95] text-[#2E120D]">
                  {openChapter.title}
                </h3>
                <p className="font-editorial text-lg italic text-[#2E120D]/75">
                  {openChapter.subtitle}
                </p>
                <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#2E120D]/80 max-w-xl">
                  {openChapter.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl border border-[#2E120D]/15 bg-[#F8E6D6]/70 px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B1A2C]">
                      Sello de Origen
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#2E120D]">
                      {openChapter.highlight}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#2E120D]/15 bg-[#F8E6D6]/70 px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B1A2C]">
                      Ubicación
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#2E120D]">
                      {openChapter.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-3">
                  <a
                    href={RESTAURANT.whatsappReserveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#6B1A2C] px-5 py-3 font-condensed text-sm font-semibold uppercase tracking-[0.12em] text-[#FFF6EC] hover:bg-[#842238] transition-colors"
                  >
                    Reservar mesa en Punta Hermosa →
                  </a>
                  <a
                    href={RESTAURANT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#2E120D]/35 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2E120D] hover:bg-[#2E120D] hover:text-[#FFF6EC] transition-colors"
                  >
                    Ver en Instagram ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Collection Band ("Siguientes en el recorrido") */}
          <div className="mt-4 border-t border-[#2E120D]/12 bg-[#F8E6D6] px-5 sm:px-10 py-8">
            <div className="mx-auto max-w-5xl">
              <p className="font-condensed text-2xl sm:text-3xl font-semibold uppercase text-[#2E120D]">
                Siguientes en el recorrido
              </p>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {nextChapters.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOpenChapterIdx(item.id)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="rounded-sm bg-[#F3DFC8] p-2 shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="aspect-[3/4] overflow-hidden bg-[#2b1a11]">
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={320}
                          height={420}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <p className="mt-2 font-editorial text-xs sm:text-sm font-medium text-[#2E120D] group-hover:text-[#6B1A2C]">
                      {item.title}
                    </p>
                    <p className="font-mono text-[10px] text-[#6B1A2C]">
                      {item.indexLabel} · {item.year}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
