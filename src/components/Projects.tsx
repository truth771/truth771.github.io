import * as React from 'react';
import HoverPaper from './HoverPaper.tsx';
import TextLinks from './TextLinks.tsx';

const tiers = [
  {
    title: 'Speculative Routing for Agentic LLM Serving',
    github: 'https://github.com/truth771/cse585-speculative-kv-routing',
    blurb: 'A vLLM proxy that routes each agent tool call\'s output to prefill or decode GPUs based on its token length. Pre-staging the KV cache during tool waits cut first-token latency by 52% in an A100 microbenchmark and sped up staged tool results by 42-124 ms at the median in Copilot replays.',
  },
  {
    title: 'OS Thread Library',
    blurb: 'Kernel-level and user-level threading libraries in C++, with preemptive scheduling, mutexes, condition variables and multiprocessor support. A smart pointer ownership model eliminates use-after-free and stack-corruption races. Built with no AI.',
  },
  {
    title: 'Stochastics of News Article Propagation',
    arxiv: 'https://arxiv.org/abs/2608.21472',
    blurb: 'A paper modeling how news spreads, using the 2017 Las Vegas shooting and Hurricane Harvey as case studies. Found that a hybrid inhomogeneous Poisson and Hawkes process best captures the initial surge and the self-reinforcing behavior that follows, while source reliability follows a Markovian structure.',
    image: {
      src: '/stochnews_intensity.png',
      alt: 'Hybrid IHP + Hawkes fit vs. observed article volume', // also the hover caption
      invert: true, // white chart -> white lines on black
    },
  },
  {
    title: 'Deep Learning for Momentum Trading',
    github: 'https://github.com/truth771/f24-qcf-deep-learning',
    blurb: 'An LSTM-based trading framework in PyTorch that captures cross-asset momentum and fast-reversion dynamics. Improved the Sharpe ratio by 33% over classical time-series momentum baselines in a 30-year out-of-sample backtest.',
  },
  {
    title: 'Pedagora',
    github: 'https://github.com/truth771/Mhacks16-Project',
    devpost: 'https://devpost.com/software/pedagora',
    blurb: 'Winner of Most Innovative Use of Data at MHacks 16. A web app that analyzes a video of your interview answer and gives feedback on response quality, eye contact and emotional state.',
  },
];

function ProjectCard({ tier }) {
  return (
    <HoverPaper props={
      <div className="project-card">
        <h3 className="project-card__title">{tier.title}</h3>

        <hr className="project-card__divider" />

        {tier.image && (
          <div className="project-card__image">
            <img src={tier.image.src} alt={tier.image.alt} className={tier.image.invert ? 'img--inverted' : undefined} />
            <div className="project-card__caption" aria-hidden="true">{tier.image.alt}</div>
          </div>
        )}

        <p className="project-card__blurb">{tier.blurb}</p>

        {(tier.github || tier.devpost || tier.arxiv) && (
          <TextLinks
            className="project-card__links"
            links={[
              tier.github && { label: 'github', href: tier.github },
              tier.devpost && { label: 'devpost', href: tier.devpost },
              tier.arxiv && { label: 'arxiv', href: tier.arxiv },
            ].filter(Boolean)}
          />
        )}
      </div>
    } />
  );
}

export default function Projects() {
  const byTitle = (title) => tiers.find((tier) => tier.title === title);
  const leftColumn = [byTitle('Speculative Routing for Agentic LLM Serving'), byTitle('OS Thread Library'), byTitle('Deep Learning for Momentum Trading')];
  const rightColumn = [byTitle('Stochastics of News Article Propagation'), byTitle('Pedagora')];

  return (
    <div className="section">
      <div className="container section__inner">
        <div className="projects-heading">
          <h2 className="section-title">Projects</h2>
        </div>

        <div className="projects-columns">
          {[leftColumn, rightColumn].map((column, columnIndex) => (
            <div key={columnIndex} className="projects-column">
              {column.map((tier) => (
                <ProjectCard key={tier.title} tier={tier} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
