import { createSignal, onSettled, Show } from "solid-js";
import { CONTACT } from "../data/profile";
import { usePortfolio } from "../store/portfolioStore";
import { revealOnScroll, spotlightTilt } from "../utils/motion";
import { CheckIcon, CopyIcon, GitHubIcon, MailIcon } from "./Icons";

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export function Contact() {
  const [, actions] = usePortfolio();
  const [copied, setCopied] = createSignal(false);
  let timerId: number | undefined;

  onSettled(() => {
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  });

  const markCopied = (message: string, success: boolean) => {
    setCopied(success);
    actions.showToast(message, success ? "teal" : "amber");
    if (timerId !== undefined) window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT.email);
        markCopied(`이메일 주소가 복사되었습니다: ${CONTACT.email}`, true);
        return;
      }
    } catch {
      // Fall through to legacy fallback
    }

    if (fallbackCopy(CONTACT.email)) {
      markCopied(`이메일 주소가 복사되었습니다: ${CONTACT.email}`, true);
    } else {
      markCopied(`복사에 실패했습니다. 직접 선택해 주세요: ${CONTACT.email}`, false);
    }
  };

  return (
    <section id="contact" class="ui-section" aria-labelledby="contact-heading">
      <div class="ui-container">
        <div
          ref={(el) => {
            revealOnScroll()(el);
            spotlightTilt(3)(el);
          }}
          class="z-card ui-card ui-contact-card ui-glass"
        >
          <div>
            <span class="ui-eyebrow">Contact</span>
            <h2 id="contact-heading" class="ui-contact-title">
              함께 안정적인 서비스를 만들어갈 팀을 찾고 있습니다
            </h2>
            <p class="ui-contact-desc">
              AWS 클라우드 · DevOps / 인프라 엔지니어 포지션, 기술 교류, 프로젝트
              피드백은 언제든 편하게 연락해 주세요.
            </p>
          </div>

          <div class="ui-contact-actions">
            <a
              class="z-button z-button-primary ui-btn ui-btn-primary"
              href={`mailto:${CONTACT.email}`}
            >
              <MailIcon />
              <span>이메일 보내기</span>
            </a>

            <button
              class="z-button z-button-default ui-btn ui-btn-outline"
              type="button"
              onClick={handleCopy}
            >
              <Show when={copied()} fallback={<CopyIcon />}>
                <CheckIcon />
              </Show>
              <span>{copied() ? "복사 완료" : "이메일 복사"}</span>
            </button>

            <a
              class="z-button z-button-secondary ui-btn ui-btn-secondary"
              href={CONTACT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
