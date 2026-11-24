/**
 * Copy for Chapter 02 — The Toolkit. Edit words here, never in scene/animation code.
 *
 * Accuracy rule: the inventory below is exactly the set Shivam confirmed — do not add
 * tools without his approval. `kind` keeps each item honestly classified (a language
 * is not a library; a discipline is not a framework). There are no proficiency scores.
 */

export interface Tool {
  /** Stable key — also links an entry to its counterpart in the scene's visual. */
  id: string
  name: string
  /** Spoken/visible expansion shown after the name, e.g. "RAG". */
  abbreviation?: string
  /** What kind of thing it is (shown as metadata). */
  kind: string
  description: string
}

export interface ToolGroup {
  id: 'languages' | 'builders' | 'intelligence' | 'data'
  number: string
  title: string
  /** The scene's emotional theme, shown as metadata. */
  theme: string
  heading: string
  copy: string
  tools: readonly Tool[]
}

const languages: ToolGroup = {
  id: 'languages',
  number: '01',
  title: 'The Languages',
  theme: 'Foundation',
  heading: 'The language of logic.',
  copy: 'Before an idea becomes an application, it needs a language to take shape.',
  tools: [
    { id: 'python', name: 'Python', kind: 'Programming language', description: 'Flexible programming for applications, automation, and data work.' },
    { id: 'cpp', name: 'C++', kind: 'Programming language', description: 'Programming with a focus on structure, control, and performance.' },
    { id: 'sql', name: 'SQL', kind: 'Query language', description: 'Querying and working with structured data.' },
    { id: 'html-css', name: 'HTML/CSS', kind: 'Web technologies', description: 'Structuring and styling experiences for the web.' },
  ],
}

const builders: ToolGroup = {
  id: 'builders',
  number: '02',
  title: 'The Builders',
  theme: 'Construction',
  heading: 'From lines of code to living systems.',
  copy: 'A good idea needs structure. A working product needs the pieces to communicate.',
  tools: [
    { id: 'react', name: 'React', kind: 'Frontend library', description: 'Building component-based user interfaces.' },
    { id: 'fastapi', name: 'FastAPI', kind: 'Backend framework', description: 'Creating APIs and backend services.' },
    { id: 'mysql', name: 'MySQL', kind: 'Relational database', description: 'Managing relational data.' },
    { id: 'git', name: 'Git/GitHub', kind: 'Version control · Hosting platform', description: 'Tracking changes and collaborating on code.' },
  ],
}

const intelligence: ToolGroup = {
  id: 'intelligence',
  number: '03',
  title: 'The Intelligence',
  theme: 'Exploration',
  heading: 'Making systems more intelligent.',
  copy: 'What if systems could learn from data, recognize patterns, and find the information that matters?',
  tools: [
    { id: 'ai', name: 'Artificial Intelligence', kind: 'Discipline', description: 'Exploring systems designed to perform tasks associated with human intelligence.' },
    { id: 'ml', name: 'Machine Learning', kind: 'Discipline', description: 'Learning patterns from data to make predictions or decisions.' },
    {
      id: 'rag',
      name: 'Retrieval-Augmented Generation',
      abbreviation: 'RAG',
      kind: 'Architecture pattern',
      description: 'Connecting language models with retrieved external information to ground their responses.',
    },
  ],
}

const data: ToolGroup = {
  id: 'data',
  number: '04',
  title: 'The Data',
  theme: 'Understanding',
  heading: 'Finding meaning in the numbers.',
  copy: 'Data is more than numbers. It is a collection of patterns waiting to be understood.',
  tools: [
    { id: 'analytics', name: 'Data Analytics', kind: 'Discipline', description: 'Exploring data to discover patterns and useful insights.' },
    { id: 'pandas', name: 'Pandas', kind: 'Python library', description: 'Working with structured data through DataFrames and data operations.' },
    { id: 'numpy', name: 'NumPy', kind: 'Python library', description: 'Numerical computing with arrays and mathematical operations.' },
  ],
}

const groups = [languages, builders, intelligence, data] as const

/** Derived, so the opening label stays true if the inventory changes. */
const toolCount = groups.reduce((sum, group) => sum + group.tools.length, 0)

