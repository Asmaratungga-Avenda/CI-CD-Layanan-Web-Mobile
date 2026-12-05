---
name: requirements
description: Key functional and non-functional requirements from PRD
metadata:
  type: reference
---

FR-01..FR-15: navigation, fullscreen, keyboard shortcuts, progress, TOC, responsive scaling, pipeline sim, code demo, copy code, workflow sim, rollback sim, quiz, modal/popover, help shortcuts, reduced motion.
Tech: HTML5, CSS3, Vanilla JS only. No React/Vue/Angular/Next/Bootstrap/Tailwind/jQuery.
Architecture: modular, separated concerns, CSS variables, semantic HTML, minimal globals, proper event listener management.
Background: separate layer from content, CSS-configurable (--slide-background-image etc.).
Accessibility: keyboard accessible, focus indicators, contrast, semantic HTML, reduced motion support.
Performance: transform+opacity transitions, no layout thrashing, no excess DOM.