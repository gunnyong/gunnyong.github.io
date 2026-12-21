import { createSignal, For, Show } from "solid-js";
import { CONTACT, HERO_IMAGE, PIPELINE_STEPS, PROFILE_SPECS } from "../data/profile";
import { usePortfolio, type SceneMode } from "../store/portfolioStore";
import { spotlightTilt } from "../utils/motion";
import {
  ActivityIcon,
  ArrowRightIcon,
  CommandIcon,
  GitHubIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  SparklesIcon,
  TerminalIcon,
} from "./Icons";
import { ThreeCanvas } from "./ThreeCanvas";

type DeckTab = "rollout" | "profile" | "pipeline";

const SCENE_OPTIONS: Array<{ value: SceneMode; label: string }> = [
  { value: "constellation", label: "Cluster" },
  { value: "mesh", label: "Mesh" },
  { value: "rollout", label: "Rollout" },
];

const CANARY_PRESETS = [0, 10, 25, 50, 100];

export function Hero() {
  const [store, actions] = usePortfolio();
  const [deckTab, setDeckTab] = createSignal<DeckTab>("rollout");

  const primaryRatio = () =>
    store.deployStrategy === "canary"
      ? 100 - store.canaryWeight
      : store.activeSlot === "blue"
        ? 100
        : 0;

  const secondaryRatio = () => 100 - primaryRatio();

  return (
    <section id="top" class="ui-hero ui-hero-stage" aria-labelledby="hero-heading">
      <ThreeCanvas />
      <div class="ui-hero-scrim" aria-hidden="true" />

      <div class="ui-container ui-hero-grid ui-hero-foreground">
        <div>
          <span class="z-badge ui-badge-teal ui-badge-shimmer">
            <span class="ui-status-dot ui-status-pulse" aria-hidden="true" />
            <span>Open to Work · 3개월~1년차 주니어</span>
          </span>

          <h1 id="hero-heading" class="ui-hero-title">
            재현 가능한 클라우드와{" "}
            <span class="ui-hero-gradient-text">무중단 배포</span>를 설계하는 주니어
            엔지니어
          </h1>

          <p class="z-text-lead ui-hero-lead">
            안녕하세요, AWS 클라우드 · DevOps / 인프라 엔지니어를 지망하는{" "}
            <strong>{CONTACT.name}(gunnyong)</strong>입니다. Spring Boot와 MySQL 백엔드
            동작 원리에 대한 이해를 바탕으로 Docker, Kubernetes, Argo Rollouts 기반
            무중단 배포를 직접 구축·검증하며 성장하고 있습니다.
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
            <button
              class="z-button z-button-secondary ui-btn ui-btn-secondary"
              type="button"
              onClick={actions.openCommand}
            >
              <CommandIcon size={16} />
              <span>커맨드 팔레트</span>
            </button>
          </div>

          {/* 3D Scene Interactive Controls */}
          <div class="ui-scene-bar" role="group" aria-label="3D 배경 시각 효과 제어">
            <span class="ui-scene-bar-label">
              <SparklesIcon size={14} />
              <span>3D Stage</span>
            </span>

            <div class="ui-scene-pills">
              <For each={SCENE_OPTIONS}>
                {(opt) => (
                  <button
                    class="ui-scene-pill"
                    type="button"
                    aria-pressed={store.sceneMode === opt.value ? "true" : "false"}
                    onClick={() => actions.setSceneMode(opt.value)}
                  >
                    {opt.label}
                  </button>
                )}
              </For>
            </div>

            <button
              class="ui-scene-icon-btn"
              type="button"
              aria-label={store.scenePaused ? "3D 모션 재생" : "3D 모션 일시정지"}
              aria-pressed={store.scenePaused ? "true" : "false"}
              onClick={actions.togglePause}
            >
              <Show when={store.scenePaused} fallback={<PauseIcon size={14} />}>
                <PlayIcon size={14} />
              </Show>
            </button>

            <span class="ui-fx-pill">
              FX: {store.fxQuality.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Interactive Cloud Control Deck */}
        <aside
          ref={spotlightTilt(4)}
          class="z-card ui-card ui-glass ui-deck-card"
          aria-label="실시간 배포 시뮬레이터 및 인프라 요약 프로필"
        >
          <div class="ui-deck-media">
            <img
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              width="960"
              height="540"
              fetchpriority="high"
              decoding="async"
            />
            <div class="ui-deck-media-scrim" />
            <div class="ui-deck-media-overlay">
              <span class="ui-live-pill">
                <span class="ui-status-dot ui-status-pulse" aria-hidden="true" />
                <span>Cluster Healthy · 6/6 Pods</span>
              </span>
              <span class="z-tag ui-tag-amber">AWS Cloud</span>
            </div>
          </div>

          <div class="ui-snapshot-head">
            <div class="ui-snapshot-tabs" role="tablist" aria-label="컨트롤 덱 뷰 전환">
              <button
                id="deck-tab-rollout"
                class="ui-snapshot-tab"
                type="button"
                role="tab"
                aria-selected={deckTab() === "rollout" ? "true" : "false"}
                aria-controls="deck-panel-rollout"
                onClick={() => setDeckTab("rollout")}
              >
                <ActivityIcon size={13} />
                <span>Live Rollout</span>
              </button>
              <button
                id="deck-tab-profile"
                class="ui-snapshot-tab"
                type="button"
                role="tab"
                aria-selected={deckTab() === "profile" ? "true" : "false"}
                aria-controls="deck-panel-profile"
                onClick={() => setDeckTab("profile")}
              >
                <TerminalIcon size={13} />
                <span>profile.yaml</span>
              </button>
              <button
                id="deck-tab-pipeline"
                class="ui-snapshot-tab"
                type="button"
                role="tab"
                aria-selected={deckTab() === "pipeline" ? "true" : "false"}
                aria-controls="deck-panel-pipeline"
                onClick={() => setDeckTab("pipeline")}
              >
                <span>pipeline.yaml</span>
              </button>
            </div>
          </div>

          <Show when={deckTab() === "rollout"}>
            <div
              id="deck-panel-rollout"
              class="ui-deck-body"
              role="tabpanel"
              aria-labelledby="deck-tab-rollout"
            >
              <div class="ui-strategy-row" role="group" aria-label="배포 전략 선택">
                <button
                  class="ui-strategy-btn"
                  type="button"
                  aria-pressed={store.deployStrategy === "canary" ? "true" : "false"}
                  onClick={() => {
                    actions.setDeployStrategy("canary");
                    actions.setSceneMode("rollout");
                  }}
                >
                  Canary Traffic
                </button>
                <button
                  class="ui-strategy-btn"
                  type="button"
                  aria-pressed={store.deployStrategy === "blue-green" ? "true" : "false"}
                  onClick={() => {
                    actions.setDeployStrategy("blue-green");
                    actions.setSceneMode("rollout");
                  }}
                >
                  Blue-Green Switch
                </button>
              </div>

              <div class="ui-rollout-meter">
                <div class="ui-rollout-labels">
                  <span class="ui-rollout-lbl-teal">
                    {store.deployStrategy === "canary" ? "Stable v1" : "Blue v1"}:{" "}
                    <strong>{primaryRatio()}%</strong>
                  </span>
                  <span class="ui-rollout-lbl-amber">
                    {store.deployStrategy === "canary" ? "Canary v2" : "Green v2"}:{" "}
                    <strong>{secondaryRatio()}%</strong>
                  </span>
                </div>
                <div class="ui-rollout-track" aria-hidden="true">
                  <div
                    class="ui-rollout-fill-teal"
                    style={{ width: `${primaryRatio()}%` }}
                  />
                  <div
                    class="ui-rollout-fill-amber"
                    style={{ width: `${secondaryRatio()}%` }}
                  />
                </div>
              </div>

              <Show
                when={store.deployStrategy === "canary"}
                fallback={
                  <div class="ui-bg-control">
                    <div class="ui-bg-status">
                      <span>현재 활성 슬롯</span>
                      <span
                        class={
                          store.activeSlot === "green"
                            ? "z-tag ui-tag-amber"
                            : "z-tag ui-tag-teal"
                        }
                      >
                        {store.activeSlot === "green" ? "GREEN (v2)" : "BLUE (v1)"}
                      </span>
                    </div>
                    <button
                      class="z-button z-button-primary ui-btn ui-btn-primary"
                      style={{ width: "100%" }}
                      type="button"
                      onClick={() => {
                        actions.setSceneMode("rollout");
                        actions.switchBlueGreen();
                      }}
                    >
                      <RotateCcwIcon size={15} />
                      <span>
                        {store.activeSlot === "blue"
                          ? "Green (v2)로 무중단 전환"
                          : "Blue (v1)로 즉시 롤백"}
                      </span>
                    </button>
                  </div>
                }
              >
                <div class="ui-canary-control">
                  <label class="ui-canary-label" for="canary-range">
                    Canary v2 트래픽 가중치 ({store.canaryWeight}%)
                  </label>
                  <input
                    id="canary-range"
                    class="ui-canary-slider"
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={store.canaryWeight}
                    onInput={(e) => {
                      actions.setCanaryWeight(Number(e.currentTarget.value));
                      if (store.sceneMode !== "rollout") {
                        actions.setSceneMode("rollout");
                      }
                    }}
                  />
                  <div class="ui-preset-row">
                    <For each={CANARY_PRESETS}>
                      {(val) => (
                        <button
                          class="ui-preset-btn"
                          type="button"
                          aria-pressed={store.canaryWeight === val ? "true" : "false"}
                          onClick={() => {
                            actions.setCanaryWeight(val);
                            if (store.sceneMode !== "rollout") {
                              actions.setSceneMode("rollout");
                            }
                          }}
                        >
                          {val}%
                        </button>
                      )}
                    </For>
                  </div>
                </div>
              </Show>
            </div>
          </Show>

          <Show when={deckTab() === "profile"}>
            <div
              id="deck-panel-profile"
              role="tabpanel"
              aria-labelledby="deck-tab-profile"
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

          <Show when={deckTab() === "pipeline"}>
            <div
              id="deck-panel-pipeline"
              role="tabpanel"
              aria-labelledby="deck-tab-pipeline"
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
