/** Site-wide copy. Portfolio content (projects, bio…) will live alongside this file. */
export const site = {
  title: 'Beyond the Scroll',
  tagline: 'A Story in Motion',
  /**
   * Verified profile links — single source of truth. Every destination is a hyperlink in
   * Shivam's résumé (~/Desktop/Shivam_Gupta.pdf); approved for publication 2026-11-26.
   * The email link is labelled "Gmail" and opens Gmail's web compose window (a bare mailto:
   * does nothing on machines with no mail app set up). No phone number, no résumé file.
   */
  links: [
    {
      id: 'email',
      label: 'Gmail',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=shivamgupta190406@gmail.com',
      external: true,
      description: 'Email Shivam in Gmail',
    },
    { id: 'github', label: 'GitHub', href: 'https://github.com/ShivamGupta789', external: true, description: 'Shivam on GitHub' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivam-gupta-986297294', external: true, description: 'Shivam on LinkedIn' },
    { id: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/coderlala/', external: true, description: 'Shivam on LeetCode' },
  ],
} as const
