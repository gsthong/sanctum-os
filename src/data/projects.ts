export type ProjectCategory = 'all' | 'agentic-ai' | 'research' | 'systems' | 'data-mining';

export interface ProjectEntry {
  id: string;
  title: string;
  year: string;
  status: 'PRODUCTION' | 'TOP 4' | 'LEAD DEV' | 'IN DEV' | 'RESEARCH' | 'EXPERIMENT' | 'PHYSICAL AI' | 'ANALYTICS';
  category: Exclude<ProjectCategory, 'all'>;
  metricLabel: string;
  metricValue: string;
  metricPercent: number;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  blogSlug?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'retainops',
    title: 'RetainOps — Agentic AI for Customer Churn & Retention',
    year: '2026',
    status: 'PRODUCTION',
    category: 'agentic-ai',
    metricLabel: 'BENCHMARK & GOVERNANCE',
    metricValue: '7,043 accounts · 3-agent pipeline · 80/15/5 HITL',
    metricPercent: 94,
    summary:
      'Bridges passive churn scoring and margin-safe retention execution on the 7,043-record IBM Telco Customer Churn benchmark. Pairs a Random Forest root-cause classifier with a privacy-preserving 3-agent action pipeline and causal holdout ROI evaluation.',
    highlights: [
      'Separates 15 Voluntary vs. 4 Involuntary vs. 1 Vague churn causes so promo budget is never wasted on unrecoverable churn.',
      '3-agent pipeline (Data Retriever, Strategic Negotiator, Execution Agent) executes behind PrivacyGuard PII vault before external LLM calls.',
      'Deterministic financial guardrails: per-tier caps, SHA-256 180-day anti-gaming cooling, 35M VND daily circuit breaker, and 10% randomized holdout ROI/NRR auditing.',
      'Full FastAPI + React 19 Operator Studio with offline deterministic --mock reproducibility.',
    ],
    tags: ['agentic-ai', 'random-forest', 'privacy-guard', 'fastapi', 'react', 'roi-nrr'],
    repoUrl: 'https://github.com/gsthong/RetainOps',
    blogSlug: 'margin-safe-agentic-retention',
  },
  {
    id: 'legal-retrieval',
    title: 'Vietnamese Legal Document Retrieval — UIT DS Challenge 2026',
    year: '2026',
    status: 'TOP 4',
    category: 'research',
    metricLabel: 'PRIVATE MACRO RECALL@5',
    metricValue: '0.9538 Recall@5 · 8,532 legal docs · <=4B budget',
    metricPercent: 95,
    summary:
      'Team ranked 4th overall in the UIT Data Science Challenge 2026. Designed a high-precision hybrid retrieval and reranking pipeline over 8,532 Vietnamese legal documents strictly within a 4B-parameter model budget.',
    highlights: [
      'Combined lexical sparse retrieval and dense semantic candidates before lightweight cross-encoder reranking.',
      'Achieved 0.9538 private Macro Recall@5 while respecting strict parameter and inference latency constraints.',
    ],
    tags: ['nlp', 'hybrid-retrieval', 'reranking', 'vietnamese-legal', '4b-budget'],
  },
  {
    id: 'traffic-oj',
    title: 'Traffic Light Control Online Judge',
    year: '2026',
    status: 'LEAD DEV',
    category: 'systems',
    metricLabel: 'COMPETITION PLATFORM',
    metricValue: '3 difficulty tiers · 4 traffic metrics · SUMO replay',
    metricPercent: 92,
    summary:
      'Simulation-based online judge built as Lead Developer for the Hanoi Mathematical Modeling Competition semifinal. Teams author Python traffic controllers evaluated deterministically inside SUMO via TraCI.',
    highlights: [
      'Evaluates waiting time, throughput, queue length, and fairness across 3 progressive difficulty scenarios with automated controller fallback.',
      'Isolated serverless worker execution on Modal backed by Supabase leaderboards and submission history.',
      'Includes browser-based simulation replay showing vehicles, pedestrians, and live signal phase transitions.',
    ],
    tags: ['python', 'typescript', 'sumo-traci', 'modal', 'supabase', 'simulation'],
    repoUrl: 'https://github.com/gsthong/traffic-light-control-online-judge',
    blogSlug: 'deterministic-sumo-online-judge',
  },
  {
    id: 'perag',
    title: 'PerAG — Local-First Agentic AI Framework',
    year: '2026',
    status: 'IN DEV',
    category: 'agentic-ai',
    metricLabel: 'PLANNER MILESTONE SUITE',
    metricValue: '52 / 52 acceptance & regression tests passing',
    metricPercent: 100,
    summary:
      'Local-first agentic execution framework engineered for predictable planning, model routing, and strict policy verification without cloud lock-in.',
    highlights: [
      'Implements deterministic task-DAG planning with explicit dependency edges and fallback routing.',
      'Enforces pre-execution policy validation and security boundary checks across tool invocations.',
      'Reached 52/52 passing acceptance and regression tests at the planner milestone.',
    ],
    tags: ['agentic-ai', 'task-dag', 'model-routing', 'policy-validation', 'local-first'],
  },
  {
    id: 'lora-tool-use',
    title: 'LLM Tool-Use Policy — Supervised Fine-Tuning',
    year: '2026',
    status: 'RESEARCH',
    category: 'research',
    metricLabel: 'EXPLORATORY EXACT-TASK GAIN',
    metricValue: '1/40 -> 8/40 exact-task · 3,885 training decisions',
    metricPercent: 78,
    summary:
      'Supervised fine-tuning study adapting Qwen2.5-3B-Instruct with LoRA to adhere to structured multi-step tool-use policies under compact parameter budgets.',
    highlights: [
      'Curated and formatted 3,885 structured tool-decision trajectories for parameter-efficient LoRA training.',
      'Improved exploratory exact-task completion 8x from 1/40 baseline to 8/40 on a 3B instruction model.',
    ],
    tags: ['lora', 'sft', 'qwen2.5-3b', 'tool-use', 'llm-alignment'],
  },
  {
    id: 'belief-networks',
    title: 'Belief Networks — Strategic Information Manipulation',
    year: '2026',
    status: 'RESEARCH',
    category: 'research',
    metricLabel: 'NETWORK RESILIENCE SWEEP',
    metricValue: '4 topologies · critical threshold p_c mapping',
    metricPercent: 90,
    summary:
      'Simulation framework backing ICAART 2027 research: models Bayesian log-odds belief-updating agents facing epsilon-bounded strategic manipulators minimizing mutual information among honest neighbors.',
    highlights: [
      'Sweeps liar ratio, learning rate, and epsilon stealth budget across Erdos-Renyi, Scale-Free, Lattice, and Echo Chamber graphs.',
      'Tracks system entropy, KL divergence, mutual information proxy, consensus rate, and critical collapse threshold p_c.',
    ],
    tags: ['bayesian-networks', 'multi-agent', 'misinformation', 'python', 'icaart-2027'],
    repoUrl: 'https://github.com/gsthong/nckh_v3',
    blogSlug: 'when-observation-neq-truth',
  },
  {
    id: 'layered-society',
    title: 'Layered Society — Multi-Agent Contagion Sandbox',
    year: '2026',
    status: 'EXPERIMENT',
    category: 'agentic-ai',
    metricLabel: '4-LAYER AGENT SANDBOX',
    metricValue: 'Neuroevolution · Sleeper Agents · SW-MSR defense',
    metricPercent: 86,
    summary:
      '4-layer generative agent-based sandbox where neural-network citizens forage, evolve, believe, and interact while covert Sleeper Agents inject strategic misinformation.',
    highlights: [
      'Pairs neuroevolution survival pressure with belief contagion and faction defection dynamics.',
      'Implements adaptive SW-MSR moderation alongside an unsupervised ML detection pipeline fingerprinting Sleeper Agents from behavior alone.',
    ],
    tags: ['multi-agent', 'neuroevolution', 'sw-msr', 'typescript', 'react', 'python'],
    repoUrl: 'https://github.com/gsthong/layered-society---mvp',
  },
  {
    id: 'physics-engine',
    title: '3D Rigid-Body Physics Engine (C++17)',
    year: '2026',
    status: 'PHYSICAL AI',
    category: 'systems',
    metricLabel: 'COLLISION & SOLVER CORE',
    metricValue: 'Dynamic AABB Tree · GJK+EPA · Sequential Impulse',
    metricPercent: 88,
    summary:
      'Modular, from-scratch 3D rigid-body physics engine in modern C++17 built to deepen first-principles simulation fluency for Physical AI and embodied dynamics.',
    highlights: [
      'Broadphase Dynamic AABB Tree paired with narrowphase GJK intersection and EPA penetration depth/normal extraction.',
      'Sequential Impulse constraint solver with warm starting and Baumgarte positional stabilization for stable stacking.',
    ],
    tags: ['cpp17', 'physics-engine', 'gjk-epa', 'physical-ai', 'cmake'],
    repoUrl: 'https://github.com/gsthong/Simple-Physics-Engine',
    blogSlug: 'gjk-epa-to-physical-ai',
  },
  {
    id: 'ds317-retail',
    title: 'DS317 Enterprise Retail Data Mining',
    year: '2025',
    status: 'ANALYTICS',
    category: 'data-mining',
    metricLabel: 'RELATIONAL SCALE',
    metricValue: '26 tables · 578,425 sales rows · 4 ML tasks',
    metricPercent: 85,
    summary:
      'End-to-end enterprise retail analytics project integrating 26 relational CSV tables into a 578,425-row fact schema across segmentation, return prediction, forecasting, and market-basket discovery.',
    highlights: [
      'Built reproducible preprocessing, 15-chart EDA suite, RFM + K-Means segmentation, return classification, revenue forecasting, and association rules.',
    ],
    tags: ['data-mining', 'rfm', 'kmeans', 'forecasting', 'association-rules', 'python'],
    repoUrl: 'https://github.com/gsthong/DS317_DoAn_KhaiPhaDuLieu',
  },
];
