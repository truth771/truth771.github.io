import * as React from 'react';
import { useState } from 'react';
import { Icon, IconButton } from './icons.tsx';

function SocialLinks() {
  const [tooltipTitle, setTooltipTitle] = useState('Email');

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText('truthesh@gmail.com');
      setTooltipTitle('Copied!');
    } catch (err) {
      setTooltipTitle('Failed to copy!');
    }
    setTimeout(() => setTooltipTitle('Email'), 2000);
  };

  return (
    <div className="social-links">
      <IconButton label="Email" tooltip={tooltipTitle} onClick={copyToClipboard} className="icon-button--accent">
        <Icon name="email" />
      </IconButton>
      <IconButton label="GitHub" href="https://github.com/truth771" className="icon-button--accent">
        <Icon name="github" />
      </IconButton>
      <IconButton label="LinkedIn" href="https://www.linkedin.com/in/ruthesh-thavamani/" className="icon-button--accent">
        <Icon name="linkedin" />
      </IconButton>
    </div>
  );
}

export default function Hero() {
  return (
    <div id="hero" className="hero">
      <div className="container">
        <div className="hero__text">
          <p className="hero__paragraph">
            I'm <span className="highlight">Ruthesh</span>, a CSE master's student at the{' '}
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
