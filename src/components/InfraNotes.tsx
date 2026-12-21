import { createMemo, createSignal, For } from "solid-js";
import { INFRA_NOTES } from "../data/profile";
import { revealOnScroll } from "../utils/motion";
import { ChevronDownIcon } from "./Icons";

export function InfraNotes() {
  const [openIds, setOpenIds] = createSignal<Set<string>>(
    new Set([INFRA_NOTES[0].id])
  );
  const triggerRefs: Array<HTMLButtonElement | undefined> = [];

  const allExpanded = createMemo(() => openIds().size === INFRA_NOTES.length);

  const toggleNote = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded()) {
      setOpenIds(new Set<string>());
    } else {
      setOpenIds(new Set(INFRA_NOTES.map((note) => note.id)));
    }
  };

  const handleKeyDown = (event: KeyboardEvent, currentIndex: number) => {
    const count = INFRA_NOTES.length;
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    } else {
      return;
    }

    event.preventDefault();
    triggerRefs[nextIndex]?.focus();
  };

  return (
    <section id="notes" class="ui-section" aria-labelledby="notes-heading">
      <div class="ui-container">
        <div ref={revealOnScroll()} class="ui-section-head-row">
          <div>
            <span class="ui-eyebrow ui-eyebrow-amber">Infra Notes</span>
            <h2 id="notes-heading" class="ui-section-title">
              인프라 노트 &amp; Q&amp;A
            </h2>
            <p class="ui-section-desc">
              실습과 프로젝트 과정에서 직접 고민하고 검증했던 핵심 질문들을 정리했습니다.
            </p>
          </div>

          <button class="ui-accordion-toolbar-btn" type="button" onClick={toggleAll}>
            {allExpanded() ? "모두 접기" : "모두 펼치기"}
          </button>
        </div>

        <ul class="z-accordion ui-accordion">
          <For each={INFRA_NOTES}>
            {(note, index) => (
              <li
                ref={revealOnScroll(index() * 60)}
                class={openIds().has(note.id) ? "z-open" : undefined}
              >
                <button
                  ref={(el) => {
                    triggerRefs[index()] = el;
                  }}
                  id={`note-trigger-${note.id}`}
                  class="z-accordion-title ui-accordion-trigger"
                  type="button"
                  aria-expanded={openIds().has(note.id) ? "true" : "false"}
                  aria-controls={`note-panel-${note.id}`}
                  onClick={() => toggleNote(note.id)}
                  onKeyDown={(e) => handleKeyDown(e, index())}
                >
                  <span>{note.question}</span>
                  <ChevronDownIcon
                    size={18}
                    class={
                      openIds().has(note.id)
                        ? "ui-acc-chevron ui-acc-chevron-open"
                        : "ui-acc-chevron"
                    }
                  />
                </button>
                <div
                  id={`note-panel-${note.id}`}
                  class="z-accordion-content ui-accordion-panel"
                  role="region"
                  aria-labelledby={`note-trigger-${note.id}`}
                  hidden={!openIds().has(note.id)}
                >
                  <For each={note.paragraphs}>
                    {(paragraph) => <p>{paragraph}</p>}
                  </For>
                </div>
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  );
}
