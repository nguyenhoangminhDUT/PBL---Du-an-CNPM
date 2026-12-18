// The chapter and practice sets reuse questions from the full bank.
const fullId = 'eae9ec15-ba84-44bc-b234-4353b361a3c1'
const focusId = 'e1000000-0000-4000-9000-000000000104'
const efId = 'b1a62718-83b1-45eb-8565-5a955d00779d'
const order = [fullId, focusId, efId]
const quizId = quiz => quiz._id || quiz.id
const rank = quiz => {
  const index = order.indexOf(quizId(quiz))
  return index < 0 ? order.length : index
}

export const compareDotnetQuizzes = (a, b) => rank(a) - rank(b)
export const quizSize = quiz => Number(quiz?.questionCount ?? quiz?.questions?.length ?? 0)

export function dotnetSummary(quizzes) {
  const full = quizzes.find(q => quizId(q) === fullId)
  const focus = quizzes.find(q => quizId(q) === focusId)
  const ef = quizzes.find(q => quizId(q) === efId)
  return { full, focus, ef, count: quizSize(full) }
}
