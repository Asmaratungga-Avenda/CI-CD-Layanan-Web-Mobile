// Rollback module — shared rollback helpers.
// Slide 20 (failure-scenario) manages its own rollback simulation in mount().
export const initRollback = () => {
  return {
    version: "V1",
    history: ["V1"],
  };
};