@tailwind base;
@tailwind components;
@tailwind utilities;

/* ============================================================
   MEETING PREP OS — GLOBAL STYLES
   Design System: Slate & Obsidian
   ============================================================ */

@layer base {
  :root {
    --bg-primary:    #0B0F1A;
    --bg-secondary:  #141926;
    --bg-card:       #1E2740;
    --bg-elevated:   #263050;
    --accent:        #2E6BE6;
    --accent-hover:  #4080F5;
    --text-primary:  #FFFFFF;
    --text-secondary:#C8D8F0;
    --text-tertiary: #8899BB;
    --border:        #1E2740;
    --border-subtle: #2E3A55;
  }

  * {
    box-sizing: border-box;
    border-color: theme('colors.border.DEFAULT');
  }

  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply bg-bg-primary text-text-primary font-sans;
    font-size: 14px;
    line-height: 1.6;
    min-height: 100vh;
  }

  h1, h2, h3 {
    @apply font-serif;
    font-weight: 400;
    letter-spacing: -0.01em;
  }

  h4, h5, h6 {
    @apply font-sans font-semibold;
    letter-spacing: 0.01em;
  }

  input, select, textarea {
    @apply bg-bg-secondary border border-border-subtle text-text-primary font-sans;
    font-size: 14px;
  }

  input:focus, select:focus, textarea:focus {
    @apply outline-none border-accent;
  }

  ::selection {
    background: rgba(46, 107, 230, 0.3);
    color: white;
  }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #2E3A55; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #3D5080; }
}

@layer components {

  /* ── SECTION LABEL ── */
  .section-label {
    @apply text-2xs font-bold uppercase tracking-widest text-text-tertiary;
  }

  /* ── CARD ── */
  .card {
    @apply bg-bg-card border border-border rounded-md;
  }

  .card-elevated {
    @apply bg-bg-elevated border border-border-subtle rounded-md shadow-elevated;
  }

  /* ── CARE PHASE BADGES ── */
  .badge-connect    { @apply bg-teal-900/40 text-teal-300 border border-teal-700/40; }
  .badge-assess     { @apply bg-amber-900/40 text-amber-300 border border-amber-700/40; }
  .badge-recommend  { @apply bg-blue-900/40 text-blue-300 border border-blue-700/40; }
  .badge-empower    { @apply bg-green-900/40 text-green-300 border border-green-700/40; }

  /* ── DECISION BOXES ── */
  .dbox-go      { @apply bg-success-light/10 border-l-4 border-success-text text-success-text; }
  .dbox-caution { @apply bg-warning-light/10 border-l-4 border-warning-text text-warning-text; }
  .dbox-stop    { @apply bg-danger-light/10  border-l-4 border-danger-text  text-danger-text; }
  .dbox-info    { @apply bg-info-light/10    border-l-4 border-info-text    text-info-text; }

  /* ── STEP INDICATOR ── */
  .step-dot {
    @apply w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all;
  }
  .step-dot-active    { @apply bg-accent border-accent text-white; }
  .step-dot-complete  { @apply bg-accent/20 border-accent text-accent; }
  .step-dot-inactive  { @apply bg-bg-card border-border-subtle text-text-tertiary; }

  /* ── FORM ELEMENTS ── */
  .field-label {
    @apply block text-2xs font-bold uppercase tracking-widest text-text-tertiary mb-1.5;
  }

  .field-input {
    @apply w-full px-3 py-2.5 bg-bg-secondary border border-border-subtle rounded
           text-text-primary text-base placeholder-text-tertiary
           focus:outline-none focus:border-accent focus:bg-bg-card
           transition-colors duration-150;
  }

  .field-select {
    @apply w-full px-3 py-2.5 bg-bg-secondary border border-border-subtle rounded
           text-text-primary text-base
           focus:outline-none focus:border-accent
           transition-colors duration-150 cursor-pointer;
  }

  .field-hint {
    @apply text-xs text-text-tertiary mt-1;
  }

  /* ── BUTTONS ── */
  .btn-primary {
    @apply inline-flex items-center gap-2 px-5 py-2.5
           bg-accent hover:bg-accent-hover
           text-white text-xs font-bold uppercase tracking-widest
           rounded transition-all duration-150
           disabled:opacity-50 disabled:cursor-not-allowed;
  }

  .btn-secondary {
    @apply inline-flex items-center gap-2 px-5 py-2.5
           bg-transparent border border-border-subtle hover:border-accent
           text-text-secondary hover:text-text-primary
           text-xs font-bold uppercase tracking-widest
           rounded transition-all duration-150;
  }

  .btn-ghost {
    @apply inline-flex items-center gap-2 px-4 py-2
           bg-transparent hover:bg-bg-elevated
           text-text-tertiary hover:text-text-primary
           text-xs font-semibold
           rounded transition-all duration-150;
  }

  .btn-danger {
    @apply inline-flex items-center gap-2 px-4 py-2
           bg-danger-DEFAULT/20 hover:bg-danger-DEFAULT/30 border border-danger-DEFAULT/40
           text-danger-text text-xs font-bold uppercase tracking-widest
           rounded transition-all duration-150;
  }

  /* ── VALIDATION CHIP ── */
  .validation-chip {
    @apply inline-flex items-center gap-1.5 px-2.5 py-1
           bg-warning-DEFAULT/20 border border-warning-DEFAULT/40
           text-warning-text text-xs font-semibold rounded;
  }

  /* ── PRINT STYLES ── */
  @media print {
    body { background: white !important; color: black !important; }
    .no-print { display: none !important; }
    .card { border: 1px solid #ddd !important; background: white !important; }
    .print-break { page-break-before: always; }
  }
}

@layer utilities {
  .text-gradient-blue {
    background: linear-gradient(135deg, #60A5FA, #2E6BE6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .border-glow {
    box-shadow: 0 0 0 1px rgba(46, 107, 230, 0.3),
                0 0 20px rgba(46, 107, 230, 0.1);
  }

  .glass {
    backdrop-filter: blur(12px);
    background: rgba(20, 25, 38, 0.8);
  }
}
