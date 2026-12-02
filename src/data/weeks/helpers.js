export function createQuestion(id, prompt, options, correctIndex, explanation) {
  return { id, prompt, options, correctIndex, explanation };
}

export function createMission({
  id,
  week,
  daySlot,
  campaignId,
  moduleId,
  title,
  description,
  type = "main",
  xpCategory,
  learningObjective,
  theoryContent,
  references,
  practicalActivity,
  exercise,
  completionCriterion,
  estimatedMinutes,
  skillIds,
  prereqMissionIds = [],
  quiz = [],
  reflectionPrompt,
  requiresEvidence = true,
}) {
  return {
    id,
    week,
    daySlot,
    campaignId,
    moduleId,
    title,
    description,
    type,
    xpCategory:
      xpCategory ??
      (type === "practice"
        ? "practice"
        : type === "review"
          ? "review"
          : type === "secondary"
            ? "paper"
            : "reading"),
    learningObjective,
    theoryContent,
    references,
    practicalActivity,
    exercise,
    completionCriterion,
    estimatedMinutes,
    skillIds,
    prereqMissionIds,
    assessment: {
      quiz,
      reflectionPrompt:
        reflectionPrompt ??
        "Explique com suas próprias palavras o conceito central desta missão e como ele se conecta ao controle inteligente em O-RAN.",
      requiresEvidence,
    },
  };
}
