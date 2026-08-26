// Originkit preset `custom-style` — props baked into the default export.
"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
const RenderTarget = {
  current: () => "preview",
  canvas: "canvas",
  export: "export",
  thumbnail: "thumbnail",
  preview: "preview",
};
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * CoverflowCarousel — Responsive & Seamless Coverflow Gallery
 */

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type CoverflowImage = {
  src?: any;
  srcUrl?: string;
  alt?: string;
};

type Props = {
  images: CoverflowImage[];
  activeWidth: number;
  activeHeight: number;
  restWidth: number;
  restHeight: number;
  gap: number;
  radius: number;
  showArrows: boolean;
  arrowColor: string;
  arrowBackground: string;
  arrowSize: number;
  arrowPosition: number;
  autoplay: boolean;
  autoplayDirection: "leftToRight" | "rightToLeft";
  transition: any;
  style?: React.CSSProperties;
};

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const PLACEHOLDER_URLS = [
  "/hero1.png",
  "/hero2.png",
  "/hero3.png",
  "/hero4.png",
  "/hero5.png",
];

const DEFAULT_IMAGES: CoverflowImage[] = PLACEHOLDER_URLS.map((url, i) => ({
  srcUrl: url,
  alt: `Coverflow card ${i + 1}`,
}));

const RENDER_RANGE = 6;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function resolveImageSrc(input: any): string {
  if (!input) return "";
  if (typeof input === "string") return input;
  if (typeof input === "object" && input.src) return input.src;
  return "";
}

function resolveImageSrcSet(input: any): string | undefined {
  if (input && typeof input === "object" && input.srcSet) return input.srcSet;
  return undefined;
}

function resolveItemSrc(item: CoverflowImage | undefined): string {
  const override = item?.srcUrl && item.srcUrl.trim();
  if (override) return override;
  return resolveImageSrc(item?.src);
}

type Sizing = {
  restWidth: number;
  restHeight: number;
  activeWidth: number;
  activeHeight: number;
};

function relOf(index: number, pos: number, count: number): number {
  let rel = (((index - pos) % count) + count) % count;
  if (rel > count / 2) rel -= count;
  return rel;
}

function xForRel(rel: number, s: Sizing, gap: number): number {
  const ar = Math.abs(rel);
  const c1 = s.activeWidth / 2 + gap + s.restWidth / 2;
  const pitch = s.restWidth + gap;
  const mag = ar <= 1 ? ar * c1 : c1 + (ar - 1) * pitch;
  return (rel < 0 ? -1 : 1) * mag;
}

function blendForRel(rel: number): number {
  return Math.min(Math.abs(rel), 1);
}

