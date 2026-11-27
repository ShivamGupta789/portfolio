/**
 * Copy and facts for Chapter 04 — The Journey (a simple editorial timeline). Edit words here, never in scene code.
 *
 * Accuracy rule: only facts Shivam has verified (Stage 06 brief; cross-checked with
 * ~/Desktop/Shivam_Gupta.pdf). No metrics, no start dates, no graduation month, no issuer
 * for the Machine Learning Specialisation. Scene order is thematic, not a timeline.
 */

/** Scene number, e.g. "02". */
const code = (frame: number) => String(frame).padStart(2, '0')

export const journey = {
  /** Every scene, in running order (the opening's contents list). */
  frames: [
    { code: code(1), name: 'The Opening' },
    { code: code(2), name: 'The Beginning' },
    { code: code(3), name: 'The First Experience' },
    { code: code(4), name: 'The Practice' },
    { code: code(5), name: 'The Milestones' },
  ],

  opening: {
    code: code(1),
    epigraph: 'Growth is rarely a straight line.',
    statement: 'Every journey leaves a mark.',
    sheetLabel: 'In this chapter',
  },

  beginning: {
    code: code(2),
    name: 'The Beginning',
    headline: 'Where curiosity found direction.',
    institution: 'Xavier Institute of Engineering',
    location: 'Mahim, Mumbai',
    degree: 'B.Tech in Computer Science and Engineering',
    cgpa: { label: 'CGPA', value: '9.40', scale: '10', spoken: '9.40 out of 10' },
    graduation: { label: 'Expected graduation', value: '2027' },
  },

  experience: {
    code: code(3),
    name: 'The First Experience',
    headline: 'The first step beyond the classroom.',
    organisation: 'Coding Club India',
    role: 'Data Analytics & Web Developer Intern',
    period: { start: { label: 'July', dateTime: '2024-07' }, end: { label: 'September 2024', dateTime: '2024-09' } },
    responsibilitiesLabel: 'Responsibilities',
    responsibilities: [
      { title: 'Interfaces', text: 'Developed responsive interfaces using HTML, CSS, JavaScript, and Bootstrap.' },
      { title: 'Dashboards', text: 'Built dashboards and visualizations using Pandas and Matplotlib.' },
      { title: 'APIs & SQL', text: 'Worked with REST APIs and SQL queries.' },
      { title: 'Iteration', text: 'Contributed to testing and iterative usability improvements.' },
    ],
  },

  practice: {
    code: code(4),
    name: 'The Practice',
    headline: 'Progress is built one problem at a time.',
    /** Confirmed by Shivam (2026-11-25). Single source for the display and the spoken form. */
    count: { display: '150+', spoken: 'More than 150' },
    countLabel: 'algorithmic problems solved',
    platformsLabel: 'Across',
    platforms: ['LeetCode', 'CodeChef', 'HackerRank', 'SPOJ'],
  },

  milestones: {
    code: code(5),
    name: 'The Milestones',
    headline: 'Learning that keeps moving.',
    kind: 'Certification',
    /** No issuer is listed where none is verified. */
    certifications: [
      { name: 'Machine Learning Specialisation', issuer: undefined },
      { name: 'Python for Data Science', issuer: 'Coding Club India' },
    ],
    next: 'Next',
  },


} as const
