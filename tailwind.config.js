/** @type {import('tailwindcss').Config} */
export default {
  // `styles.js` and `tones.js` hold class strings in .js files, so both
  // extensions must be globbed or the shared classes get purged.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#ffffff',
        'canvas-soft': '#fafafa',
        'canvas-soft-2': '#f5f5f5',
        ink: '#171717',
        body: '#4d4d4d',
        // Darkened from #888888 (3.54:1 on white, below the 4.5:1 floor) to
        // 5.33:1 on white and 5.10:1 on canvas-soft.
        mute: '#6b6b6b',
        hairline: '#ebebeb',
        'hairline-strong': '#a1a1a1',
        link: '#0070f3',
        'link-deep': '#0761d1',
        error: '#ee0000',
        'on-primary': '#ffffff',
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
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
        'body-sm': [
          '14px',
          { lineHeight: '20px', letterSpacing: '-0.28px' },
        ],
        'body-md': ['16px', { lineHeight: '24px' }],
        'body-lg': ['18px', { lineHeight: '28px' }],
        'display-sm': [
          '20px',
          { lineHeight: '28px', letterSpacing: '-0.6px' },
        ],
        'display-md': [
          '24px',
          { lineHeight: '32px', letterSpacing: '-0.96px' },
        ],
        'display-lg': [
          '32px',
          { lineHeight: '40px', letterSpacing: '-1.28px' },
        ],
        'display-xl': [
          '48px',
          { lineHeight: '48px', letterSpacing: '-2.4px' },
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
      boxShadow: {
        'level-1': 'inset 0 0 0 1px rgba(0, 0, 0, 0.08)',
        'level-2':
          'inset 0 0 0 1px rgba(0, 0, 0, 0.08), 0px 1px 1px rgba(0, 0, 0, 0.02), 0px 2px 2px rgba(0, 0, 0, 0.04)',
        'level-5':
          'inset 0 0 0 1px rgba(0, 0, 0, 0.08), 0px 1px 1px rgba(0, 0, 0, 0.02), 0px 8px 16px -4px rgba(0, 0, 0, 0.04), 0px 24px 32px -8px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
