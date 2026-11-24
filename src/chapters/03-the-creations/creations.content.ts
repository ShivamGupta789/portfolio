/**
 * Copy and project data for Chapter 03 — The Creations. Edit words here, never in scene
 * or animation code. Adding a project = adding an entry to `projects`.
 *
 * Accuracy rules
 * - Sources: Shivam's résumé, plus the projects' own source code (inspected 2026-11-24).
 *   Each component's `evidence` names where it was confirmed.
 * - Every component states its basis: implemented · in progress · separate prototype ·
 *   designed · concept. Nothing is promoted beyond what the code shows.
 * - No invented metrics, datasets, results, users or deployments. Missing information
 *   is shown as pending, never filled in.
 * - Illustrations are labelled as such; only `kind: 'output'` media is real project output.
 */

import frame1Avif from '@/assets/images/creations/animatix-frame-1.avif'
import frame1Webp from '@/assets/images/creations/animatix-frame-1.webp'
import frame2Avif from '@/assets/images/creations/animatix-frame-2.avif'
import frame2Webp from '@/assets/images/creations/animatix-frame-2.webp'
import frame3Avif from '@/assets/images/creations/animatix-frame-3.avif'
import frame3Webp from '@/assets/images/creations/animatix-frame-3.webp'
import frame4Avif from '@/assets/images/creations/animatix-frame-4.avif'
import frame4Webp from '@/assets/images/creations/animatix-frame-4.webp'

export type Basis = 'built' | 'in-progress' | 'prototype' | 'designed' | 'concept'
export type Status = 'in-development' | 'prototype' | 'built' | 'pending'
export type Visual = 'agents' | 'frames' | 'metro' | 'url' | 'pending'

export const BASIS_LABEL: Record<Basis, string> = {
  built: 'Implemented',
  'in-progress': 'In progress',
  prototype: 'Separate prototype',
  designed: 'Designed',
  concept: 'Concept',
}

export const STATUS_LABEL: Record<Status, string> = {
  'in-development': 'In development',
  prototype: 'Working prototype',
  built: 'Implemented',
  pending: 'Case study in preparation',
}

export interface Component {
  id: string
  name: string
  role: string
  basis: Basis
  /** Where this was confirmed (file paths or source). */
  evidence?: string
}

export interface StackItem {
  name: string
  /** Set when an item is listed but its use isn't confirmed. */
  note?: string
}

export interface Media {
  kind: 'output' | 'screenshot' | 'illustration'
  avif: string
  webp: string
  alt: string
}

export interface Project {
  id: string
  number: string
  title: string
  alsoKnownAs?: string
  category: string
  status: Status
  statusNote?: string
  tone: 'dark' | 'light'
  visual: Visual
  /** Editorial headline for the scene. */
  heading?: string
  summary?: string
  components?: Component[]
  /** Ordered "how it works" steps (verified). */
  steps?: { name: string; detail: string }[]
  stack?: StackItem[]
  contribution?: string[]
  outcomes?: string[]
  links?: { github?: string; demo?: string }
  media?: { items: Media[]; caption: string }
  /** Caption for an illustrative visual. */
  visualCaption?: string
  /** Project-specific notes shown in small print (sources, caveats). */
  notes?: string[]
  /** A caveat shown right beside a forecasting visual. */
  forecastNote?: string
}

const FRAMES = [
  { avif: frame1Avif, webp: frame1Webp },
  { avif: frame2Avif, webp: frame2Webp },
  { avif: frame3Avif, webp: frame3Webp },
  { avif: frame4Avif, webp: frame4Webp },
] as const

