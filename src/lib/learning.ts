export type ProgressableLesson = { id: string }

export function getCourseCompletion(
  lessons: ProgressableLesson[],
  completedLessonIds: string[],
) {
  const completedIds = new Set(completedLessonIds)
  const completedCount = lessons.filter((lesson) => completedIds.has(lesson.id)).length
  const nextLesson = lessons.find((lesson) => !completedIds.has(lesson.id)) ?? null
  const total = lessons.length

  return {
    completedCount,
    total,
    nextLesson,
    percent: total ? Math.round((completedCount / total) * 100) : 0,
    isComplete: total > 0 && completedCount === total,
  }
}

export function getPrerequisiteGuidance(level: string, category: string) {
  if (level === 'beginner') return 'No prior experience is required.'
  if (level === 'all-levels') return 'No required prerequisites. Adapt the exercises to your experience.'
  return `Some experience with ${category.toLowerCase()} is helpful; previous Academy courses are not required.`
}
