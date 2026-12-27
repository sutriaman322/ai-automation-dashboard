╔═════════════════════════════════════════════════════════════════════════════════════════╗
║  TARGET: AI Automation Dashboard - RECOMMENDED DESIGN SYSTEM                            ║
╚═════════════════════════════════════════════════════════════════════════════════════════╝
┌─────────────────────────────────────────────────────────────────────────────────────────┐
├─── PATTERN ──────────────────────────────────────────────────────────────────────────────┤
│  Name: Hero + Features + CTA                                                            │
│     Conversion: Deep CTA placement. For CTA label text, verify at least 4.5:1 against the button fill; use 7:1 only when the product explicitly targets AAA normal-text contrast. Keep focus and component boundaries independently visible. Disable hero parallax under reduced motion and render its static final state.│
│     CTA: Hero (sticky) + Bottom                                                         │
│     Sections:                                                                           │
│       1. Hero with headline/image                                                       │
│       2. Value prop                                                                     │
│       3. Key features (3-5)                                                             │
│       4. CTA section                                                                    │
│       5. Footer                                                                         │
├─── STYLE ────────────────────────────────────────────────────────────────────────────────┤
│  Name: Glassmorphism                                                                    │
│     Mode Support: Light supported  Dark supported                                       │
│     Keywords: Frosted glass, transparent, blurred background, layered, vibrant          │
│     background, light source, depth, multi-layer                                        │
│     Best For: Modern SaaS, financial dashboards, high-end corporate, lifestyle apps,    │
│     modal overlays, navigation                                                          │
│     Performance: cost:low|drivers:none | Accessibility: risk:conditional|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion│
├─── COLORS ───────────────────────────────────────────────────────────────────────────────┤
│     [38;2;37;99;235m██[0m Primary:       #2563EB    (--color-primary)                                      │
│     [38;2;255;255;255m██[0m On Primary:    #FFFFFF    (--color-on-primary)                                   │
│     [38;2;59;130;246m██[0m Secondary:     #3B82F6    (--color-secondary)                                    │
│     [38;2;0;0;0m██[0m On Secondary:  #000000    (--color-on-secondary)                                 │
│     [38;2;234;88;12m██[0m Accent/CTA:    #EA580C    (--color-accent)                                       │
│     [38;2;0;0;0m██[0m On Accent/CTA: #000000    (--color-on-accent)                                    │
│     [38;2;248;250;252m██[0m Background:    #F8FAFC    (--color-background)                                   │
│     [38;2;30;41;59m██[0m Foreground:    #1E293B    (--color-foreground)                                   │
│     [38;2;255;255;255m██[0m Card:          #FFFFFF    (--color-card)                                         │
│     [38;2;30;41;59m██[0m Card Foreground: #1E293B    (--color-card-foreground)                            │
│     [38;2;233;239;248m██[0m Muted:         #E9EFF8    (--color-muted)                                        │
│     [38;2;71;85;105m██[0m Muted Foreground: #475569    (--color-muted-foreground)                          │
│     [38;2;226;232;240m██[0m Border:        #E2E8F0    (--color-border)                                       │
│     [38;2;220;38;38m██[0m Destructive:   #DC2626    (--color-destructive)                                  │
│     [38;2;255;255;255m██[0m On Destructive: #FFFFFF    (--color-on-destructive)                              │
│     [38;2;37;99;235m██[0m Ring:          #2563EB    (--color-ring)                                         │
│     Notes: Trust blue + orange CTA contrast [Accent adjusted from #F97316]              │
├─── TYPOGRAPHY ───────────────────────────────────────────────────────────────────────────┤
│  Plus Jakarta Sans / Plus Jakarta Sans                                                  │
│     Mood: friendly, modern, saas, clean, approachable, professional                     │
│     Best For: SaaS products, web apps, dashboards, B2B, productivity tools              │
│     Google Fonts: https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap│
│     CSS Import: @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+San...│
├─── KEY EFFECTS ──────────────────────────────────────────────────────────────────────────┤
│     Backdrop blur (10-20px), subtle border (1px solid rgba white 0.2), light            │
│     reflection, Z-depth                                                                 │
├─── AVOID ────────────────────────────────────────────────────────────────────────────────┤
│     Excessive animation + Dark mode by default                                          │
├─── PRE-DELIVERY CHECKLIST ───────────────────────────────────────────────────────────────┤
│     [ ] No emojis as icons (use SVG: Heroicons/Lucide)                                  │
│     [ ] cursor-pointer on all clickable elements                                        │
│     [ ] Hover states with smooth transitions (150-300ms)                                │
│     [ ] Light mode: text contrast 4.5:1 minimum                                         │
│     [ ] Focus states visible for keyboard nav                                           │
│     [ ] prefers-reduced-motion respected                                                │
│     [ ] Responsive: 375px, 768px, 1024px, 1440px                                        │
└─────────────────────────────────────────────────────────────────────────────────────────┘
