// Older question rows encode generation failure in their localized title.
// Recognize every deployed spelling so a failed job cannot poll forever.
export function quizGenerationFailed(title: unknown) {
  return typeof title === 'string' && new Set([
    '出題失敗，請重新派送', '出题失败，请重新发送',
    'Question generation failed. Please try again.',
    'Question generation failed. Please send it again.',
    '問題を生成できませんでした。もう一度配信してください。',
  ]).has(title)
}

const pendingTitles = new Set(['出題中，請稍候', '出题中，请稍候', 'Preparing questions…', '問題を準備中…'])

export function quizPublicationState(question: { title: string | null; created_at: string }, hasQuiz: boolean, now = Date.now()) {
  if (quizGenerationFailed(question.title)) return 'failed'
  // The title changes after the items and answer keys have both been saved.
  if (hasQuiz && !pendingTitles.has(question.title ?? '')) return 'ready'
  // A worker killed mid-generation cannot write a failure to the question.
  return now - Date.parse(question.created_at) >= 90_000 ? 'failed' : 'pending'
}
