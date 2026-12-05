// Pipeline module — shared pipeline state helpers.
// Slide 06 (pipeline-e2e) manages its own simulation internally in mount().
// This module is imported by app.js so the import graph stays intact.
export const initPipeline = () => {
  // No global pipeline state needed; each slide owns its simulation.
  return {
    status: "idle",
    stages: [],
  };
};