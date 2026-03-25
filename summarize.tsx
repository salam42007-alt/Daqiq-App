@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Tajawal:wght@500;700;800;900&display=swap');
@import "tailwindcss";

@theme inline {
  --font-sans: 'Cairo', sans-serif;
  --font-display: 'Tajawal', sans-serif;

  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-success: hsl(var(--success));
  --color-success-foreground: hsl(var(--success-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));

  --radius-xl: 1.5rem;
  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 2px);
  --radius-sm: calc(var(--radius) - 4px);
}

:root {
  /* Vibrant Green Theme - Light */
  --background: 210 33% 98%; /* Very light gray/blue */
  --foreground: 222 47% 11%;
  
  --card: 0 0% 100%;
  --card-foreground: 222 47% 11%;
  
  --popover: 0 0% 100%;
  --popover-foreground: 222 47% 11%;
  
  /* The core Daqiq Green */
  --primary: 142 76% 45%; 
  --primary-foreground: 0 0% 100%;
  
  --secondary: 142 20% 92%;
  --secondary-foreground: 142 76% 25%;
  
  --muted: 210 20% 94%;
  --muted-foreground: 215 16% 47%;
  
  --accent: 142 76% 45%;
  --accent-foreground: 0 0% 100%;
  
  --destructive: 0 84% 60%;
  --destructive-foreground: 210 40% 98%;

  --success: 142 76% 45%;
  --success-foreground: 0 0% 100%;
  
  --border: 214 32% 91%;
  --input: 214 32% 91%;
  --ring: 142 76% 45%;
  
  --radius: 1rem;
}

.dark {
  --background: 222 47% 11%;
  --foreground: 210 40% 98%;
  
  --card: 222 47% 13%;
  --card-foreground: 210 40% 98%;
  
  --popover: 222 47% 13%;
  --popover-foreground: 210 40% 98%;
  
  --primary: 142 70% 50%;
  --primary-foreground: 222 47% 11%;
  
  --secondary: 217 32% 17%;
  --secondary-foreground: 210 40% 98%;
  
  --muted: 217 32% 17%;
  --muted-foreground: 215 20% 65%;
  
  --accent: 142 70% 50%;
  --accent-foreground: 222 47% 11%;
  
  --destructive: 0 62% 30%;
  --destructive-foreground: 210 40% 98%;

  --success: 142 70% 40%;
  --success-foreground: 210 40% 98%;
  
  --border: 217 32% 17%;
  --input: 217 32% 17%;
  --ring: 142 70% 50%;
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground antialiased;
    direction: rtl; /* Enforce RTL for Arabic */
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-display);
    @apply font-bold tracking-tight;
  }
}

/* Custom Scrollbar for a cleaner look */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  @apply bg-muted-foreground/30 rounded-full;
}
::-webkit-scrollbar-thumb:hover {
  @apply bg-muted-foreground/50;
}

/* Utilities for formatting */
.prose-custom p {
  @apply mb-4 leading-relaxed text-foreground/90;
}
.prose-custom ul {
  @apply mb-4 ms-6 list-disc marker:text-primary;
}
.prose-custom li {
  @apply mb-2 ps-2;
}
.prose-custom table {
  @apply w-full mb-4 text-sm text-start rounded-lg overflow-hidden border border-border;
}
.prose-custom th {
  @apply bg-muted px-4 py-3 font-semibold text-foreground border-b border-border text-start;
}
.prose-custom td {
  @apply px-4 py-3 border-b border-border last:border-0 text-foreground/80;
}
