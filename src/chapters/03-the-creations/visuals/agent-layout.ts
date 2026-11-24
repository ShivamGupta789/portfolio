/** AgentForge graph layout, shared by the visual and its animation. */

/** Node positions (viewBox 560 × 540). The supervisor sits at the centre of the shared state. */
export const NODES: Record<string, { x: number; y: number; short: string }> = {
  planner: { x: 280, y: 62, short: 'Planner' },
  orchestration: { x: 280, y: 270, short: 'Supervisor' },
  research: { x: 84, y: 214, short: 'Research' },
  rag: { x: 122, y: 430, short: 'RAG' },
  developer: { x: 280, y: 490, short: 'Developer' },
  reviewer: { x: 438, y: 430, short: 'Reviewer' },
  documentation: { x: 476, y: 214, short: 'Docs' },
  roadmaps: { x: 476, y: 62, short: 'Roadmaps' },
}
/** Agents the supervisor dispatches to, in a typical dependency order. */
export const DISPATCH = ['research', 'rag', 'developer', 'reviewer', 'documentation'] as const