// -----------------------------------------------------------------------------
// Card
// -----------------------------------------------------------------------------
function Card({
  item,
  index,
  pos,
  count,
  R,
  sizing,
  gap,
  radius,
  onSelect,
  isMobile,
}: {
  item: CoverflowImage | undefined;
  index: number;
  pos: MotionValue<number>;
  count: number;
  R: number;
  sizing: Sizing;
  gap: number;
  radius: number;
  onSelect: ((index: number) => void) | undefined;
  isMobile: boolean;
}) {
  const src = resolveItemSrc(item);

  const x = useTransform(pos, (p: number) =>
    xForRel(relOf(index, p, count), sizing, gap),
  );
  const opacity = useTransform(pos, (p: number) => {
    const ar = Math.abs(relOf(index, p, count));
    if (isMobile) {
      // إخفاء الكروت الجانبية بالكامل واستعراض الصورة الرئيسية فقط
      return ar < 0.5 ? 1 : 0;
    }
    return ar <= R ? 1 : ar >= R + 1 ? 0 : 1 - (ar - R);
  });
  const zIndex = useTransform(pos, (p: number) =>
    Math.round(1000 - Math.abs(relOf(index, p, count)) * 100),
  );

  // NEW: scale instead of width/height
  const scaleX = useTransform(pos, (p: number) => {
    const a = blendForRel(relOf(index, p, count));
    const w = sizing.activeWidth + (sizing.restWidth - sizing.activeWidth) * a;
    return sizing.activeWidth > 0 ? w / sizing.activeWidth : 1;
  });
  const scaleY = useTransform(pos, (p: number) => {
    const a = blendForRel(relOf(index, p, count));
    const h =
      sizing.activeHeight + (sizing.restHeight - sizing.activeHeight) * a;
    return sizing.activeHeight > 0 ? h / sizing.activeHeight : 1;
  });

  const borderRadius = useTransform(pos, (p: number) => {
    const a = blendForRel(relOf(index, p, count));
    const w = sizing.activeWidth + (sizing.restWidth - sizing.activeWidth) * a;
    const h =
      sizing.activeHeight + (sizing.restHeight - sizing.activeHeight) * a;
    return (Math.max(0, Math.min(20, radius)) / 20) * (Math.min(w, h) / 2);
  });

  // Soft natural elevation shadow with negative spread to avoid border clipping
  const boxShadow = useTransform(pos, (p: number) =>
    Math.abs(relOf(index, p, count)) < 0.5
      ? "0 20px 40px -12px rgba(0,0,0,0.35), inset 0 0 0 1px rgba(255,255,255,0.12)"
      : "0 10px 25px -8px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.08)",
  );

  return (
    <motion.div
      onClick={onSelect ? () => onSelect(index) : undefined}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        x,
        zIndex,
        opacity,
        cursor: onSelect ? "pointer" : "default",
      }}
    >
      <motion.div
        style={{
          x: "-50%",
          y: "-50%",
          width: sizing.activeWidth, // static, always real — no zero flash
          height: sizing.activeHeight, // static, always real — no zero flash
          scaleX,
          scaleY,
          borderRadius,
          boxShadow,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "inherit",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {src ? (
            <Image
              src={src}
              alt={item?.alt || ""}
              fill
              sizes="(max-width: 640px) 88vw, 600px"
              draggable={false}
              style={{
                objectFit: "cover",
                pointerEvents: "none",
                userSelect: "none",
              }}
            />
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}
// -----------------------------------------------------------------------------
// ArrowButton
// -----------------------------------------------------------------------------

function ArrowButton({
  side,
  onClick,
  color,
  background,
  size,
  position,
}: {
  side: "left" | "right";
  onClick: () => void;
  color: string;
  background: string;
  size: number;
  position: number;
}) {
  const isLeft = side === "left";
  const p = Math.max(0, Math.min(100, position));
  const inset = `calc((50% - ${size}px) * ${(100 - p) / 100})`;
  return (
    <button
      type="button"
      aria-label={isLeft ? "Previous" : "Next"}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={{
        position: "absolute",
        top: "50%",
        [isLeft ? "left" : "right"]: inset,
        transform: "translateY(-50%)",
        width: size,
        height: size,
        borderRadius: "50%",
        border: "none",
        background,
        color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
        zIndex: 2000,
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <svg
        width={size * 0.4}
        height={size * 0.4}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pointerEvents: "none" }}
      >
        {isLeft ? (
          <polyline points="15 18 9 12 15 6" />
        ) : (
          <polyline points="9 18 15 12 9 6" />
        )}
      </svg>
    </button>
  );
}

// -----------------------------------------------------------------------------
// Main Component
// -----------------------------------------------------------------------------

function __OriginkitBase_CoverflowCarousel(props: Props) {
  props = { ...COMPONENT_DEFAULTS, ...props };
  const {
    images: rawImages,
    activeWidth,
    activeHeight,
    restWidth,
    gap,
    radius,
    showArrows,
    arrowColor,
    arrowBackground,
    arrowSize,
    arrowPosition,
    autoplay,
    autoplayDirection,
    transition: transitionProp,
    style,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(1000);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setContainerWidth(entry.contentRect.width);
        }
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Aspect ratio calculation to avoid stretched image distortion
  const aspectRatio = useMemo(
    () => (activeHeight > 0 ? activeWidth / activeHeight : 1.5),
    [activeWidth, activeHeight],
  );

  // Proportional scale factor relative to container width
  // تحديد الشاشات الصغيرة (مثلاً أقل من 640px)
  const isMobile = containerWidth < 640;

  // تعديل أبعاد الصورة الرئيسية والجانبية بناءً على نوع الشاشة
  const effectiveActiveWidth = isMobile
    ? Math.min(containerWidth * 0.88, activeWidth)
    : activeWidth;
  const effectiveRestWidth = isMobile ? 0 : restWidth;
  const effectiveGap = isMobile ? 0 : gap;

  const scale = useMemo(() => {
    if (!containerWidth) return 1;
    if (isMobile) return 1; // عدم تقليص الحجم بشكل مفرط في الموبايل
    const idealWidth = activeWidth + restWidth + gap * 2;
    return Math.min(1, Math.max(0.42, containerWidth / idealWidth));
  }, [containerWidth, activeWidth, restWidth, gap, isMobile]);

  const scaledActiveWidth = effectiveActiveWidth * scale;
  const scaledActiveHeight = scaledActiveWidth / aspectRatio;
  const scaledRestWidth = effectiveRestWidth * scale;
  const scaledRestHeight = scaledRestWidth / aspectRatio;
  const scaledGap = effectiveGap * scale;
  const scaledArrowSize = arrowSize * scale;

  const renderTarget = RenderTarget.current();
  const isStatic =
    renderTarget === RenderTarget.export ||
    renderTarget === RenderTarget.thumbnail;
  const prefersReducedMotion = useReducedMotion();

  const images = useMemo(
    () =>
      Array.isArray(rawImages) && rawImages.length > 0
        ? rawImages
        : DEFAULT_IMAGES,
    [rawImages],
  );
  const count = Math.max(1, images.length);

  const sizing: Sizing = useMemo(
    () => ({
      restWidth: scaledRestWidth,
      restHeight: scaledRestHeight,
      activeWidth: scaledActiveWidth,
      activeHeight: scaledActiveHeight,
    }),
    [scaledRestWidth, scaledRestHeight, scaledActiveWidth, scaledActiveHeight],
  );

  const moveDur =
    typeof transitionProp?.duration === "number"
      ? transitionProp.duration
      : 0.5;
  const dwell =
    typeof transitionProp?.delay === "number"
      ? Math.max(0, transitionProp.delay)
      : 1.2;

  const R = Math.max(1, Math.min(RENDER_RANGE, Math.floor(count / 2) - 1));

  const pos = useMotionValue(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTRef = useRef<number | null>(null);
  const autoplayingRef = useRef(false);
  const dirRef = useRef(1);
  const dwellAccRef = useRef(0);
  const moveDurRef = useRef(moveDur);
  moveDurRef.current = moveDur;
  const dwellRef = useRef(dwell);
  dwellRef.current = dwell;
  const reducedRef = useRef(prefersReducedMotion);
  reducedRef.current = prefersReducedMotion;

  const tick = useCallback(
    (t: number) => {
      const last = lastTRef.current ?? t;
      const dt = Math.min((t - last) / 1000, 1 / 30);
      lastTRef.current = t;

      const cur = pos.get();
      const diff = targetRef.current - cur;
      const dur = Math.max(0.08, moveDurRef.current);
      const step = (1 / dur) * dt;
      const arriving = reducedRef.current || Math.abs(diff) <= step;

      if (arriving) {
        pos.set(targetRef.current);
        if (autoplayingRef.current) {
          dwellAccRef.current += dt;
          if (dwellAccRef.current >= Math.max(0, dwellRef.current)) {
            dwellAccRef.current = 0;
            targetRef.current += dirRef.current;
          }
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
        rafRef.current = null;
        lastTRef.current = null;
        return;
      }

      pos.set(cur + Math.sign(diff) * step);
      rafRef.current = requestAnimationFrame(tick);
    },
    [pos],
  );

  const ensureRunning = useCallback(() => {
    if (rafRef.current == null) {
      lastTRef.current = null;
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  const goNext = useCallback(() => {
    targetRef.current += 1;
    ensureRunning();
  }, [ensureRunning]);
  const goPrev = useCallback(() => {
    targetRef.current -= 1;
    ensureRunning();
  }, [ensureRunning]);
  const goTo = useCallback(
    (index: number) => {
      const cur = targetRef.current;
      let d = index - cur;
      d = ((d % count) + count) % count;
      if (d > count / 2) d -= count;
      targetRef.current = cur + d;
      ensureRunning();
    },
    [ensureRunning, count],
  );

  useEffect(() => {
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, []);

  useEffect(() => {
    const on = !isStatic && autoplay && count > 1;
    autoplayingRef.current = on;
    if (on) {
      dirRef.current = autoplayDirection === "leftToRight" ? -1 : 1;
      dwellAccRef.current = 0;
      ensureRunning();
    }
    return () => {
      autoplayingRef.current = false;
    };
  }, [isStatic, autoplay, autoplayDirection, count, ensureRunning]);

  const isHoveredRef = useRef(false);
  useEffect(() => {
    if (isStatic || autoplay) return;
    const onKey = (e: KeyboardEvent) => {
      if (!isHoveredRef.current) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isStatic, autoplay, goPrev, goNext]);

  // Dynamically calculate container height to leave shadow headroom
  const minContainerHeight = Math.max(220, scaledActiveHeight + 80);

  const containerStyle: React.CSSProperties = {
    ...style,
    position: "relative",
    width: "100%",
    height: "100%",
    minWidth: 280,
    minHeight: minContainerHeight,
    overflow: "hidden",
    userSelect: "none",
    touchAction: isStatic ? undefined : "pan-y",
    outline: "none",
  };

  const selectable = !isStatic && !autoplay;
  const cards = images.map((img, i) => (
    <Card
      key={i}
      item={img}
      index={i}
      pos={pos}
      count={count}
      R={R}
      sizing={sizing}
      gap={scaledGap}
      radius={radius}
      onSelect={selectable ? goTo : undefined}
      isMobile={isMobile}
    />
  ));

  const arrows = showArrows && count > 1 && (
    <>
      <ArrowButton
        side="left"
        onClick={isStatic ? () => {} : goPrev}
        color={arrowColor}
        background={arrowBackground}
        size={scaledArrowSize}
        position={arrowPosition}
      />
      <ArrowButton
        side="right"
        onClick={isStatic ? () => {} : goNext}
        color={arrowColor}
        background={arrowBackground}
        size={scaledArrowSize}
        position={arrowPosition}
      />
    </>
  );

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onFocus={() => {
        isHoveredRef.current = true;
      }}
      onBlur={() => {
        isHoveredRef.current = false;
      }}
      style={containerStyle}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          isolation: "isolate",
          zIndex: 0,
        }}
      >
        {cards}
      </div>
      {arrows}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Defaults + property controls
// -----------------------------------------------------------------------------

const COMPONENT_DEFAULTS = {
  images: DEFAULT_IMAGES,
  activeWidth: 600,
  activeHeight: 400,
  restWidth: 240,
  restHeight: 160,
  gap: 30,
  radius: 4,
  showArrows: true,
  arrowColor: "#000000",
  arrowBackground: "#FFFFFF",
  arrowSize: 56,
  arrowPosition: 95,
  autoplay: false,
  autoplayDirection: "rightToLeft",
  transition: {
    type: "tween",
    duration: 0.3,
    delay: 1,
    ease: "easeInOut",
  },
};

const __originkitPresetProps = {
  images: [
    {
      srcUrl: "/hero1.png",
      alt: "Hero image 1",
    },
    {
      srcUrl: "/hero2.png",
      alt: "Hero image 2",
    },
    {
      srcUrl: "/hero3.png",
      alt: "Hero image 3",
    },
    {
      srcUrl: "/hero4.png",
      alt: "Hero image 4",
    },
    {
      srcUrl: "/hero5.png",
      alt: "Hero image 4",
    },
  ],
  activeWidth: 600,
  activeHeight: 400,
  restWidth: 240,
  restHeight: 160,
  gap: 30,
  radius: 4,
  showArrows: true,
  arrowColor: "#000000",
  arrowBackground: "#FFFFFF",
  arrowSize: 56,
  arrowPosition: 95,
  autoplay: false,
  autoplayDirection: "rightToLeft",
  transition: {
    type: "spring",
    stiffness: 800,
    damping: 60,
    mass: 1,
    delay: 1,
  },
};

export default function CoverflowCarousel(props: Partial<Props>) {
  const merged = { ...__originkitPresetProps, ...props } as Props;
  return <__OriginkitBase_CoverflowCarousel {...merged} />;
}
