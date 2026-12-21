import { For } from "solid-js";
import { MARQUEE_STACK, tagClass } from "../data/profile";
import { TechIcon } from "./Icons";

export function TechMarquee() {
  return (
    <div class="ui-marquee-section" aria-label="보유 및 실습 기술 스택">
      <div class="ui-marquee-track">
        <div class="ui-marquee-group">
          <For each={MARQUEE_STACK}>
            {(item) => (
              <span class={`${tagClass(item.tone)} ui-marquee-item`}>
                <TechIcon name={item.icon} size={14} />
                <span>{item.label}</span>
              </span>
            )}
          </For>
        </div>
        <div class="ui-marquee-group" aria-hidden="true">
          <For each={MARQUEE_STACK}>
            {(item) => (
              <span class={`${tagClass(item.tone)} ui-marquee-item`}>
                <TechIcon name={item.icon} size={14} />
                <span>{item.label}</span>
              </span>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}
