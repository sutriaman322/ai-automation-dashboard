/** @type {import('tailwindcss').Config} */
export default {
  // Theme values are CSS custom properties defined in src/index.css, so the
  // whole palette can swap between light and dark without a second class per
  // token. `<alpha-value>` keeps opacity modifiers (bg-canvas/90,
  // bg-canvas/85, bg-scrim/60) working.
  darkMode: 'class',
  // `styles.js` and `tones.js` hold class strings in .js files, so both
  // extensions must be globbed or the shared classes get purged.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        'canvas-soft': 'rgb(var(--canvas-soft) / <alpha-value>)',
        'canvas-soft-2': 'rgb(var(--canvas-soft-2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        body: 'rgb(var(--body) / <alpha-value>)',
        mute: 'rgb(var(--mute) / <alpha-value>)',
        hairline: 'rgb(var(--hairline) / <alpha-value>)',
        'hairline-strong': 'rgb(var(--hairline-strong) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        // Violet as foreground text — legible on both themes, unlike --primary
        // which is tuned for white label text on a violet fill.
        'primary-text': 'rgb(var(--primary-text) / <alpha-value>)',
        secondary: 'rgb(var(--secondary) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        ring: 'rgb(var(--ring) / <alpha-value>)',
        link: 'rgb(var(--link) / <alpha-value>)',
        'link-deep': 'rgb(var(--link-deep) / <alpha-value>)',
        error: 'rgb(var(--error) / <alpha-value>)',
        'on-primary': 'rgb(var(--on-primary) / <alpha-value>)',
        'on-accent': 'rgb(var(--on-accent) / <alpha-value>)',
        scrim: 'rgb(var(--scrim) / <alpha-value>)',
        success: 'rgb(var(--success) / <alpha-value>)',
        'success-soft': 'rgb(var(--success-soft) / <alpha-value>)',
        warning: 'rgb(var(--warning) / <alpha-value>)',
        'warning-soft': 'rgb(var(--warning-soft) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        'danger-soft': 'rgb(var(--danger-soft) / <alpha-value>)',
        info: 'rgb(var(--info) / <alpha-value>)',
        'info-soft': 'rgb(var(--info-soft) / <alpha-value>)',
      },
      fontFamily: {
        // Space Grotesk — headings and KPI figures, per DESIGN-INSTRUCTIONS.md.
        // It is a wide geometric face, so display sizes carry light negative
        // tracking rather than the aggressive values a narrower sans would need.
        display: [
          '"Space Grotesk"',
          '"DM Sans"',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
        // DM Sans — body copy. This is the default face for everything that is
        // not a heading or a technical label.
        sans: [
          '"DM Sans"',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
        // Technical layer only: run ids, durations, eyebrows.
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      fontSize: {
        caption: ['12px', { lineHeight: '16px' }],
        'body-sm': ['14px', { lineHeight: '20px' }],
        'body-md': ['16px', { lineHeight: '24px' }],
        'body-lg': ['18px', { lineHeight: '28px' }],
        'display-sm': [
          '20px',
          { lineHeight: '28px', letterSpacing: '-0.3px' },
        ],
        'display-md': [
          '24px',
          { lineHeight: '32px', letterSpacing: '-0.4px' },
        ],
        'display-lg': [
          '32px',
          { lineHeight: '40px', letterSpacing: '-0.6px' },
        ],
        'display-xl': [
          '48px',
          { lineHeight: '52px', letterSpacing: '-1px' },
        ],
      },
      spacing: {
        xxs: '4px',
        xs: '8px',
        sm: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        pill: '100px',
        'pill-sm': '64px',
      },
      backdropBlur: {
        // `subtle` is the content-surface tier: enough to soften the edge where
        // the page's light sources pass beneath a card, not enough to read as
        // frost. `sm`/`md` sit inside the 10–20px range UIUX-DESIGN-SYSTEM.md
        // specifies and are reserved for floating overlays.
        subtle: '4px',
        sm: '10px',
        md: '16px',
      },
      boxShadow: {
        'level-1': 'inset 0 0 0 1px var(--shadow-ring)',
        'level-2':
          'inset 0 0 0 1px var(--shadow-ring), 0px 1px 1px var(--shadow-1), 0px 2px 2px var(--shadow-2)',
        'level-5':
          'inset 0 0 0 1px var(--shadow-ring), 0px 1px 1px var(--shadow-1), 0px 8px 16px -4px var(--shadow-2), 0px 24px 32px -8px var(--shadow-3)',
      },
    },
  },
  plugins: [],
}
