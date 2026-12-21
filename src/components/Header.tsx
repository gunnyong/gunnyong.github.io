import { createEffect, createSignal, For, onSettled, Show } from "solid-js";
import { CONTACT, NAV_ITEMS } from "../data/profile";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

function getInitialDarkMode(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export function Header() {
  const [isDark, setIsDark] = createSignal(getInitialDarkMode());
  const [drawerOpen, setDrawerOpen] = createSignal(false);
  const [activeSection, setActiveSection] = createSignal<string>("");

  let menuButtonRef: HTMLButtonElement | undefined;
  let closeButtonRef: HTMLButtonElement | undefined;

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        const stored = JSON.parse(localStorage.getItem("__Z_THEME__") || "{}");
        stored.mode = next ? "dark" : "light";
        localStorage.setItem("__Z_THEME__", JSON.stringify(stored));
      } catch {
        // Ignore storage errors (private browsing, etc.)
      }
      return next;
    });
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    menuButtonRef?.focus();
  };

  // Scroll-spy active section observer
  onSettled(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  });

  // Drawer body scroll lock, focus management, and Escape key handling
  createEffect(
    () => drawerOpen(),
    (open) => {
      if (!open) return;

      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef?.focus();

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeDrawer();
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
    <>
      <header class="ui-header">
        <div class="ui-container ui-header-inner">
          <a href="#top" class="ui-brand">
            <span class="ui-brand-mark" aria-hidden="true" />
            <span>{CONTACT.name}</span>
            <span class="ui-brand-domain">{CONTACT.siteDomain}</span>
          </a>

          <nav class="ui-desktop-nav" aria-label="주요 내비게이션">
            <For each={NAV_ITEMS}>
              {(item) => (
                <a
                  class="ui-nav-link"
                  href={item.href}
                  aria-current={activeSection() === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              )}
            </For>
          </nav>

          <div class="ui-header-actions">
            <button
              class="z-button z-button-icon z-button-default ui-icon-btn"
              type="button"
              onClick={toggleTheme}
              aria-label={isDark() ? "라이트 모드로 전환" : "다크 모드로 전환"}
              aria-pressed={isDark() ? "true" : "false"}
            >
              <Show when={isDark()} fallback={<MoonIcon />}>
                <SunIcon />
              </Show>
            </button>

            <button
              ref={(el) => (menuButtonRef = el)}
              class="ui-icon-btn ui-mobile-trigger"
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="내비게이션 메뉴 열기"
              aria-expanded={drawerOpen() ? "true" : "false"}
              aria-controls="mobile-nav-drawer"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <Show when={drawerOpen()}>
        <div
          id="mobile-nav-drawer"
          class="ui-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDrawer();
            }
          }}
        >
          <div class="ui-drawer-panel">
            <div class="ui-drawer-header">
              <h2 id="mobile-drawer-title" class="ui-drawer-title">
                메뉴
              </h2>
              <button
                ref={(el) => (closeButtonRef = el)}
                class="ui-drawer-close"
                type="button"
                onClick={closeDrawer}
                aria-label="메뉴 닫기"
              >
                <CloseIcon />
              </button>
            </div>

            <div class="ui-drawer-body">
              <nav aria-label="모바일 내비게이션">
                <ul class="z-nav z-nav-default ui-drawer-nav-list">
                  <For each={NAV_ITEMS}>
                    {(item) => (
                      <li>
                        <a
                          class="ui-drawer-nav-link"
                          href={item.href}
                          aria-current={activeSection() === item.id ? "location" : undefined}
                          onClick={() => setDrawerOpen(false)}
                        >
                          {item.label}
                        </a>
                      </li>
                    )}
                  </For>
                </ul>
              </nav>

              <div
                style={{
                  "margin-top": "1.5rem",
                  "padding-top": "1.25rem",
                  "border-top": "1px solid var(--ui-line)",
                }}
              >
                <a
                  class="z-button z-button-primary ui-btn ui-btn-primary"
                  style={{ width: "100%" }}
                  href={CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                >
                  GitHub 방문
                </a>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </>
  );
}
