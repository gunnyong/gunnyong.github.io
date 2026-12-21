import { createContext, createEffect, createStore, onSettled, useContext } from "solid-js";
import type { ParentComponent } from "solid-js";
import type { ProjectCategory } from "../data/profile";

export type SceneMode = "constellation" | "mesh" | "rollout";
export type FxQuality = "high" | "balanced" | "minimal";
export type AccentEnergy = "dual" | "teal" | "amber";
export type DeployStrategy = "blue-green" | "canary";
export type BlueGreenSlot = "blue" | "green";
export type ToastTone = "teal" | "amber";

export interface ToastMessage {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface PortfolioState {
  isDark: boolean;
  sceneMode: SceneMode;
  fxQuality: FxQuality;
  scenePaused: boolean;
  accentEnergy: AccentEnergy;
  deployStrategy: DeployStrategy;
  activeSlot: BlueGreenSlot;
  canaryWeight: number;
  cutoverPulse: number;
  activeSection: string;
  scrollProgress: number;
  commandOpen: boolean;
  selectedProjectId: string | null;
  selectedCategory: ProjectCategory;
  searchQuery: string;
  toast: ToastMessage | null;
}

export interface PortfolioActions {
  toggleTheme: () => void;
  setSceneMode: (mode: SceneMode) => void;
  setFxQuality: (quality: FxQuality) => void;
  togglePause: () => void;
  setAccentEnergy: (energy: AccentEnergy) => void;
  setDeployStrategy: (strategy: DeployStrategy) => void;
  switchBlueGreen: () => void;
  setCanaryWeight: (weight: number) => void;
  setActiveSection: (id: string) => void;
  setScrollProgress: (progress: number) => void;
  openCommand: () => void;
  closeCommand: () => void;
  toggleCommand: () => void;
  openProject: (id: string) => void;
  closeProject: () => void;
  setSelectedCategory: (category: ProjectCategory) => void;
  setSearchQuery: (query: string) => void;
  showToast: (message: string, tone?: ToastTone) => void;
  clearToast: () => void;
}

type PortfolioContextValue = readonly [PortfolioState, PortfolioActions];

const PortfolioContext = createContext<PortfolioContextValue>();

function getInitialDarkMode(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getInitialReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getInitialQuality(): FxQuality {
  if (typeof window === "undefined") return "balanced";
  if (getInitialReducedMotion()) return "minimal";
  return window.innerWidth < 768 ? "balanced" : "high";
}

export const PortfolioProvider: ParentComponent = (props) => {
  const initialReduced = getInitialReducedMotion();

  const [store, setStore] = createStore<PortfolioState>({
    isDark: getInitialDarkMode(),
    sceneMode: "constellation",
    fxQuality: getInitialQuality(),
    scenePaused: initialReduced,
    accentEnergy: "dual",
    deployStrategy: "canary",
    activeSlot: "blue",
    canaryWeight: 25,
    cutoverPulse: 0,
    activeSection: "",
    scrollProgress: 0,
    commandOpen: false,
    selectedProjectId: null,
    selectedCategory: "all",
    searchQuery: "",
    toast: null,
  });

  let toastTimer: number | undefined;
  let toastSeq = 0;

  const showToast = (message: string, tone: ToastTone = "teal") => {
    toastSeq += 1;
    const id = toastSeq;
    setStore((s) => {
      s.toast = { id, message, tone };
    });
    if (toastTimer !== undefined) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      setStore((s) => {
        if (s.toast?.id === id) {
          s.toast = null;
        }
      });
    }, 2800);
  };

