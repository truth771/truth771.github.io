import * as React from 'react';
import HoverPaper from './HoverPaper.tsx';
import { Icon } from './icons.tsx';

const items = [
  {
    title: 'SDE Intern @ Amazon Eero',
    date: 'Summer 2026',
    description:
      'Built a DNS health checker in Go that helps support teams and eero app users diagnose network problems.',
    logo: './amazon.png'
  },
  {
    title: 'Research Assistant @ Order Lab',
    date: 'Winter 2026 - Fall 2026',
    description:
      'Worked on CIRDAN, an autonomous debugging agent that isolates failures in distributed systems.',
    logo: './orderlab.png'
  },
  {
    title: 'SWE Intern @ The Trade Desk',
    date: 'Summer 2025',
    description:
      'Built a distributed Spark pipeline that validates bidstream data and keeps unreliable identifiers out of production.',
    logo: './ttd.png'
  },
  {
    title: 'SWE Intern @ Sorcea Labs',
    date: 'Winter 2025',
    description:
      'Built a skincare recommendation platform that uses retrieval-augmented generation to answer open-ended product questions.',
    logo: './sorcealabs.png'
  },
];

export default function Experience() {
  return (
    <div id="experience" className="section section--experience">
      <div className="container section__inner">
        <h2 className="section-title">Experience</h2>
        <div className="experience-grid">
          {items.map((item, index) => (
            <HoverPaper key={index} props={
              <div className="experience-item">
                <img className="experience-item__logo" src={item.logo} alt={item.title} />
                <div className="experience-item__body">
                  <h3 className="experience-item__title">{item.title}</h3>
                  <div className="experience-item__date">
                    <Icon name="calendar" size={18} />
                    <span>{item.date}</span>
                  </div>
                  <p className="experience-item__description">{item.description}</p>
                </div>
              </div>
            } />
          ))}
        </div>
      </div>
    </div>
  );
}
