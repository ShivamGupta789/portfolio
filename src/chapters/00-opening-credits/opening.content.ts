/** Copy for Chapter 00 — The Opening Credits. Edit words here, not in the scene markup. */
export const opening = {
  name: { first: 'Shivam', last: 'Gupta' },
  presenting: 'Presenting',
  /** Rendered as: Writing [CLEAN CODE] and [compelling verse]. — code set in Manrope, verse in italic serif. */
  statement: { lead: 'Writing', code: 'clean code', join: 'and', verse: 'compelling verse' },
  tagline: { body: 'Beyond the code, there is a', emphasis: 'story.' },
  themes: ['Build', 'Create', 'Express'] as const,
  roles: 'A developer. A creator. A storyteller.',
  invitation: 'The story begins',
  hint: {
    pointer: { primary: 'Move to discover', secondary: 'Click, scroll or press Enter' },
    touch: { primary: 'Tap to begin', secondary: 'or scroll' },
    reduced: { primary: 'Scroll to begin', secondary: 'or select the light' },
  },
} as const
