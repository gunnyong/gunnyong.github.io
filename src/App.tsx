import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InfraNotes } from "./components/InfraNotes";
import { Principles } from "./components/Principles";
import { ProjectModal } from "./components/ProjectModal";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { TechMarquee } from "./components/TechMarquee";
import { Toast } from "./components/Toast";
import { CONTACT } from "./data/profile";
import { PortfolioProvider } from "./store/portfolioStore";

export function App() {
  return (
    <PortfolioProvider>
      <a href="#main" class="ui-skip-link">
        본문으로 바로가기
      </a>

      <Header />

      <main id="main">
        <Hero />
        <TechMarquee />
        <Principles />
        <Skills />
        <Projects />
        <InfraNotes />
        <Contact />
      </main>

      <footer class="ui-footer">
        <div class="ui-container ui-footer-inner">
          <span>© 2026 {CONTACT.name} (gunnyong). All rights reserved.</span>
          <span>SolidJS 2.0 · Three.js · 0build · Pretendard &amp; Paperlogy</span>
        </div>
      </footer>

      <ProjectModal />
      <CommandPalette />
      <Toast />
    </PortfolioProvider>
  );
}
