import * as React from 'react';
import { motion } from "framer-motion";

const scrollToSection = (sectionId: string) => {
  const sectionElement = document.getElementById(sectionId);
  const offset = 80;
  if (sectionElement) {
    const targetScroll = sectionElement.offsetTop - offset;
    sectionElement.scrollIntoView({ behavior: 'smooth' });
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  }
};

function UnderlinedText ({section, currSection, children}){
  return (
  <div 
    className={`underline-text ${currSection === section ? 'active' : ''}`}
    onClick={() => scrollToSection(section)}
    style={{
      cursor: 'pointer',
    }}>
      {children}
    </div>
  );
}

// The logo glows while you're at the top of the page (styles in index.css).
function GlowingImg({imgPath, section, currSection, alt}){
  return (
    <img
      className={`app-bar__logo-img ${currSection === 'home' ? 'is-glowing' : ''}`}
      onClick={() => scrollToSection(section)}
      src={imgPath}
      alt={alt}
    />
  );
}

function AppAppBar() {
  const [activeSection, setActiveSection] = React.useState<string>('home');

  // The active section is the last one whose top has scrolled above a line 40% down
  // the screen (or the last section once you hit the bottom of the page). Recomputed
  // from scratch on every scroll, so it can't get stuck on a stale section.
  React.useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section'));
    let frame = 0;

    const update = () => {
      frame = 0;
      if (sections.length === 0) return;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let active = sections[0].id;
      if (atBottom) {
        active = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= line) active = section.id;
        }
      }
      setActiveSection(active);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <motion.div 
      className="md:w-96"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {
          scale: 0.8,
          opacity: 0,
        },
        visible: {
          scale: 1,
          opacity: 1,
          transition: {
            delay: 0.9,
          },
        },
      }}
    >
      <header className="app-bar">
        <nav className="app-bar__toolbar">
          <div className="app-bar__logo">
            <GlowingImg section="hero" currSection={activeSection} alt="RT logo" imgPath={'./rt-alt.svg'}/>
          </div>
          <div className="app-bar__links">
            <UnderlinedText section="experience" currSection={activeSection}> Experience </UnderlinedText>
            <UnderlinedText section="projects" currSection={activeSection}> Projects </UnderlinedText>
          </div>
        </nav>
      </header>
    </motion.div>
  )
}

export default AppAppBar;