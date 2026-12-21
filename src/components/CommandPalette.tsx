import { createEffect, createMemo, createSignal, For, Show } from "solid-js";
import { CONTACT, NAV_ITEMS, PROJECTS } from "../data/profile";
import { usePortfolio } from "../store/portfolioStore";
import {
  ActivityIcon,
  ArrowRightIcon,
  CloseIcon,
  CopyIcon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  SearchIcon,
  SparklesIcon,
} from "./Icons";

interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette() {
  const [store, actions] = usePortfolio();
  const [query, setQuery] = createSignal("");
  const [activeIdx, setActiveIdx] = createSignal(0);

  let inputRef: HTMLInputElement | undefined;

  const commands = createMemo<PaletteCommand[]>(() => {
    const base: PaletteCommand[] = [
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.id}`,
        group: "섹션 이동",
        label: `${item.label} 섹션으로 이동`,
        hint: item.href,
        keywords: `move scroll section ${item.label} ${item.id}`,
        run: () => {
          document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      {
        id: "scene-constellation",
        group: "3D 스테이지 제어",
        label: "3D 모드: 클러스터 컨스텔레이션",
        hint: "Cluster",
        keywords: "three 3d constellation cluster scene",
        run: () => actions.setSceneMode("constellation"),
      },
      {
        id: "scene-mesh",
        group: "3D 스테이지 제어",
        label: "3D 모드: 웨이브 메시",
        hint: "Mesh",
        keywords: "three 3d wave mesh grid scene",
        run: () => actions.setSceneMode("mesh"),
      },
      {
        id: "scene-rollout",
        group: "3D 스테이지 제어",
        label: "3D 모드: 롤아웃 트래픽 스트림",
        hint: "Rollout",
        keywords: "three 3d rollout canary blue green traffic",
        run: () => actions.setSceneMode("rollout"),
      },
      {
        id: "scene-pause",
        group: "3D 스테이지 제어",
        label: store.scenePaused ? "3D 모션 재생" : "3D 모션 일시정지",
        hint: store.scenePaused ? "Play" : "Pause",
        keywords: "pause play motion animation 3d",
        run: () => actions.togglePause(),
      },
      {
        id: "deploy-cutover",
        group: "실시간 시뮬레이터",
        label: `Blue-Green 트래픽 전환 (현재: ${store.activeSlot.toUpperCase()})`,
        hint: "Switch",
        keywords: "blue green deploy cutover switch rollback",
        run: () => {
          actions.setDeployStrategy("blue-green");
          actions.setSceneMode("rollout");
          actions.switchBlueGreen();
        },
      },
      {
        id: "toggle-theme",
        group: "빠른 작업",
        label: store.isDark ? "라이트 테마로 전환" : "다크 테마로 전환",
        hint: "Theme",
        keywords: "dark light theme mode color",
        run: () => actions.toggleTheme(),
      },
      {
        id: "copy-email",
        group: "빠른 작업",
        label: `이메일 복사 (${CONTACT.email})`,
        hint: "Copy",
        keywords: "email copy contact mail",
        run: () => {
          void navigator.clipboard?.writeText(CONTACT.email);
          actions.showToast(`이메일 주소가 복사되었습니다: ${CONTACT.email}`, "teal");
        },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        group: "프로젝트 상세 열기",
        label: project.title,
        hint: project.repo,
        keywords: `${project.repo} ${project.category} ${project.title} ${project.tags.map((t) => t.label).join(" ")}`,
        run: () => actions.openProject(project.id),
      })),
    ];

    const q = query().trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    );
  });

  createEffect(
    () => store.commandOpen,
    (open) => {
      if (!open) return;
      setQuery("");
      setActiveIdx(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => inputRef?.focus(), 0);

      const onKeyDown = (event: KeyboardEvent) => {
        const list = commands();
        if (event.key === "Escape") {
          event.preventDefault();
          actions.closeCommand();
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          if (list.length) setActiveIdx((prev) => (prev + 1) % list.length);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          if (list.length) setActiveIdx((prev) => (prev - 1 + list.length) % list.length);
        } else if (event.key === "Enter") {
          const picked = list[activeIdx()];
          if (picked) {
            event.preventDefault();
            actions.closeCommand();
            picked.run();
          }
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  );

  const runItem = (cmd: PaletteCommand) => {
    actions.closeCommand();
    cmd.run();
  };

  return (
    <Show when={store.commandOpen}>
      <div
        class="ui-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cmd-palette-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) actions.closeCommand();
        }}
      >
        <div class="ui-cmd-panel ui-glass">
          <div class="ui-cmd-header">
            <SearchIcon size={17} class="ui-cmd-search-icon" />
            <label id="cmd-palette-title" class="sr-only" for="cmd-palette-input">
              빠른 명령 검색
            </label>
            <input
              ref={(el) => (inputRef = el)}
              id="cmd-palette-input"
              class="ui-cmd-input"
              type="text"
              value={query()}
              placeholder="명령, 섹션, 3D 모드, 프로젝트 검색..."
              onInput={(e) => {
                setQuery(e.currentTarget.value);
                setActiveIdx(0);
              }}
            />
            <button
              class="ui-drawer-close"
              type="button"
              aria-label="커맨드 팔레트 닫기"
              onClick={actions.closeCommand}
            >
              <CloseIcon size={16} />
            </button>
          </div>

          <ul class="ui-cmd-list" role="listbox" aria-label="실행 가능한 명령">
            <For
              each={commands()}
              fallback={
                <li class="ui-cmd-empty">일치하는 명령이 없습니다.</li>
              }
            >
              {(cmd, idx) => (
                <li role="option" aria-selected={activeIdx() === idx() ? "true" : "false"}>
                  <button
                    class={
                      activeIdx() === idx()
                        ? "ui-cmd-item is-active"
                        : "ui-cmd-item"
                    }
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx())}
                    onClick={() => runItem(cmd)}
                  >
                    <span class="ui-cmd-item-left">
                      <Show
                        when={cmd.id.startsWith("scene-")}
                        fallback={
                          <Show
                            when={cmd.id === "toggle-theme"}
                            fallback={
                              <Show
                                when={cmd.id === "copy-email"}
                                fallback={
                                  <Show
                                    when={cmd.id === "deploy-cutover"}
                                    fallback={<ArrowRightIcon size={14} />}
                                  >
                                    <ActivityIcon size={14} />
                                  </Show>
                                }
                              >
                                <CopyIcon size={14} />
                              </Show>
                            }
                          >
                            <MoonIcon size={14} />
                          </Show>
                        }
                      >
                        <Show
                          when={cmd.id === "scene-pause"}
                          fallback={<SparklesIcon size={14} />}
                        >
                          <Show when={store.scenePaused} fallback={<PauseIcon size={14} />}>
                            <PlayIcon size={14} />
                          </Show>
                        </Show>
                      </Show>
                      <span>
                        <span class="ui-cmd-label">{cmd.label}</span>
                        <span class="ui-cmd-group">{cmd.group}</span>
                      </span>
                    </span>
                    <Show when={cmd.hint}>
                      <kbd class="ui-kbd">{cmd.hint}</kbd>
                    </Show>
                  </button>
                </li>
              )}
            </For>
          </ul>
        </div>
      </div>
    </Show>
  );
}