export const toolkit = {
  groups,

  opening: {
    theme: 'Possibility',
    /** Sits beneath the chapter title. */
    epigraph: 'Every idea needs the right tools to become reality.',
    heading: 'Every creator has a toolkit.',
    copy: 'Ideas are everywhere. But turning them into something real takes the right tools, curiosity, and a willingness to experiment.',
    /** An editorial framing line — not a proficiency score. */
    countLabel: `${toolCount} tools & ideas. One continuous journey.`,
  },

  languages,

  builders: {
    ...builders,
    /** Role of each builder in the illustrative architecture (keyed by tool id). */
    roles: {
      react: 'User interface',
      fastapi: 'API / Backend',
      mysql: 'Data',
      git: 'Version control & collaboration',
    } as Record<string, string>,
    caption: 'An illustrative architecture — how the layers relate, not a single project.',
  },

  intelligence,

  /**
   * Scene 04's RAG demonstration — an illustrative customer-support example. Not a live
   * vector database, AI service or real customer account; similarity scores are
   * illustrative measures of semantic closeness, not probabilities.
   */
  ragDemo: {
    label: 'RAG in action',
    note: 'An illustrative example — not a live vector database, AI service or real customer account.',
    questionLabel: 'User question',
    question:
      'I purchased an annual subscription 12 days ago. I haven’t used the service much. Can I get a refund, and how will I receive it?',
    stages: {
      retrieve: {
        number: '01',
        title: 'Retrieve',
        copy: 'The question is embedded and compared with document chunks in a vector database. Retrieval surfaces candidate information — not guaranteed truth.',
      },
      contextualize: {
        number: '02',
        title: 'Contextualize',
        copy: 'The three most relevant chunks are assembled into a structured prompt. The model only sees what is placed in its context.',
      },
      generate: {
        number: '03',
        title: 'Generate',
        copy: 'The model writes a response from the supplied context, and is instructed not to go beyond it.',
      },
      ground: {
        number: '04',
        title: 'Ground',
        copy: 'Every claim carries a citation, so it can be traced back to the document it came from.',
      },
    },
    scoreLabel: 'Similarity',
    scoreNote: 'Illustrative similarity scores — semantic closeness to the question, not probability or confidence.',
    /** How many top-ranked chunks go into the prompt. */
    contextSize: 3,
    excludedNote: 'Lower relevance · excluded from context',
    chunks: [
      {
        ref: 1,
        file: 'refund-policy.pdf',
        location: 'Page 4 · Refund eligibility',
        score: 0.94,
        text: 'Customers may request a refund within 30 calendar days of the original purchase date.',
      },
      {
        ref: 2,
        file: 'billing-faq.md',
        location: 'Section · Refund processing',
        score: 0.91,
        text: 'Approved refunds are credited to the original payment method. Processing may take 5–10 business days.',
      },
      {
        ref: 3,
        file: 'subscription-terms.pdf',
        location: 'Page 8 · Annual subscriptions',
        score: 0.87,
        text: 'Annual subscription cancellations stop future renewals. Cancellation alone does not guarantee a refund.',
      },
      {
        ref: 4,
        file: 'account-help.md',
        location: 'Section · Account management',
        score: 0.62,
        text: 'Users can manage subscription settings from the account dashboard.',
      },
    ],
    promptLabel: 'Context window',
    prompt: {
      system:
        'You are a customer support assistant. Answer using only the supplied context. Do not invent policies or guarantees. If information is missing, say so. Cite supporting sources using their reference numbers.',
      context: [
        'Refund requests are accepted within 30 calendar days of purchase.',
        'Approved refunds go to the original payment method and take 5–10 business days to process.',
        'Cancelling an annual subscription stops future renewals but does not automatically guarantee a refund.',
      ],
    },
    answerLabel: 'Generated answer',
    /** Paragraphs as segments; `cite` places a citation marker right after the segment. */
    answer: [
      [
        { text: 'Based on the available policy, you appear to be within the 30-day refund request window, since your purchase was 12 days ago', cite: 1 },
        { text: '.' },
      ],
      [
        { text: 'If your refund is approved, it will be credited to your original payment method, typically within 5–10 business days', cite: 2 },
        { text: '.' },
      ],
      [
        { text: 'Note that cancelling your subscription alone does not guarantee a refund', cite: 3 },
        { text: '. You should submit a refund request to the support team for confirmation.' },
      ],
    ],
    sourcesLabel: 'Sources',
    sources: [
      { ref: 1, label: 'refund-policy.pdf · Page 4', claim: 'Within the 30-day refund request window' },
      { ref: 2, label: 'billing-faq.md · Refund processing', claim: 'Credited to the original payment method in 5–10 business days' },
      { ref: 3, label: 'subscription-terms.pdf · Page 8', claim: 'Cancelling alone does not guarantee a refund' },
    ],
  },

  data,

  connection: {
    theme: 'Creation',
    heading: 'Tools are only the beginning.',
    copy: 'The real magic happens when the right tools meet the right idea.',
    workflow: ['Idea', 'Code', 'Build', 'Analyze', 'Connect', 'Create'],
    statement: ['A toolkit is not the finished story.', 'It’s where creation begins.'],
    next: 'Next',
  },
} as const
