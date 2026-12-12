import { useEffect, useId, useRef, useState } from "react";
import HeroWebGLCanvas from "./HeroWebGLCanvas";

interface UnicornSceneInstance {
  destroy?: () => void;
}

interface UnicornStudioGlobal {
  addScene?: (options: {
    elementId: string;
    fps?: number;
    scale?: number;
    dpi?: number;
    projectId: string;
    lazyLoad?: boolean;
    interactivity?: {
      mouse?: {
        disableMobile?: boolean;
      };
    };
  }) => Promise<UnicornSceneInstance>;
  init?: () => Promise<UnicornSceneInstance[]>;
  destroy?: () => void;
}

declare global {
  interface Window {
    UnicornStudio?: UnicornStudioGlobal;
  }
}

export interface UnicornSceneProps {
  /**
   * Optional Unicorn Studio project ID. Falls back to VITE_UNICORN_PROJECT_ID,
   * or renders the Three.js + atmospheric mist shader fallback when unset.
   */
  projectId?: string;
  className?: string;
  fps?: number;
  scale?: number;
  dpi?: number;
}

const UNICORN_SDK_URL =
  "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js";

function loadUnicornSdk(): Promise<UnicornStudioGlobal | undefined> {
  if (typeof window === "undefined") return Promise.resolve(undefined);
  if (window.UnicornStudio) return Promise.resolve(window.UnicornStudio);

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-unicorn-sdk="true"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(window.UnicornStudio), {
        once: true,
      });
      existing.addEventListener(
        "error",
        () => reject(new Error("Unicorn Studio SDK failed to load")),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = UNICORN_SDK_URL;
    script.async = true;
    script.dataset.unicornSdk = "true";
    script.onload = () => resolve(window.UnicornStudio);
    script.onerror = () =>
      reject(new Error("Unicorn Studio SDK failed to load"));
    document.head.appendChild(script);
  });
}

/**
 * Reusable Unicorn Studio WebGL scene wrapper.
 * Initializes Unicorn Studio inside useEffect with full cleanup on unmount,
 * and falls back cleanly to HeroWebGLCanvas + atmospheric mist when no projectId is configured.
 */
export default function UnicornScene({
  projectId,
  className = "",
  fps = 60,
  scale = 1,
  dpi = 1.5,
}: UnicornSceneProps) {
  const reactId = useId();
  const elementId = `unicorn-scene-${reactId.replace(/:/g, "")}`;
  const resolvedProjectId =
    projectId?.trim() ||
    (import.meta.env.VITE_UNICORN_PROJECT_ID as string | undefined)?.trim() ||
    "";

  const [unicornFailed, setUnicornFailed] = useState(false);
  const sceneInstanceRef = useRef<UnicornSceneInstance | null>(null);

  useEffect(() => {
    if (!resolvedProjectId) return;

    let cancelled = false;

    async function mountUnicornScene() {
      try {
        const sdk = await loadUnicornSdk();
        if (cancelled || !sdk?.addScene) {
          if (!cancelled) setUnicornFailed(true);
          return;
        }

        const instance = await sdk.addScene({
          elementId,
          projectId: resolvedProjectId,
          fps,
          scale,
          dpi,
          lazyLoad: false,
          interactivity: {
            mouse: { disableMobile: true },
          },
        });

        if (cancelled) {
          instance?.destroy?.();
          return;
        }
        sceneInstanceRef.current = instance;
      } catch {
        if (!cancelled) {
          setUnicornFailed(true);
        }
      }
    }

    void mountUnicornScene();

    return () => {
      cancelled = true;
      sceneInstanceRef.current?.destroy?.();
      sceneInstanceRef.current = null;
    };
  }, [resolvedProjectId, elementId, fps, scale, dpi]);

  const showFallback = !resolvedProjectId || unicornFailed;

  return (
    <div
      className={`relative overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Atmospheric editorial mist & grid baseline */}
      <div className="absolute inset-0 editorial-mist" />
      <div className="absolute inset-0 editorial-grid-overlay opacity-70" />

      {showFallback ? (
        <HeroWebGLCanvas className="absolute inset-0 h-full w-full" />
      ) : (
        <div id={elementId} className="absolute inset-0 h-full w-full" />
      )}

      {/* Subtle bottom vignette so content reads sharply */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,14,16,0.15) 0%, rgba(14,14,16,0.45) 75%, #0e0e10 100%)",
        }}
      />
    </div>
  );
}
