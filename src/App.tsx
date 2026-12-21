import { Contact } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InfraNotes } from "./components/InfraNotes";
import { Principles } from "./components/Principles";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { CONTACT } from "./data/profile";

export function App() {
  return (
    <>
      <a href="#main" class="ui-skip-link">
        본문으로 바로가기
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Principles />
        <Skills />
        <Projects />
        <InfraNotes />
        <Contact />
      </main>

      <footer class="ui-footer">
        <div class="ui-container ui-footer-inner">
          <span>© 2026 {CONTACT.name} (gunnyong). All rights reserved.</span>
          <span>Built with SolidJS · 0build · Pretendard &amp; Paperlogy</span>
        </div>
      </footer>
    </>
  );
}
