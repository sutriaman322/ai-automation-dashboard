# Frontend Design Instructions

Before editing frontend code:
1. Read DESIGN.md completely.
2. Follow its design principles and visual guidelines.
3. Maintain consistent typography, colors and spacing.
4. Build responsive mobile and desktop layouts.
5. Avoid generic AI-generated layouts.
6. Preserve existing functionality.
7. Inspect and test the final implementation.

## UI/UX Pro Max Design System

Use UIUX-DESIGN-SYSTEM.md as a supplementary design reference.
Keep DESIGN.md as the existing project design authority.

### Design decisions
- Product: AI Automation Dashboard (operational SaaS web app).
- Visual style: restrained Glassmorphism.
- Default theme: Light.
- Primary: #7C3AED.
- Secondary: #A78BFA.
- Accent: #0891B2.
- Background: #FAF5FF.
- Foreground: #1E1B4B.
- Cards: #FFFFFF.
- Borders: #DDD6FE.
- Typography: Space Grotesk for headings and KPIs; DM Sans for body.
- Icons: Lucide React SVG icons, never emoji icons.

### Dashboard layout
- Desktop: persistent sidebar, top bar, responsive content area.
- Mobile: compact top bar and bottom navigation.
- Main pages: Overview, Workflows, Executions, Integrations, Settings.
- Use KPI cards, workflow tables/lists, status indicators and activity feed.
- Do not use a marketing landing-page Hero + CTA layout as the main dashboard.
- Glass effects should be subtle and must not reduce text contrast.

### UX and accessibility
- Minimum text contrast: 4.5:1 for normal text.
- Visible keyboard focus indicators.
- Clear hover, active, disabled and loading states.
- Respect prefers-reduced-motion.
- Responsive checks at 375px, 768px, 1024px and 1440px.
- All interactive controls must have meaningful behavior.
- Preserve existing functionality and all design reference files.
