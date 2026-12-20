import * as React from 'react';
import { useState } from 'react';
import TextLinks from './TextLinks.tsx';

function SocialLinks() {
  const [emailLabel, setEmailLabel] = useState('email');

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText('truthesh@gmail.com');
      setEmailLabel('copied!');
    } catch (err) {
      setEmailLabel('copy failed');
    }
    setTimeout(() => setEmailLabel('email'), 2000);
  };

  return (
    <TextLinks
      className="social-links"
      links={[
        { label: emailLabel, onClick: copyToClipboard },
        { label: 'github', href: 'https://github.com/truth771' },
        { label: 'linkedin', href: 'https://www.linkedin.com/in/ruthesh-thavamani/' },
      ]}
    />
  );
}

export default function Hero() {
  return (
    <div id="hero" className="hero">
      <div className="container hero__inner">
        <div className="black-sun" aria-hidden="true" />
        <div className="hero__text">
          <p className="hero__paragraph">
            I'm <span className="highlight">Ruthesh Thavamani</span>, a CSE master's student at the{' '}
            <span className="highlight">University of Michigan</span> working on{' '}
            <span className="highlight">systems infrastructure</span> and <span className="highlight">LLM agents</span>.
          </p>
          <p className="hero__paragraph hero__paragraph--last">
            Previously at Amazon eero, The Trade Desk, and Order Lab.
          </p>
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