export const projects: Project[] = [
  {
    id: 'agentforge',
    number: '01',
    title: 'AgentForge AI',
    category: 'Agentic research assistant',
    status: 'in-development',
    statusNote: 'Some agents run today; others are still being built or exist only in the design.',
    tone: 'dark',
    visual: 'agents',
    heading: 'A research team, made of agents.',
    summary:
      'An agentic assistant for computer science students — to research technical topics, analyse resources, summarise research papers and generate project implementation roadmaps.',
    components: [
      {
        id: 'planner',
        name: 'Planner',
        role: 'Breaks a request into an execution plan of dependent sub-tasks, tailored to a student or researcher.',
        basis: 'built',
        evidence: 'agents/planner_agent.py · its unit tests passed at the last recorded run',
      },
      {
        id: 'orchestration',
        name: 'Orchestration',
        role: 'A LangGraph state graph: a supervisor routes each ready task to its agent once its dependencies are complete.',
        basis: 'in-progress',
        evidence: 'core/graph.py · end-to-end test not yet passing',
      },
      {
        id: 'state',
        name: 'Shared state',
        role: 'One typed state shared by every agent — the plan, messages and artifacts. Not long-term memory.',
        basis: 'built',
        evidence: 'core/state.py',
      },
      {
        id: 'research',
        name: 'Research agent',
        role: 'Searches arXiv for papers relevant to a task and collects their abstracts.',
        basis: 'built',
        evidence: 'agents/research_agent.py · tools/arxiv_tool.py',
      },
      {
        id: 'rag',
        name: 'Retrieval (RAG) agent',
        role: 'Retrieves the closest chunks from a Qdrant vector store, embedded with BGE-M3. A relevance self-check is drafted but not yet wired in.',
        basis: 'in-progress',
        evidence: 'agents/rag_agent.py · tools/vector_db.py',
      },
      {
        id: 'developer',
        name: 'Development assistant',
        role: 'Generates code for a task, using the context earlier agents produced.',
        basis: 'in-progress',
        evidence: 'agents/developer_agent.py · tests not yet passing',
      },
      {
        id: 'reviewer',
        name: 'Reviewer',
        role: 'Runs generated code and its tests inside a Docker sandbox.',
        basis: 'in-progress',
        evidence: 'agents/reviewer_agent.py · tools/sandbox_runner.py',
      },
      {
        id: 'documentation',
        name: 'Documentation agent',
        role: 'Writes docstrings and README-style documentation for the output.',
        basis: 'built',
        evidence: 'agents/documentation_agent.py',
      },
      {
        id: 'roadmaps',
        name: 'Paper summaries & roadmaps',
        role: 'Summarised research papers and project implementation roadmaps for students.',
        basis: 'designed',
        evidence: 'Project goal — not yet implemented',
      },
    ],
    stack: [
      { name: 'Python' },
      { name: 'LangGraph' },
      { name: 'LangChain' },
      { name: 'Groq-hosted LLM' },
      { name: 'Qdrant' },
      { name: 'BGE-M3 embeddings' },
      { name: 'arXiv API' },
      { name: 'Docker' },
      { name: 'Pytest' },
    ],
    visualCaption: 'Illustrative diagram of the architecture found in the code — filled nodes are implemented, half-filled are in progress, dashed are designed only.',
    notes: [
      'Statuses come from inspecting the source code and its last recorded test results (November 2026) — the tests were not re-run for this page.',
      'The system as a whole does not currently pass its end-to-end test.',
    ],
  },
  {
    id: 'animatix',
    number: '02',
    title: 'Animatix AI',
    category: 'Text-to-animation platform',
    status: 'prototype',
    statusNote: 'Text-to-image works as a prototype. Script and narration exist as separate prototypes — they are not connected. One integrated storytelling pipeline is still a concept.',
    tone: 'light',
    visual: 'frames',
    heading: 'From a sentence to a frame.',
    summary: 'A multimodal AI platform concept that turns text prompts into animated visual stories.',
    components: [
      {
        id: 'image',
        name: 'Image generation',
        role: 'A pretrained Stable Diffusion v1.5 model through Hugging Face diffusers — run in Google Colab, and behind a small Flask app with a gallery.',
        basis: 'built',
        evidence: 'my_sd_app/app.py · Colab',
      },
      {
        id: 'script',
        name: 'Script & dialogue',
        role: 'Drafts dialogue with a local Mistral model (via Ollama) and tags each line’s emotion with a DistilBERT classifier.',
        basis: 'prototype',
        evidence: 'Script/ai-dialogue-emotion',
      },
      {
        id: 'voice',
        name: 'Narration',
        role: 'Text-to-speech experiments with Azure Speech and gTTS.',
        basis: 'prototype',
        evidence: 'Azure-TTS · backend/app.py',
      },
      {
        id: 'pipeline',
        name: 'One storytelling workflow',
        role: 'Joining script, image and voice into a single animated story. Not built — no integration code exists yet.',
        basis: 'concept',
      },
    ],
    stack: [
      { name: 'Python' },
      { name: 'Stable Diffusion v1.5' },
      { name: 'Hugging Face diffusers' },
      { name: 'PyTorch' },
      { name: 'Flask' },
      { name: 'Google Colab' },
      { name: 'FastAPI', note: 'Listed on the résumé but not found in the project’s source files, so it is not shown as implemented. Flask is the verified framework.' },
    ],
    media: {
      caption: 'Real outputs from the project’s Stable Diffusion app, October 2025 — not illustrations. The prompts were not recorded, so none are shown.',
      items: [
        { kind: 'output', ...FRAMES[0], alt: 'Generated image: an astronaut standing before a glowing gateway in an ancient stone temple.' },
        { kind: 'output', ...FRAMES[1], alt: 'Generated image: an astronaut walking down a lit corridor of carved stone columns.' },
        { kind: 'output', ...FRAMES[2], alt: 'Generated image: a lone figure walking toward bright light at the end of a temple passage.' },
        { kind: 'output', ...FRAMES[3], alt: 'Generated image: a figure in a vast violet-lit hall of pillars.' },
      ],
    },
  },
  {
    id: 'smart-metro',
    number: '03',
    title: 'Smart Metro',
    category: 'Intelligent metro management',
    status: 'prototype',
    statusNote: 'An implemented multi-service prototype — a student project, not a production metro system.',
    tone: 'dark',
    visual: 'metro',
    heading: 'Reading a city through its stations.',
    summary:
      'Passenger analytics and route-planning support for a metro system — built as modular services for data processing, forecasting and a live view of the network.',
    components: [
      {
        id: 'data',
        name: 'Data workflows',
        role: 'Modular processing of transport and ridership data.',
        basis: 'built',
        evidence: 'ml/ · pandas, NumPy',
      },
      {
        id: 'forecast',
        name: 'Crowd forecasting',
        role: 'A FastAPI service that serves per-station crowd forecasts from scikit-learn models — Gradient Boosting, Random Forest and an MLP. Weather inputs are currently simulated.',
        basis: 'built',
        evidence: 'ml/main.py · ml/models',
      },
      {
        id: 'backend',
        name: 'Backend',
        role: 'Node.js and Express with SQLite, JWT sign-in with role-based admin access, and live updates over Socket.io.',
        basis: 'built',
        evidence: 'backend/',
      },
      {
        id: 'heatmap',
        name: 'Live heatmap',
        role: 'A map service that renders the network and its load.',
        basis: 'built',
        evidence: 'heatmap/',
      },
      {
        id: 'ticketing',
        name: 'Ticketing',
        role: 'A ticketing interface, built as its own front end.',
        basis: 'built',
        evidence: 'ticketing/',
      },
    ],
    stack: [
      { name: 'Python' },
      { name: 'FastAPI' },
      { name: 'scikit-learn' },
      { name: 'pandas' },
      { name: 'NumPy' },
      { name: 'React' },
      { name: 'Node.js · Express' },
      { name: 'SQLite' },
      { name: 'Socket.io' },
      { name: 'Leaflet' },
    ],
    links: { github: 'https://github.com/ShivamGupta789/SmartMetro' },
    visualCaption: 'Illustrative line and loads — not project data.',
    notes: ['No accuracy or performance figures are shown: none have been independently verified.'],
    forecastNote: 'Forecasts use simulated weather inputs in the current version.',
  },
  {
    id: 'url-classification',
    number: '04',
    title: 'Malicious URL Classification',
    alsoKnownAs: 'URL Detection System',
    category: 'Machine learning · Cybersecurity',
    status: 'built',
    tone: 'light',
    visual: 'url',
    heading: 'Is this link safe?',
    summary: 'Classifies a URL as legitimate or potentially malicious from the words it is made of.',
    steps: [
      { name: 'Tokenise', detail: 'The URL is split into word tokens — runs of two or more letters or digits.' },
      { name: 'Vectorise', detail: 'A TF-IDF vectoriser turns the tokens into a weighted lexical feature vector.' },
      { name: 'Classify', detail: 'Three trained classifiers — Decision Tree, Random Forest and AdaBoost — each make a prediction.' },
      { name: 'Vote', detail: 'A majority of two out of three decides the verdict.' },
      { name: 'Serve', detail: 'A Flask app takes a URL and returns each model’s vote and the final result.' },
    ],
    stack: [{ name: 'Python' }, { name: 'scikit-learn' }, { name: 'Pandas' }, { name: 'Flask' }, { name: 'Docker' }],
    links: { github: 'https://github.com/ShivamGupta789/URL_Detection' },
    visualCaption: 'Illustrative example — a fictional URL with example votes. The pipeline itself matches the project code.',
    notes: [
      'The three models vote together; no single winning classifier is claimed.',
      'Training data, evaluation results and model accuracy are not shown — details pending.',
    ],
  },
  {
    id: 'safaisaathi',
    number: '05',
    title: 'SafaiSaathi',
    category: 'Details pending',
    status: 'pending',
    tone: 'dark',
    visual: 'pending',
  },
]

