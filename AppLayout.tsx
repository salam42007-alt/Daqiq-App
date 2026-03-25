packages:
  "framer-motion": "For smooth page transitions and micro-interactions"
  "zustand": "For client-side state management between wizard steps (summary -> quiz -> results)"
  "clsx": "For conditional class joining"
  "tailwind-merge": "For merging tailwind classes safely"
  "canvas-confetti": "For celebration effects on high quiz scores"
  "@types/canvas-confetti": "Types for canvas-confetti"
  "date-fns": "For formatting history dates"

images:
  - path: "artifacts/daqiq-app/public/images/hero-illustration.png"
    description: "3D modern minimalist illustration of floating books, glowing AI nodes, and a graduation cap in a soft bright setting. Primary color accent should be vibrant green (#22c55e). Clean white background, premium tech startup style."
    aspect_ratio: "1:1"

notes:
  - The application requires RTL (Right-to-Left) layout for Arabic text.
  - Since the API lacks GET by ID endpoints for summaries and quizzes, we use Zustand to pass the data between the creation and viewing steps.
  - The design uses a vibrant green primary color to match the "Daqiq" branding request.
