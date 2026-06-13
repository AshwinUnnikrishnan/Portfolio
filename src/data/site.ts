const rawBase = import.meta.env.BASE_URL ?? '/portfolio/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export function page(path = '') {
  return `${base}${path}`;
}

export const site = {
  name: 'Ashwin Unnikrishnan',
  title: 'GenAI Engineer / Data Scientist',
  currentRole: {
    company: 'USAA',
    position: 'Data Scientist 1',
    since: 'June 2024',
  },
  tagline:
    'I start by understanding the problem, then design scalable, production-ready data and GenAI solutions.',
  journey: `Data scientist who thinks beyond the notebook. I dig into the business question first, pressure-test ideas for scale and real-world feasibility, then build toward production, not just a proof of concept. I reach for GenAI only where it's necessary. When simpler traditional ML is enough, I still prefer that path; it's often more cost-efficient and easier to productionize. Across GenAI and ML, I focus on explainability, traceability, guardrails, evaluation, and observability so systems stay trustworthy after launch.`,
  bio: `I'm a problem-first data scientist. Before I write code, I want to understand what we're solving, who it affects, and what "done" looks like in production. I ask the scalability questions early (volume, latency, maintenance, failure modes) so we don't build something that works in a demo but breaks in the wild.

I love technical discussions: exploring ideas in forums and working sessions, debating trade-offs openly, and landing on approaches the team can stand behind. I'm drawn to cutting-edge GenAI, but only where the problem warrants it; otherwise traditional ML is often the smarter, more cost-efficient choice. Either way, I care about explainability, traceability, guardrails, evaluation, observability, and tool use that executes real functions, not patterns that only work in a demo.

That mindset took me from software engineering at Qualcomm through ML research and GenAI startups to data science at USAA, where I've helped stand up first-of-their-kind GenAI capabilities on member-facing and internal workflows.`,
  whyHireMe: `You need someone who starts with the business problem, not the model. I bring a software engineering background and production GenAI work at USAA, from call summarization and LLM evaluation to agentic systems and internal chat tools. I use GenAI when the problem demands it and traditional ML when it is the smarter, more cost-efficient path. I build with explainability, guardrails, and evaluation in mind so systems stay trustworthy after launch. If you want a data scientist who thinks beyond the notebook, collaborates well, and ships under real-world constraints, I would be a strong fit.`,
  teamValue: [
    'Problem understanding first: I clarify the business question, success metrics, and constraints before jumping to models or architecture.',
    'Scalability & production thinking: I raise real-world questions (scale, cost, reliability, downstream impact) throughout design and implementation.',
    'Right tool for the job: GenAI when the problem demands it; traditional ML when the work is simpler and more cost-efficient to build and run.',
    'Responsible ML & GenAI: explainability, traceability, guardrails, evaluation, observability, and human oversight so models stay auditable and safe in production.',
    'Strong collaborator: I enjoy exploring ideas in discussion, aligning stakeholders, and turning shared direction into shipped work.',
    'Cutting-edge GenAI with discipline: LLMs, agents, tool use, and cloud data platforms, with an eye on what actually works at scale.',
    'Full-stack data scientist: engineering background + MS in AI; comfortable from exploration and prototyping through deployment and iteration.',
  ],
  topSkills: [
    'Python',
    'LLMs / GenAI',
    'Agentic AI / MCPs',
    'Snowflake',
    'PyTorch',
    'LLM Evaluation',
    'AWS',
    'SQL',
  ],
  beyondWork:
    'Outside work I love trekking and exploring new places, the same curiosity I bring to new datasets, new tools, and long technical conversations about how to build things better.',
  focus:
    'GenAI (when necessary), traditional ML, explainability, traceability, guardrails, LLM evaluation, agentic AI, Snowflake Intelligence',
  resumeUrl:
    'https://drive.google.com/file/d/1dp42MtrnDcZE6h5Wfsg4bS-AzDgZS9Ou/view?usp=sharing',
  formEndpoint: 'https://formsubmit.co/3f272500a4cd189cbe16187ff6c039a2',
  github: 'https://github.com/AshwinUnnikrishnan',
  linkedin: 'https://www.linkedin.com/in/ashwin-unnikrishnan/',
  email: 'ashwinunnikrishnan@gmail.com',
  url: 'https://ashwinunnikrishnan.github.io/portfolio',
};

export const navLinks = [
  { label: 'Home', href: page() },
  { label: 'About', href: page('about') },
  { label: 'Experience', href: page('experience') },
  { label: 'Education', href: page('education') },
  { label: 'Projects', href: page('projects') },
  { label: 'Skills', href: page('skills') },
  { label: 'Contact', href: page('contact') },
];