/** An illustrative URL for the classification walkthrough (a fictional domain). */
export const EXAMPLE_URL = 'http://secure-login.example-bank.com.verify-account.xyz/update'
/** Exactly what the project's TF-IDF token pattern (\b\w\w+\b, lowercased) extracts from it. */
export const EXAMPLE_TOKENS = ['http', 'secure', 'login', 'example', 'bank', 'com', 'verify', 'account', 'xyz', 'update']
export const EXAMPLE_VOTES = [
  { model: 'Decision Tree', vote: 'Fake' },
  { model: 'Random Forest', vote: 'Fake' },
  { model: 'AdaBoost', vote: 'Not fake' },
] as const

const counts = projects.reduce<Record<Status, number>>(
  (acc, p) => ({ ...acc, [p.status]: (acc[p.status] ?? 0) + 1 }),
  { 'in-development': 0, prototype: 0, built: 0, pending: 0 },
)
const two = (n: number) => String(n).padStart(2, '0')

export const creations = {
  opening: {
    epigraph: 'Ideas become real only when they are built.',
    heading: 'From ideas to reality.',
    copy: 'Some of these are finished. Some are still being built. Each is shown as it really is — what works, what is in progress, and what is still only an idea.',
    /** Derived from the data, so it stays true as projects change. */
    countLabel: `${two(projects.length)} projects · ${two(counts['in-development'])} in development · ${two(counts.pending)} in preparation`,
  },
  labels: {
    summary: 'Overview',
    components: 'How it’s built',
    steps: 'How it works',
    stack: 'Technology',
    links: 'Source',
    pending: 'Details pending',
    pendingNote: 'Details for this project will be added soon.',
    githubPending: 'Source link pending',
    evidence: 'Confirmed in',
  },
  collection: {
    heading: 'The collection.',
    copy: 'Every project so far, in order.',
    more: 'More to come…',
    next: 'Next',
  },
} as const
