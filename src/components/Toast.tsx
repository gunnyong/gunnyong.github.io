import { Show } from "solid-js";
import { usePortfolio } from "../store/portfolioStore";
import { CheckIcon, SparklesIcon } from "./Icons";

export function Toast() {
  const [store] = usePortfolio();

  return (
    <div class="ui-toast-region" aria-live="polite" aria-atomic="true">
      <Show when={store.toast}>
        {(item) => (
          <div
            class={
              item().tone === "amber"
                ? "ui-toast ui-toast-amber"
                : "ui-toast ui-toast-teal"
            }
            role="status"
          >
            <Show when={item().tone === "amber"} fallback={<CheckIcon size={15} />}>
              <SparklesIcon size={15} />
            </Show>
            <span>{item().message}</span>
          </div>
        )}
      </Show>
    </div>
  );
}
