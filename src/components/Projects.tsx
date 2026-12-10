import * as React from 'react';
import Carousel from './PicSlideshow.tsx';
import HoverPaper from './HoverPaper.tsx';
import { Icon, IconButton } from './icons.tsx';

const tiers = [
  {
    title: 'OS Thread Library',
    blurb: 'A class project building both a kernel-level and user-level threading library in C++. Implemented custom thread creation, preemptive scheduling, and monitor-style synchronization (mutexes + condition variables), plus IPI handling for multiprocessor systems. Eliminated use-after-free and stack-corruption races with a smart pointer ownership model guaranteeing no context resumes on freed memory.',
    images: []
  },
  {
    title: 'Stochastics of News Article Propagation',
    arxiv: 'https://arxiv.org/abs/2608.21472',
    blurb: 'A paper that models news cascades as dual stochastic processes: article volume over time and the mix of reliable vs. unreliable sources. Using the 2017 Las Vegas shooting and Hurricane Harvey as case studies, found that a hybrid Inhomogeneous-Poisson + Hawkes process best captures the initial surge of articles, followed by the self-reinforcing dynamics of article volume, with source reliability following a Markovian structure. Check it out below!',
    images: [
              {
                label: 'Hybrid IHP + Hawkes fit vs. observed article volume',
                imgPath:
                  '/stochnews_intensity.png',
                aspect: 1762 / 591,
              },
              {
                label: 'Ratio of number of reliable to unreliable sources over time',
                imgPath:
                  '/stochnews_reliability.png',
                aspect: 1930 / 729,
              },
            ]
  },
  {
    title: 'Noteworthy.ai',
    github: 'https://github.com/AksheetDUTTA123/noteworthy',
    devpost: 'https://devpost.com/software/noteworthy-ai',
    blurb: 'Many college classes require you to make a cheat sheet for your exams, so this web app takes your notes and makes a 2-page cheat sheet that can be downloaded as a PDF or a LaTeX file. Made at the Google x MHacks hackathon.',
    images: [
              {
                label: 'Homepage',
                imgPath:
                  '/note1.png',
              },
              {
                label: 'Generate cheat sheet',
                imgPath:
                  '/note2.png',
              },
            ]
  },
  {
    title: 'Pedagora',
    github: 'https://github.com/truth771/Mhacks16-Project',
    devpost: 'https://devpost.com/software/pedagora',
    blurb: 'Pedagora is a web app that takes in a video of you answering an interview question to give personalized feedback about your response\'s quality, eye contact, and emotional state. This won the Most Innovative Use of Data award at MHacks 16.',
    images: [
              {
                label: 'Homepage where you upload a video',
                imgPath:
                  '/pedagora1.png',
              },
              {
                label: 'Feedback on the quality of response',
                imgPath:
                  '/pedagora2.png',
              },
              {
                label: 'Feedback on your emotional state as well',
                imgPath:
                  '/pedagora3.png',
              },
            ]
  },
];

function ProjectCard({ tier }) {
  return (
    <HoverPaper props={
      <div className="project-card">
        <h3 className="project-card__title">{tier.title}</h3>

        <hr className="project-card__divider" />

        {tier.images && tier.images.length > 0 && (
          <div className="project-card__images">
            <Carousel images={tier.images} width={450} captions={tier.images.map((image) => image.label)} scaleOnHover={1.02} tiltOnHover={false} glowOnHover={false} speed={4000} />
          </div>
        )}

        <p className="project-card__blurb">{tier.blurb}</p>

        {(tier.github || tier.devpost || tier.arxiv) && (
          <div className="project-card__links">
            {tier.github && (
              <IconButton label="GitHub" href={tier.github}>
                <Icon name="github" />
              </IconButton>
            )}

            {tier.devpost && (
              <IconButton label="Devpost" href={tier.devpost}>
                <img draggable="false" className="project-card__link-logo" src="./devpost.png" alt="devpost logo" />
              </IconButton>
            )}

            {tier.arxiv && (
              <IconButton label="arXiv" href={tier.arxiv}>
                <img draggable="false" className="project-card__link-logo project-card__link-logo--grey" src="./arxiv.png" alt="arxiv logo" />
              </IconButton>
            )}
          </div>
        )}
      </div>
    } />
  );
}

export default function Projects() {
  const byTitle = (title) => tiers.find((tier) => tier.title === title);
  const leftColumn = [byTitle('OS Thread Library'), byTitle('Noteworthy.ai')];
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
