// Quiz module — shared quiz helpers.
// Slide 22 (quiz) manages its own questions, scoring, and UI in mount().
export const initQuiz = () => {
  return {
    score: 0,
    total: 0,
  };
};