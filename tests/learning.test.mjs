import assert from 'node:assert/strict'
import test from 'node:test'
import { getCourseCompletion, getPrerequisiteGuidance } from '../src/lib/learning.ts'

test('course completion counts only lesson IDs in the current course', () => {
  const lessons = [{ id: 'one' }, { id: 'two' }, { id: 'three' }]
  const progress = getCourseCompletion(lessons, ['one', 'one', 'removed'])

  assert.equal(progress.completedCount, 1)
  assert.equal(progress.total, 3)
  assert.equal(progress.percent, 33)
  assert.deepEqual(progress.nextLesson, { id: 'two' })
  assert.equal(progress.isComplete, false)
})

test('a course is complete only when every current lesson is complete', () => {
  const lessons = [{ id: 'one' }, { id: 'two' }]

  assert.equal(getCourseCompletion(lessons, ['one', 'two']).isComplete, true)
  assert.equal(getCourseCompletion([], ['one', 'two']).isComplete, false)
})

test('prerequisite guidance matches each level without inventing required courses', () => {
  assert.equal(getPrerequisiteGuidance('beginner', 'Illustration'), 'No prior experience is required.')
  assert.match(getPrerequisiteGuidance('intermediate', 'Illustration & drawing'), /Some experience with illustration & drawing is helpful/)
  assert.match(getPrerequisiteGuidance('intermediate', 'Illustration'), /previous Academy courses are not required/)
  assert.match(getPrerequisiteGuidance('all-levels', 'Illustration'), /No required prerequisites/)
})
