import { createMemo, createSignal, For, Show } from "solid-js";
import {
  PROJECT_FILTERS,
  PROJECTS,
  tagClass,
  type ProjectCategory,
} from "../data/profile";
import { ChevronDownIcon } from "./Icons";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = createSignal<ProjectCategory>("all");
  const [expandedIds, setExpandedIds] = createSignal<Set<string>>(new Set());

  const filteredProjects = createMemo(() => {
    const category = selectedCategory();
    if (category === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === category);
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
        <div class="ui-section-head">
          <span class="ui-eyebrow">Projects &amp; Labs</span>
          <h2 id="projects-heading" class="ui-section-title">
            주요 프로젝트 &amp; 인프라 랩
          </h2>
          <p class="ui-section-desc">
            직접 설계·구축하고 장애나 배포 검증을 거친 프로젝트와 실습 기록입니다.
          </p>
        </div>

        <div class="ui-filter-bar" role="group" aria-label="프로젝트 카테고리 필터">
          <For each={PROJECT_FILTERS}>
            {(filter) => (
              <button
                class="ui-filter-btn"
                type="button"
                aria-pressed={selectedCategory() === filter.value ? "true" : "false"}
                onClick={() => setSelectedCategory(filter.value)}
              >
                {filter.label}
              </button>
            )}
          </For>
          <span class="ui-filter-count" aria-live="polite">
            {filteredProjects().length}개 프로젝트
          </span>
        </div>

        <div class="ui-grid-2">
          <For each={filteredProjects()}>
            {(project) => (
              <article class="z-card ui-card ui-project-card">
                <div class="ui-card-header-clean">
                  <div class="ui-project-meta">
                    <span class={tagClass(project.badgeTone)}>{project.badgeLabel}</span>
                    <span class="ui-project-repo">{project.repo}</span>
                  </div>
                  <h3 class="ui-project-title">{project.title}</h3>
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
                        : "검증 포인트 보기"}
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
