/** Conventions shared by <Chapter> (aria-labelledby) and <ChapterCard> (the <h2>). */
export const chapterTitleId = (chapterId: string) => `${chapterId}-title`

/**
 * Move keyboard/screen-reader focus to a chapter after a programmatic jump
 * (Skip Intro, "The story begins"). Sections are focusable via tabIndex=-1.
 */
export function focusChapter(chapterId: string) {
  document.getElementById(chapterId)?.focus({ preventScroll: true })
}
