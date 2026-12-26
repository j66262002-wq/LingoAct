// Add a revision when an installed project needs changing. List the functions
// affected by shared helpers too, so a project can skip desktop-only releases.
export const backendRevisions = [
  { revision: 1, functions: ['presenter-action', 'participant-action'], schema: false, features: ['拍照描述', '自訂測驗'] },
]

export const backendStatusSlug = 'backend-update-status'
export const backendRevision = backendRevisions.at(-1)?.revision ?? 0

export function backendUpdatePlan(installed: number) {
  const pending = backendRevisions.filter((entry) => entry.revision > installed)
  return {
    functions: [...new Set(pending.flatMap((entry) => entry.functions))],
    schema: pending.some((entry) => entry.schema),
    features: [...new Set(pending.flatMap((entry) => entry.features))],
  }
}
