// Code-demo module — shared code demo helpers.
// Slide 07 (push-lint-test) manages its own copy-to-clipboard in mount().
export const initCodeDemo = () => {
  return {
    copy: async (text) => {
      await navigator.clipboard.writeText(text);
    },
  };
};