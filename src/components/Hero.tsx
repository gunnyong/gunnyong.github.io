import { createSignal, For, Show } from "solid-js";
import { CONTACT, PIPELINE_STEPS, PROFILE_SPECS } from "../data/profile";
import { ArrowRightIcon, GitHubIcon, TerminalIcon } from "./Icons";

type SnapshotView = "profile" | "pipeline";

export function Hero() {
  const [snapshotView, setSnapshotView] = createSignal<SnapshotView>("profile");

  return (
    <section id="top" class="ui-hero" aria-labelledby="hero-heading">
      <div class="ui-container ui-hero-grid">
        <div>
          <span class="z-badge ui-badge-teal">
            <span class="ui-status-dot" aria-hidden="true" />
            <span>Open to Work · 3개월~1년차 주니어</span>
          </span>

          <h1 id="hero-heading" class="ui-hero-title">
            재현 가능한 클라우드와 <span class="ui-hero-accent">무중단 배포</span>를 설계하는
            주니어 엔지니어
          </h1>

          <p class="z-text-lead ui-hero-lead">
            안녕하세요, AWS 클라우드 · DevOps / 인프라 엔지니어를 지망하는{" "}
            <strong>
              {CONTACT.name}(gunnyong)
            </strong>
            입니다. Spring Boot와 MySQL 백엔드 동작 원리에 대한 이해를 바탕으로 Docker,
            Kubernetes, Argo Rollouts 기반 무중단 배포를 직접 구축·검증하며 성장하고 있습니다.
          </p>

          <div class="ui-hero-actions">
            <a class="z-button z-button-primary ui-btn ui-btn-primary" href="#projects">
              <span>프로젝트 보기</span>
              <ArrowRightIcon />
            </a>
            <a
              class="z-button z-button-default ui-btn ui-btn-outline"
              href={CONTACT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              <span>GitHub 방문</span>
            </a>
            <a class="z-button z-button-secondary ui-btn ui-btn-secondary" href="#contact">
              연락하기
            </a>
          </div>
        </div>

        <aside class="z-card ui-card" aria-label="인프라 요약 프로필">
          <div class="ui-snapshot-head">
            <div class="ui-snapshot-tabs" role="tablist" aria-label="프로필 뷰 전환">
              <button
                id="snapshot-tab-profile"
                class="ui-snapshot-tab"
                type="button"
                role="tab"
                aria-selected={snapshotView() === "profile" ? "true" : "false"}
                aria-controls="snapshot-panel-profile"
                onClick={() => setSnapshotView("profile")}
              >
                <TerminalIcon />
                <span>infra-profile.yaml</span>
              </button>
              <button
                id="snapshot-tab-pipeline"
                class="ui-snapshot-tab"
                type="button"
                role="tab"
                aria-selected={snapshotView() === "pipeline" ? "true" : "false"}
                aria-controls="snapshot-panel-pipeline"
                onClick={() => setSnapshotView("pipeline")}
              >
                <span>deploy-pipeline.yaml</span>
              </button>
            </div>
            <span class="z-tag ui-tag-amber">AWS Cloud</span>
          </div>

          <Show when={snapshotView() === "profile"}>
            <div
              id="snapshot-panel-profile"
              role="tabpanel"
              aria-labelledby="snapshot-tab-profile"
            >
              <dl class="ui-spec-list">
                <For each={PROFILE_SPECS}>
                  {(spec) => (
                    <div class="ui-spec-row">
                      <dt class="ui-spec-key">{spec.key}</dt>
                      <dd class="ui-spec-val">{spec.value}</dd>
                    </div>
                  )}
                </For>
              </dl>
            </div>
          </Show>

          <Show when={snapshotView() === "pipeline"}>
            <div
              id="snapshot-panel-pipeline"
              role="tabpanel"
              aria-labelledby="snapshot-tab-pipeline"
            >
              <ol class="ui-pipeline-list">
                <For each={PIPELINE_STEPS}>
                  {(item) => (
                    <li class="ui-pipeline-item">
                      <span class="ui-pipeline-step">{item.step}</span>
                      <div>
                        <p class="ui-pipeline-label">{item.stage}</p>
                        <p class="ui-pipeline-detail">{item.detail}</p>
                      </div>
                    </li>
                  )}
                </For>
              </ol>
            </div>
          </Show>
        </aside>
      </div>
    </section>
  );
}