  const actions: PortfolioActions = {
    toggleTheme: () => {
      const next = !store.isDark;
      setStore((s) => {
        s.isDark = next;
      });
      document.documentElement.classList.toggle("dark", next);
      try {
        const saved = JSON.parse(localStorage.getItem("__Z_THEME__") || "{}");
        saved.mode = next ? "dark" : "light";
        localStorage.setItem("__Z_THEME__", JSON.stringify(saved));
      } catch {
        // Ignore storage errors
      }
      showToast(next ? "다크 테마로 전환되었습니다." : "라이트 테마로 전환되었습니다.", "teal");
    },
    setSceneMode: (mode) => {
      setStore((s) => {
        s.sceneMode = mode;
      });
      const labels: Record<SceneMode, string> = {
        constellation: "3D 클러스터 컨스텔레이션 모드",
        mesh: "3D 웨이브 메시 모드",
        rollout: "3D 롤아웃 트래픽 스트림 모드",
      };
      showToast(labels[mode], mode === "rollout" ? "amber" : "teal");
    },
    setFxQuality: (quality) => {
      setStore((s) => {
        s.fxQuality = quality;
      });
    },
    togglePause: () => {
      const next = !store.scenePaused;
      setStore((s) => {
        s.scenePaused = next;
      });
      showToast(next ? "3D 모션을 일시정지했습니다." : "3D 모션을 재개했습니다.", "teal");
    },
    setAccentEnergy: (energy) => {
      setStore((s) => {
        s.accentEnergy = energy;
      });
    },
    setDeployStrategy: (strategy) => {
      setStore((s) => {
        s.deployStrategy = strategy;
      });
    },
    switchBlueGreen: () => {
      const nextSlot: BlueGreenSlot = store.activeSlot === "blue" ? "green" : "blue";
      setStore((s) => {
        s.activeSlot = nextSlot;
        s.cutoverPulse += 1;
      });
      showToast(
        nextSlot === "green"
          ? "Blue → Green (v2) 무중단 트래픽 전환 완료!"
          : "Green → Blue (v1) 즉시 롤백 전환 완료!",
        nextSlot === "green" ? "amber" : "teal"
      );
    },
    setCanaryWeight: (weight) => {
      const clamped = Math.max(0, Math.min(100, Math.round(weight)));
      setStore((s) => {
        s.canaryWeight = clamped;
      });
    },
    setActiveSection: (id) => {
      setStore((s) => {
        s.activeSection = id;
      });
    },
    setScrollProgress: (progress) => {
      setStore((s) => {
        s.scrollProgress = Math.max(0, Math.min(1, progress));
      });
    },
    openCommand: () => {
      setStore((s) => {
        s.commandOpen = true;
      });
    },
    closeCommand: () => {
      setStore((s) => {
        s.commandOpen = false;
      });
    },
    toggleCommand: () => {
      setStore((s) => {
        s.commandOpen = !s.commandOpen;
      });
    },
    openProject: (id) => {
      setStore((s) => {
        s.selectedProjectId = id;
      });
    },
    closeProject: () => {
      setStore((s) => {
        s.selectedProjectId = null;
      });
    },
    setSelectedCategory: (category) => {
      setStore((s) => {
        s.selectedCategory = category;
      });
    },
    setSearchQuery: (query) => {
      setStore((s) => {
        s.searchQuery = query;
      });
    },
    showToast,
    clearToast: () => {
      if (toastTimer !== undefined) window.clearTimeout(toastTimer);
      setStore((s) => {
        s.toast = null;
      });
    },
  };

  // Global keyboard shortcut (Ctrl+K / Cmd+K) & scroll progress tracker
  onSettled(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        actions.toggleCommand();
      }
    };

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = window.scrollY / maxScroll;
      actions.setScrollProgress(progress);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (toastTimer !== undefined) window.clearTimeout(toastTimer);
    };
  });

  // Sync dark class changes from OS preference only if user hasn't stored one
  createEffect(
    () => store.isDark,
    (dark) => {
      document.documentElement.classList.toggle("dark", dark);
    }
  );

  return (
    <PortfolioContext value={[store, actions] as const}>
      {props.children}
    </PortfolioContext>
  );
};

export function usePortfolio(): PortfolioContextValue {
  return useContext(PortfolioContext);
}
