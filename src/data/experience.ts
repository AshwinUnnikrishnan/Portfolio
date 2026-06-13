import type { ImageMetadata } from 'astro';
import greenstand from '../assets/greenstand.jpeg';
import abscedarian from '../assets/a.png';
import raysecur from '../assets/Ray.jpeg';
import qualcomm from '../assets/QQ.png';
import nit from '../assets/nitwcopy.png';

export interface Experience {
  company: string;
  role: string;
  period: string;
  tags: string;
  highlights: string[];
  image?: ImageMetadata;
}

export const experience: Experience[] = [
  {
    company: 'USAA',
    role: 'Data Scientist 1',
    period: 'June 2024 - Present',
    tags: 'GenAI · LLMs · Agents · Snowflake · LLM Evaluation · Production ML',
    highlights: [
      'Led first-at-USAA LLM call summarization: extracted insights from member calls and wired outputs into downstream processes.',
      'Built an LLM-as-a-judge evaluation framework reused across multiple GenAI use cases for quality and consistency.',
      'Designed tool-use patterns so agents invoke real functions and workflows, not LLM-only responses.',
      'Developed an internal ChatGPT-style chatbot for enterprise knowledge and assisted workflows.',
      'Architected agentic approaches with MCPs for modular, scalable GenAI systems.',
      'Delivered talk-to-your-data (TTYD) use cases on Snowflake Intelligence.',
    ],
  },
  {
    company: 'Greenstand',
    role: 'Machine Learning Engineer (Part Time)',
    period: 'March 2024 - June 2024',
    tags: 'Data Engineering · Machine Learning · Computer Vision',
    highlights: [
      '[Add: CV/ML deliverable and what it enabled]',
      '[Add: data pipeline or model performance metric]',
      '[Add: cross-functional or product outcome]',
    ],
    image: greenstand,
  },
  {
    company: 'Abscedarian',
    role: 'Machine Learning Engineer (Part Time)',
    period: 'March 2024 - June 2024',
    tags: 'Chatbot · LLM · Machine Learning',
    highlights: [
      '[Add: LLM/chatbot feature you built]',
      '[Add: evaluation or user-facing improvement]',
      '[Add: integration or deployment detail]',
    ],
    image: abscedarian,
  },
  {
    company: 'Raysecur Inc',
    role: 'Machine Learning Engineer Intern',
    period: 'January 2023 - Aug 2023',
    tags: 'Data Engineering · Computer Vision · LLM · Cloud',
    highlights: [
      '[Add: vision or analytics project and result]',
      '[Add: data engineering or cloud work]',
      '[Add: measurable outcome or learning]',
    ],
    image: raysecur,
  },
  {
    company: 'Qualcomm',
    role: 'Senior Software Developer',
    period: 'July 2017 - Feb 2021',
    tags: 'ML · Automation · Data Engineering · Team Lead',
    highlights: [
      '[Add: automation or ML initiative and impact]',
      '[Add: team leadership or project delivery]',
      '[Add: cost/time/quality improvement if available]',
    ],
    image: qualcomm,
  },
  {
    company: 'National Institute of Technology Warangal',
    role: 'Research Assistant',
    period: 'July 2015 - June 2017',
    tags: 'Data Science · Machine Learning · Research',
    highlights: [
      '[Add: research focus area and publication/output]',
      '[Add: models or analyses you led]',
      '[Add: collaboration or grant/project outcome]',
    ],
    image: nit,
  },
];
