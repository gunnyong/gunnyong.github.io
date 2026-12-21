import { createMemo, createSignal, For, Show } from "solid-js";
import { PROJECT_FILTERS, PROJECTS, tagClass } from "../data/profile";
import { usePortfolio } from "../store/portfolioStore";
import { revealOnScroll, spotlightTilt } from "../utils/motion";
import { ChevronDownIcon, EyeIcon, SearchIcon } from "./Icons";

export function Projects() {
  const [store, actions] = usePortfolio();
  const [expandedIds, setExpandedIds] = createSignal<Set<string>>(new Set());

  const filteredProjects = createMemo(() => {
    const category = store.selectedCategory;
    const q = store.searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (!q) return true;
      const haystack = [
        project.repo,
        project.title,
        project.category,
        project.problem,
        project.action,
        ...project.tags.map((t) => t.label),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  });

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="projects" class="ui-section" aria-labelledby="projects-heading">
      <div class="ui-container">
        <div ref={revealOnScroll()} class="ui-section-head">
          <span class="ui-eyebrow">Projects &amp; Labs</span>
          <h2 id="projects-heading" class="ui-section-title">
            주요 프로젝트 &amp; 인프라 랩
          </h2>
          <p class="ui-section-desc">
            직접 설계·구축하고 장애나 배포 검증을 거친 프로젝트와 실습 기록입니다.
          </p>
        </div>

        <div class="ui-project-controls">
          <div class="ui-filter-bar" role="group" aria-label="프로젝트 카테고리 필터">
            <For each={PROJECT_FILTERS}>
              {(filter) => (
                <button
                  class="ui-filter-btn"
                  type="button"
                  aria-pressed={store.selectedCategory === filter.value ? "true" : "false"}
                  onClick={() => actions.setSelectedCategory(filter.value)}
                >
                  {filter.label}
                </button>
              )}
            </For>
          </div>

          <div class="ui-search-wrap">
            <SearchIcon size={15} class="ui-search-icon" />
            <label class="sr-only" for="project-search-input">
              프로젝트 검색
            </label>
            <input
              id="project-search-input"
              class="ui-search-input"
              type="search"
              value={store.searchQuery}
              placeholder="기술·키워드 검색 (예: K8s, Docker, AWS)"
              onInput={(e) => actions.setSearchQuery(e.currentTarget.value)}
            />
            <span class="ui-filter-count" aria-live="polite">
              {filteredProjects().length}개
            </span>
          </div>
        </div>

        <div class="ui-grid-2">
          <For
            each={filteredProjects()}
            fallback={
              <div class="z-card ui-card ui-card-pad ui-empty-state">
                <p>검색 조건에 일치하는 프로젝트가 없습니다.</p>
                <button
                  class="z-button z-button-default ui-btn ui-btn-outline"
                  type="button"
                  onClick={() => {
                    actions.setSelectedCategory("all");
                    actions.setSearchQuery("");
                  }}
                >
                  필터 초기화
                </button>
              </div>
            }
          >
            {(project, idx) => (
              <article
                ref={(el) => {
                  revealOnScroll(idx() * 80)(el);
                  spotlightTilt(3.5)(el);
                }}
                class="z-card ui-card ui-project-card"
              >
                <div class="ui-project-media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width="960"
                    height="540"
                    loading="lazy"
                    decoding="async"
                  />
                  <div class="ui-project-media-scrim" />
                  <div class="ui-project-media-badges">
                    <span class={tagClass(project.badgeTone)}>{project.badgeLabel}</span>
                    <span class="ui-project-repo-chip">{project.repo}</span>
                  </div>
                </div>

                <div class="ui-card-header-clean">
                  <h3 class="ui-project-title">{project.title}</h3>
                  <div class="ui-metrics-mini">
                    <For each={project.metrics}>
                      {(m) => (
                        <div class="ui-metric-mini">
                          <span class="ui-metric-mini-label">{m.label}</span>
                          <span class="ui-metric-mini-value">{m.value}</span>
                        </div>
                      )}
                    </For>
                  </div>
                </div>

                <div class="ui-card-body-clean ui-project-body">
                  <div>
                    <span class="ui-project-point-label">배경 / 과제</span>
                    <p class="ui-project-point-text">{project.problem}</p>
                  </div>
                  <div>
                    <span class="ui-project-point-label">구현 / 운영 포인트</span>
                    <p class="ui-project-point-text">{project.action}</p>
                  </div>

                  <div class="ui-project-actions">
                    <button
                      class="z-button z-button-primary ui-btn ui-btn-primary ui-btn-sm"
                      type="button"
                      onClick={() => actions.openProject(project.id)}
                    >
                      <EyeIcon size={15} />
                      <span>아키텍처 상세</span>
                    </button>

                    <button
                      class="ui-verify-toggle"
                      type="button"
                      aria-expanded={expandedIds().has(project.id) ? "true" : "false"}
                      aria-controls={`verify-${project.id}`}
                      onClick={() => toggleExpanded(project.id)}
                    >
                      <span>
                        {expandedIds().has(project.id)
                          ? "검증 포인트 접기"
                          : "검증 포인트"}
                      </span>
                      <ChevronDownIcon
                        size={16}
                        class={
                          expandedIds().has(project.id)
                            ? "ui-acc-chevron ui-acc-chevron-open"
                            : "ui-acc-chevron"
                        }
                      />
                    </button>
                  </div>

                  <Show when={expandedIds().has(project.id)}>
                    <ul id={`verify-${project.id}`} class="ui-verify-box">
                      <For each={project.verificationPoints}>
                        {(point) => <li>{point}</li>}
                      </For>
                    </ul>
                  </Show>
                </div>

                <div class="ui-card-footer-clean">
                  <div class="ui-tag-list">
                    <For each={project.tags}>
                      {(tag) => <span class={tagClass(tag.tone)}>{tag.label}</span>}
                    </For>
                  </div>
                </div>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
