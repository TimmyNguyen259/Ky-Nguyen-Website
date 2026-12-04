// Builds catalogue. Spec §9 structure.
// Solace and Voice-Lab removed 04/12 at Ky's request — do not re-add.

export type BuildStatus = 'shipped' | 'internal' | 'in-progress';

export type Build = {
  slug: string;
  name: string;
  tagline: string;
  status: BuildStatus;
  pain: string;
  hypothesis: string;
  stack: readonly string[];
};

// Page copy for /builds — existing approved lines, moved here unchanged.
export const buildsPage = {
  label: 'Builds',
  title: 'AI tools I build myself.',
  description:
    'The SSC · HRBP · COE operating model — a system built around real people-work pain.',
  intro:
    'The systems below exist because a repeat problem was cheaper to design around than to keep patching. Each one starts with the pain, names a hypothesis, and shows the working version.',
  rows: {
    pain: 'The pain',
    hypothesis: 'The system hypothesis',
    stack: 'Stack & evidence',
  },
  // One sentence per line, as the book sets its closing thoughts.
  framing: ['The tool is an expression.', 'The judgment behind it is the work.'],
} as const;

export const buildStatusLabel: Record<BuildStatus, string> = {
  shipped: 'Shipped',
  internal: 'Internal',
  'in-progress': 'In progress',
};

export const builds: readonly Build[] = [
  {
    slug: 'ssc-hrbp-coe',
    name: 'SSC · HRBP · COE model',
    tagline: 'An operating-model design for clear scope, ownership and handoffs across the employee lifecycle.',
    status: 'internal',
    pain: 'When a repeat problem lives across three teams and no team owns it, every solution is temporary. Handoffs become the failure surface.',
    hypothesis: 'Decision rights, not org charts, are the artifact worth designing. When people know where a decision belongs, the process becomes a system.',
    stack: ['Operating-model design', 'RACI', 'Decision rights'],
  },
];
