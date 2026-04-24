# Design Brief — Todo List

## Summary
Refined minimalist todo manager. Teal primary accent, neutral greys, light backgrounds. Soft 12px corners, clear typography hierarchy, subtle depth through cards and shadows. Mobile-first responsive design. Focus on simplicity and task clarity.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | 0.52 0.15 184 | 0.68 0.12 184 | Teal accent for CTAs, active states |
| Secondary | 0.92 0 0 | 0.22 0 0 | Muted backgrounds, disabled states |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Delete action, warnings |
| Foreground | 0.2 0 0 | 0.92 0 0 | Body text, primary readability |
| Background | 0.98 0 0 | 0.13 0 0 | Page background, empty space |
| Card | 1.0 0 0 | 0.16 0 0 | Elevated surfaces, todo items |
| Border | 0.88 0 0 | 0.26 0 0 | Dividers, subtle separations |

## Typography
Display: Plus Jakarta Sans 600–700, headlines and app title. Body: Nunito 400, todo text and descriptions. Mono: System monospace for any code/timestamps.

## Zones
**Header**: Titled section with `bg-card`, `border-b`, 24px vertical padding. App identity and status. **Input Form**: `bg-card` with `border`, 16px padding, rounded 12px. Text field and teal primary button. Clear CTA hierarchy. **Todo List**: Items in `bg-card`, `border-b` between rows, hover-lift subtle shadow. Checkbox, text, delete button. **Empty State**: Centered, muted text, `bg-background`, 64px vertical whitespace.

## Spacing & Rhythm
24px container padding (mobile 16px). 16px gap between list items. 12px internal padding in cards. 8px button padding. Generous vertical whitespace (32px) between major sections.

## Patterns
**Button**: Primary (teal bg, white text, 12px radius) for Add action. Secondary/destructive (muted bg/red text) for delete. **Checkbox**: Native input, styled to primary color. **Input**: Subtle border, light background, focus ring in primary. **Hover**: Lift effect on todos (shadow-md), subtle scale on buttons (1.02x).

## Motion
`transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` on interactive elements. No animations — focus on responsive interactivity and smooth state changes.

## Constraints
No decorative gradients or effects. Favor clarity over visual noise. Monochromatic + single accent. One typeface family per use case. Subtle shadows only (no glow).

## Signature Detail
Clear empty state messaging with generous whitespace. Smooth checkbox interactions. Hover lift on todo items. Soft but decisive teal accent for all CTAs.
