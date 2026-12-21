import { createSignal, For } from "solid-js";
import { SKILL_TABS, tagClass } from "../data/profile";
import { revealOnScroll, spotlightTilt } from "../utils/motion";
import { TechIcon } from "./Icons";

export function Skills() {
  const [activeIndex, setActiveIndex] = createSignal(0);
  const tabRefs: Array<HTMLButtonElement | undefined> = [];

  const handleKeyDown = (event: KeyboardEvent, currentIndex: number) => {
    const count = SKILL_TABS.length;
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs[nextIndex]?.focus();
  };

  return (
    <section id="skills" class="ui-section" aria-labelledby="skills-heading">
      <div class="ui-container">
        <div ref={revealOnScroll()} class="ui-section-head">
          <span class="ui-eyebrow ui-eyebrow-amber">Capabilities</span>
          <h2 id="skills-heading" class="ui-section-title">
            기술 스택 &amp; 실무 준비도
          </h2>
          <p class="ui-section-desc">
            3개월~1년차 주니어 수준에서 직접 실습·검증하고 트러블슈팅을 경험한 영역을
            중심으로 정리했습니다.
          </p>
        </div>

        <ul class="ui-skill-tabs" role="tablist" aria-label="기술 스택 카테고리">
          <For each={SKILL_TABS}>
            {(tab, index) => (
              <li role="presentation">
                <button
                  ref={(el) => {
                    tabRefs[index()] = el;
                  }}
                  id={`skill-tab-${tab.id}`}
                  class="ui-skill-tab-btn"
                  type="button"
                  role="tab"
                  aria-selected={activeIndex() === index() ? "true" : "false"}
                  aria-controls={`skill-panel-${tab.id}`}
                  tabindex={activeIndex() === index() ? 0 : -1}
                  onClick={() => setActiveIndex(index())}
                  onKeyDown={(e) => handleKeyDown(e, index())}
                >
                  {tab.label}
                </button>
              </li>
            )}
          </For>
        </ul>

        <div style={{ "margin-top": "1.5rem" }}>
          <For each={SKILL_TABS}>
            {(tab, index) => (
              <div
                id={`skill-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`skill-tab-${tab.id}`}
                hidden={activeIndex() !== index()}
              >
                <div class="ui-grid-2">
                  <For each={tab.cards}>
                    {(card, cardIdx) => (
                      <article
                        ref={(el) => {
                          revealOnScroll(cardIdx() * 90)(el);
                          spotlightTilt(4)(el);
                        }}
                        class="z-card z-card-body ui-card ui-card-pad"
                      >
                        <div class="ui-skill-card-head">
                          <div class="ui-skill-title-group">
                            <span
                              class={
                                card.badgeTone === "amber"
                                  ? "ui-icon-chip ui-icon-chip-amber"
                                  : "ui-icon-chip ui-icon-chip-teal"
                              }
                            >
                              <TechIcon name={card.icon} size={17} />
                            </span>
                            <h3 class="ui-skill-card-title">{card.title}</h3>
                          </div>
                          <span class={tagClass(card.badgeTone)}>{card.badge}</span>
                        </div>

                        <div class="ui-meter-wrap">
                          <div class="ui-meter-labels">
                            <span>{card.levelLabel}</span>
                            <span class="ui-mono">{card.proficiency}%</span>
                          </div>
                          <div class="ui-meter-track" aria-hidden="true">
                            <div
                              class={
                                card.badgeTone === "amber"
                                  ? "ui-meter-fill ui-meter-fill-amber"
                                  : "ui-meter-fill ui-meter-fill-teal"
                              }
                              style={{ width: `${card.proficiency}%` }}
                            />
                          </div>
                        </div>

                        <div class="ui-tag-list">
                          <For each={card.tags}>
                            {(tag) => <span class={tagClass(tag.tone)}>{tag.label}</span>}
                          </For>
                        </div>
                        <p class="ui-skill-card-text">{card.text}</p>
                      </article>
                    )}
                  </For>
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
