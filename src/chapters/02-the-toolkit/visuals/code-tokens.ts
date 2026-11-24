/** Syntax roles for code inside the diagrams: keyword, string, number, function, comment, plain. */
export type Role = 'k' | 's' | 'n' | 'f' | 'c' | 'p'
export type Token = string | readonly [text: string, role: Role]

/** Character count of a line — drives the typing animation's step count. */
export const lineLength = (tokens: readonly Token[]) => tokens.reduce((n, t) => n + (typeof t === 'string' ? t : t[0]).length, 0)
