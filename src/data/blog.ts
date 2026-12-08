export interface BlogSection {
  heading: string;
  paragraphs: string[];
  codeOrMath?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
  summary: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'when-observation-neq-truth',
    title: 'When Observation != Truth: Critical Thresholds in Belief Networks',
    subtitle: 'Notes behind nckh_v3 and our ICAART 2027 paper on strategic partial misinformation.',
    date: '2026-11-18',
    readTime: '4 min read',
    tags: ['multi-agent', 'bayesian-belief', 'icaart-2027'],
    repoUrl: 'https://github.com/gsthong/nckh_v3',
    repoLabel: 'gsthong/nckh_v3',
    summary:
      'Why blatant lies are easy to filter, whereas subtle epsilon-bounded strategic manipulators can push an entire Bayesian network toward artificial uncertainty.',
    sections: [
      {
        heading: '01 // The Illusion of Honest Aggregation',
        paragraphs: [
          'In decentralized multi-agent systems, agents rarely observe ground truth directly. Instead, they update log-odds beliefs by aggregating messages from neighbors under an assumed likelihood model. That works well when noise is zero-mean—but breaks down when a small subset of nodes optimizes outgoing messages adversarially.',
          'Crucially, an effective manipulator does not scream the opposite of reality. Screaming triggers anomaly detection immediately. Instead, it nudges messages just within an epsilon stealth budget around its neighbors’ confidence.',
        ],
        codeOrMath:
          'L_{i,t+1} = L_{i,t} + alpha * sum_{j in N(i)} w_{ij} * psi(m_{j->i, t})\nm*_{j->i} = argmin_{m in [q_j - eps, q_j + eps]} MI_proxy(m, honest_neighbor_beliefs)',
      },
      {
        heading: '02 // Topology Shapes Collapse',
        paragraphs: [
          'Sweeping across Erdos-Renyi, Scale-Free, Lattice, and Echo Chamber topologies reveals that critical collapse threshold p_c is never a single universal constant. Hub-heavy networks amplify well-placed plausible voices rapidly, while dense local clusters trap partial consensus.',
          'Tracking mutual information alongside entropy makes the failure mode legible: the network does not necessarily flip to the wrong pole—it often stalls near 0.5, unable to act decisively.',
        ],
      },
    ],
  },
  {
    slug: 'margin-safe-agentic-retention',
    title: 'Why Raw Churn Scores Waste Money: Margin-Safe RetainOps',
    subtitle: 'Building a 3-agent retention workflow with PrivacyGuard and deterministic circuit breakers.',
    date: '2026-10-29',
    readTime: '5 min read',
    tags: ['agentic-ai', 'privacy', 'business-analytics'],
    repoUrl: 'https://github.com/gsthong/RetainOps',
    repoLabel: 'gsthong/RetainOps',
    summary:
      'Predicting who will churn is easy; deciding whom to save without leaking PII or burning promo margin requires taxonomy, guardrails, and causal holdouts.',
    sections: [
      {
        heading: '01 // Not All Churn Is Saveable',
        paragraphs: [
          'A classifier flagging an 88% churn probability looks impressive until you inspect the root cause. Offering a 25% discount to a customer who is moving out of coverage or closing an account involuntarily burns pure margin.',
          'In RetainOps, Phase 1 pairs Random Forest scoring on 7,043 Telco accounts with a structured taxonomy separating 15 Voluntary, 4 Involuntary, and 1 Vague root cause before any agent is allowed to act.',
        ],
      },
      {
        heading: '02 // Deterministic Guardrails Around Probabilistic Agents',
        paragraphs: [
          'Our 3-agent pipeline (Data Retriever -> Strategic Negotiator -> Execution Agent) never sees raw names, emails, or billing numbers—PrivacyGuard vaults PII locally before external inference.',
          'Even better, the Negotiator cannot invent arbitrary discounts: deterministic code enforces per-tier margin caps, a SHA-256 180-day anti-gaming cooldown, a daily circuit breaker, and 80/15/5 HITL routing measured against a 10% randomized holdout.',
        ],
        codeOrMath:
          'raw_log -> PrivacyGuard.redact() -> [Retriever -> Negotiator -> Executor]\n        -> _enforce_guardrail(tier_cap, cooling_180d, circuit_breaker) -> HITL(80/15/5)',
      },
    ],
  },
  {
    slug: 'deterministic-sumo-online-judge',
    title: 'Evaluating Traffic Controllers Fairly with SUMO, Modal & Replay',
    subtitle: 'Engineering notes from leading the HMMC Semifinal Online Judge.',
    date: '2026-09-14',
    readTime: '4 min read',
    tags: ['systems', 'sumo', 'simulation'],
    repoUrl: 'https://github.com/gsthong/traffic-light-control-online-judge',
    repoLabel: 'gsthong/traffic-light-control-online-judge',
    summary:
      'Turning an open-ended traffic signal control modeling problem into a reproducible, cheat-resistant online judge with live browser simulation playback.',
    sections: [
      {
        heading: '01 // Beyond Static Test Cases',
        paragraphs: [
          'Competitive programming judges compare stdout strings. Traffic signal control is closed-loop: every green-phase decision changes queue lengths 30 seconds later. You cannot precompute outputs—you must run the competitor’s Python controller step-by-step inside SUMO via TraCI.',
        ],
      },
      {
        heading: '02 // Isolation, Fallbacks, and Visual Debugging',
        paragraphs: [
          'To keep competition scoring deterministic and responsive, we isolate user code execution inside Modal workers, record waiting time, stops, throughput, queues, and pedestrian delay across 3 difficulty tiers, and gracefully fall back when a submitted controller times out or raises.',
          'Shipping a browser replay viewer made the largest UX difference: contestants could actually watch where their phase logic starved a cross-street rather than staring at a single scalar score.',
        ],
      },
    ],
  },
  {
    slug: 'gjk-epa-to-physical-ai',
    title: 'From GJK/EPA in C++17 to Physical AI Intuition',
    subtitle: 'Why building a 3D rigid-body physics engine from scratch pays off for embodied AI.',
    date: '2026-08-22',
    readTime: '3 min read',
    tags: ['physical-ai', 'cpp17', 'physics-engine'],
    repoUrl: 'https://github.com/gsthong/Simple-Physics-Engine',
    repoLabel: 'gsthong/Simple-Physics-Engine',
    summary:
      'Writing Dynamic AABB Trees, Minkowski-difference GJK/EPA, and Sequential Impulse solvers reveals the exact contact mechanics that Physical AI policies must respect.',
    sections: [
      {
        heading: '01 // Respecting Contact Manifolds',
        paragraphs: [
          'High-level RL and Physical AI pipelines treat simulators as black boxes. Implementing broadphase Dynamic AABB Trees, GJK intersection, EPA penetration normals, and Sequential Impulse solvers with warm starting forces you to confront why stacks jitter, why Baumgarte stabilization trades stiffness for energy drift, and how sensitive contact resolution is to timestep.',
        ],
        codeOrMath:
          'Broadphase (Dynamic AABB Tree) -> Narrowphase (GJK + EPA normal/depth)\n-> Sequential Impulse Solver (Warm Start + Baumgarte Stabilization)',
      },
    ],
  },
];
