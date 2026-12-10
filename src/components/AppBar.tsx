import * as React from 'react';
import { motion } from "framer-motion";

const logoStyle = {
  width: '40px',
  height: 'auto',
  cursor: 'pointer',
};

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

function GlowingImg({imgPath, section, currSection, alt}){
  const [glow, setGlow] = React.useState("");

  React.useEffect(() => {
    if (currSection === "home") {
      setGlow("drop-shadow(0 0 2px #FFF) drop-shadow(0 0 7px #9169c1) drop-shadow(0 0 12px #9169c1)");
    } else {
      setGlow("");
    }
  }, [currSection]);

  return (
    <img
      onClick={() => scrollToSection(section)}
      src={imgPath}
      style={{
        ...logoStyle,
        filter: glow,
        transition: 'filter 0.3s ease',
      }} 
      alt={alt}
    />
  );
}

function AppAppBar() {
  const [activeSection, setActiveSection] = React.useState<string>('home');

  React.useEffect(() => {
    const sections = document.querySelectorAll('section');
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.4,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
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
            <UnderlinedText section="home" currSection={activeSection}> About </UnderlinedText>
            <UnderlinedText section="experience" currSection={activeSection}> Experience </UnderlinedText>
            <UnderlinedText section="projects" currSection={activeSection}> Projects </UnderlinedText>
          </div>
        </nav>
      </header>
    </motion.div>
  )
}

export default AppAppBar;