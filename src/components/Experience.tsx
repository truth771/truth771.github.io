import * as React from 'react';
import HoverPaper from './HoverPaper.tsx';
import { Icon } from './icons.tsx';

const items = [
  {
    title: 'SDE Intern @ Amazon Eero',
    date: 'Summer 2026',
    description:
      'Built a DNS health checker in Go, a service that probes nameservers from eero nodes to surface latency and error stats for network triage. Exposed it both as a support-facing diagnostic tool and directly within the eero app, shipping in the v7.18.0 firmware update.',
    logo: './amazon.png'
  },
  {
    title: 'Research Assistant @ Order Lab',
    date: 'Winter 2026 - Fall 2026',
    description:
      'Worked on CIRDAN, an autonomous debugging agent using phased, tree-of-thought multi-hypothesis triage to isolate failures in distributed systems, plus a Docker-based test harness for validation subtasks. Achieved 69.3% file-level / 42.8% line-level coverage, outperforming Codex, Mini SWE-agent, and OpenCode.',
    logo: './orderlab.png'
  },
  {
    title: 'SWE Intern @ The Trade Desk',
    date: 'Summer 2025',
    description:
      'Built a distributed Scala/Spark ETL pipeline on AWS EMR processing ~6TB of weekly bidstream data, orchestrated via Airflow. An "edge agreement" validation algorithm revealed ~40% of high-frequency identifiers lacked ground-truth correlation, preventing bad data promotion.',
    logo: './ttd.png'
  },
  {
    title: 'SWE Intern @ Sorcea Labs',
    date: 'Winter 2025',
    description:
      'Architected a dual-stage RAG platform for skincare recommendations across a 7,000+ item catalog, using Claude to parse queries into scalar filters (price, ingredients) and a semantic-intent string embedded via Amazon Bedrock. Combined metadata pre-filtering with MongoDB Atlas Vector Search to keep hard constraints from getting diluted, resolving ~85% of open-ended queries.',
    logo: './sorcealabs.png'
  },
  {
    title: 'Undergraduate Research Assistant @ Ersal Research Group',
    date: 'Summer - Fall 2024',
    description:
      'Designed an algorithm to generate realistic terrains by simulating fractal Brownian surfaces as random Gaussian fields, using box-counting and epsilon-oscillation methods to estimate fractal dimensions. Validated realism through vehicle simulations in Blender.',
    logo: './umich_eng.png'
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
