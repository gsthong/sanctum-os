export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  venue: string;
  role: string;
  status: 'ACCEPTED' | 'ACTIVE LAB' | 'PRESENTATION';
  collaborators?: string;
  location?: string;
  summary: string;
  repoUrl?: string;
  tags: string[];
}

export interface AwardItem {
  title: string;
  year: number;
  category: string;
  detail: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  detail: string;
}

export interface SkillGroup {
  label: string;
  jpLabel: string;
  items: string[];
}

export const PROFILE = {
  name: 'Vo Hoang Thong',
  handle: 'Hexx',
  host: 'hexx@arch',
  tagline: 'Data Science | AI & Data Engineering | Business Analytics',
  motto: 'I build simulations to explore belief, influence, and emergent behavior.',
  formula: 'observation != truth   |   P(theta | m) proportional to P(m | theta) * P(theta)',
  summary:
    'Data Science undergraduate at UIT (VNU-HCM), iTwin Lab research member, and first author of an ICAART 2027 accepted paper. Focused on Multi-Agent Systems, Physical AI, agentic engineering, and measurable business/analytical outcomes.',
  links: {
    email: 'gsthong869@gmail.com',
    github: 'https://github.com/gsthong',
    linkedin: 'https://www.linkedin.com/in/th%C3%B4ng-v%C3%B5-ho%C3%A0ng-7952a937b/',
  },
  telemetry: [
    { label: 'CGPA', value: '8.63 / 10', status: 'ok' as const },
    { label: 'ICAART 2027', value: 'FIRST AUTHOR', status: 'gold' as const },
    { label: 'LAB', value: 'iTwin Lab, UIT', status: 'neon' as const },
    { label: 'ENGLISH', value: 'IELTS 7.0', status: 'ok' as const },
  ],
  education: [
    {
      institution: 'University of Information Technology, VNU-HCM',
      degree: 'B.Sc. in Data Science',
      period: '2025 - Present',
      detail: 'CGPA: 8.63 / 10',
    },
    {
      institution: 'Le Hong Phong High School for the Gifted',
      degree: 'Mathematics Specialization',
      period: '2022 - 2025',
      detail: 'Foundation in mathematical modeling and algorithmic problem solving.',
    },
  ] satisfies EducationItem[],
  research: [
    {
      id: 'itwin-lab',
      title: 'Intelligent AI Agents & Digital Twin Lab (iTwin Lab)',
      venue: 'UIT, VNU-HCM',
      role: 'Research Member (under Dr. Nguyen Tan Hoang Phuoc)',
      status: 'ACTIVE LAB',
      summary:
        'Active research across Multi-Agent Systems (strategic information manipulation, belief dynamics, adaptive network defenses) and Physical AI (grounded simulation & rigid-body interaction modeling).',
      tags: ['multi-agent', 'physical-ai', 'digital-twin'],
    },
    {
      id: 'icaart-2027',
      title: 'How Many Plausible Voices Can Mislead a Network? Strategic Partial Misinformation in Multi-Agent Systems',
      venue: 'ICAART 2027 (CORE B)',
      role: 'First Author',
      status: 'ACCEPTED',
      collaborators: 'With Pham Minh Tuan',
      summary:
        'Analyzes how epsilon-bounded strategic manipulators degrade collective truth convergence in Bayesian belief-updating networks, characterizing critical manipulation thresholds across graph topologies.',
      repoUrl: 'https://github.com/gsthong/nckh_v3',
      tags: ['bayesian-belief', 'misinformation', 'network-topology'],
    },
    {
      id: 'vanj-2025',
      title: 'Hybrid SEIRD Epidemic Modeling on Heterogeneous Contact and Mobility Networks',
      venue: 'VANJ Conference 2025',
      role: 'Accepted for Presentation',
      status: 'PRESENTATION',
      location: 'Kyoto University, Japan',
      summary:
        'Combines compartmental SEIRD dynamics with heterogeneous contact structures and mobility graphs to capture non-uniform spreading behavior.',
      tags: ['epidemic-modeling', 'networks', 'simulation'],
    },
  ] satisfies ResearchItem[],
  awards: [
    {
      title: 'Fourth Prize, UIT Data Science Challenge — Legal Information Retrieval',
      year: 2026,
      category: 'DATA SCIENCE / NLP',
      detail: '0.9538 private Macro Recall@5 over 8,532 Vietnamese legal documents within a 4B parameter budget.',
    },
    {
      title: 'Second Prize, Hanoi Mathematical Modeling Competition',
      year: 2025,
      category: 'MATHEMATICAL MODELING',
      detail: 'Applied optimization and quantitative modeling under competitive time constraints.',
    },
    {
      title: 'Third Prize, AI Challenge — HCMC Department of Information and Communications',
      year: 2023,
      category: 'ARTIFICIAL INTELLIGENCE',
      detail: 'Municipal-level AI engineering and retrieval challenge.',
    },
    {
      title: 'Third Prize, Mathematical Modeling Competition (VIASM)',
      year: 2023,
      category: 'MATHEMATICAL MODELING',
      detail: 'Vietnam Institute for Advanced Study in Mathematics national modeling track.',
    },
  ] satisfies AwardItem[],
  leadership: [
    {
      role: 'Mentor — High School Division',
      organization: 'Hanoi Mathematical Modeling Competition',
      period: '2026',
      detail: 'Mentored the championship-winning team in the high school division.',
    },
    {
      role: 'Academic & External Relations Member',
      organization: 'Hanoi Mathematical Modeling',
      period: 'Jan 2026 - Present',
      detail: 'Develop academic problem sets, technical materials, and external competition partnerships.',
    },
  ] satisfies LeadershipItem[],
  skills: [
    {
      label: 'Programming & Data',
      jpLabel: '基礎',
      items: ['Python', 'C++17', 'TypeScript', 'NumPy', 'Pandas', 'scikit-learn', 'Data Preprocessing', 'EDA'],
    },
    {
      label: 'AI & Engineering',
      jpLabel: '構築',
      items: ['Agentic AI', 'Multi-Agent Systems', 'Machine Learning', 'NLP / LLMs', 'LoRA', 'FastAPI', 'React', 'Supabase', 'Modal', 'Git', 'Linux', 'Testing'],
    },
    {
      label: 'Business & Math',
      jpLabel: '数理',
      items: ['KPI Analysis', 'Customer Segmentation', 'ROI / NRR', 'Optimization', 'Probability & Statistics', 'Mathematical Modeling', 'IELTS 7.0'],
    },
  ] satisfies SkillGroup[],
};
