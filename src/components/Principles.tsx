import { For } from "solid-js";
import { PRINCIPLES } from "../data/profile";

export function Principles() {
  return (
    <section id="about" class="ui-section" aria-labelledby="about-heading">
      <div class="ui-container">
        <div class="ui-section-head">
          <span class="ui-eyebrow">Principles</span>
          <h2 id="about-heading" class="ui-section-title">
            엔지니어링 원칙
          </h2>
          <p class="ui-section-desc">
            단순히 도구를 실행하는 데 그치지 않고, 서비스가 왜 안정적으로 동작하거나 장애가
            나는지 근거를 확인하며 개선합니다.
          </p>
        </div>

        <div class="ui-grid-3">
          <For each={PRINCIPLES}>
            {(item) => (
              <article class="z-card z-card-body ui-card ui-card-pad">
                <span class="ui-principle-num">{item.num}</span>
                <h3 class="ui-principle-title">{item.title}</h3>
                <p class="ui-principle-text">{item.text}</p>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
