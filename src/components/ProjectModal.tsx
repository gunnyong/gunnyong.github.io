import { createEffect, createMemo, For, Show } from "solid-js";
import { PROJECTS, tagClass } from "../data/profile";
import { usePortfolio } from "../store/portfolioStore";
import { CheckIcon, CloseIcon, LayersIcon } from "./Icons";

export function ProjectModal() {
  const [store, actions] = usePortfolio();
  let closeRef: HTMLButtonElement | undefined;

  const project = createMemo(() =>
    PROJECTS.find((p) => p.id === store.selectedProjectId) ?? null
  );

  createEffect(
    () => project(),
    (active) => {
      if (!active) return;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => closeRef?.focus(), 0);

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          actions.closeProject();
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  );

  return (
    <Show when={project()}>
      {(p) => (
        <div
          class="ui-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) actions.closeProject();
          }}
        >
          <article class="ui-modal-panel ui-glass">
            <div class="ui-modal-media">
              <img
                src={p().image}
                alt={p().imageAlt}
                width="960"
                height="540"
                decoding="async"
              />
              <div class="ui-modal-media-scrim" />
              <button
                ref={(el) => (closeRef = el)}
                class="ui-modal-close-floating"
                type="button"
                aria-label="프로젝트 상세 창 닫기"
                onClick={actions.closeProject}
              >
                <CloseIcon size={18} />
              </button>
              <div class="ui-modal-media-meta">
                <span class={tagClass(p().badgeTone)}>{p().badgeLabel}</span>
                <span class="ui-modal-repo">{p().repo}</span>
              </div>
            </div>

            <div class="ui-modal-body">
              <h2 id="project-modal-title" class="ui-modal-title">
                {p().title}
              </h2>

              <div class="ui-metrics-grid">
                <For each={p().metrics}>
                  {(m) => (
                    <div class="ui-metric-tile">
                      <span class="ui-metric-label">{m.label}</span>
                      <span class="ui-metric-value">{m.value}</span>
                    </div>
                  )}
                </For>
              </div>

              <div class="ui-modal-section">
                <h3 class="ui-modal-subtitle">
                  <LayersIcon size={16} />
                  <span>아키텍처 &amp; 구현 흐름</span>
                </h3>
                <ol class="ui-arch-flow">
                  <For each={p().architectureFlow}>
                    {(step, idx) => (
                      <li>
                        <span class="ui-arch-num">0{idx() + 1}</span>
                        <span>{step}</span>
                      </li>
                    )}
                  </For>
                </ol>
              </div>

              <div class="ui-modal-section">
                <h3 class="ui-modal-subtitle">
                  <CheckIcon size={16} />
                  <span>직접 검증한 포인트</span>
                </h3>
                <ul class="ui-modal-verify-list">
                  <For each={p().verificationPoints}>
                    {(item) => <li>{item}</li>}
                  </For>
                </ul>
              </div>

              <div class="ui-tag-list">
                <For each={p().tags}>
                  {(tag) => <span class={tagClass(tag.tone)}>{tag.label}</span>}
                </For>
              </div>
            </div>
          </article>
        </div>
      )}
    </Show>
  );
}
