# Fönstergiganten - Clean Construction Color Palette

## Core Brand Colors (90% of usage)

### Primary – Charcoal Black
- **HEX**: `#1F1F1F`
- **Usage**: Primary text, headers, navigation, buttons
- **Rationale**: Communicates engineering, seriousness, and permanence

### Secondary – Soft Concrete Grey
- **HEX**: `#E6E6E6`
- **Usage**: Sections, cards, borders, background alternation
- **Rationale**: Reflects construction materials & modern architecture

### Background – Pure White
- **HEX**: `#FFFFFF`
- **Usage**: Main backgrounds, whitespace
- **Rationale**: Ensures clarity, light, and product focus (very important for windows)

## Single Accent (Use Sparingly)

### Steel Grey
- **HEX**: `#9B9B9B`
- **Usage**: Icons, dividers, subtle hover states, secondary text
- **Rationale**: Professional & safe accent color

### Optional: Muted Sand (Warm Accent)
- **HEX**: `#CFC6B8`
- **Usage**: Highlights, section separators (optional)
- **Rationale**: Adds minimal Nordic warmth if needed

## Design Principles

**No blues. No greens. No reds.**
This keeps the brand credible and mature.

### How This Looks in Practice

- **Header & logo**: Charcoal on white
- **Navigation**: Minimal black text, thin dividers
- **Buttons**: Black background, white text (no gradients, no rounded corners)
- **Sections**: White → light grey → white rhythm
- **Product focus**: Let photography do the talking

## Final Palette Summary

```
Primary:        #1F1F1F  ████████  Charcoal Black
Background:     #FFFFFF  ████████  Pure White
Secondary:      #E6E6E6  ████████  Soft Concrete Grey
Accent:         #9B9B9B  ████████  Steel Grey
Optional:       #CFC6B8  ████████  Muted Sand
```

## CSS Variabler

```css
:root {
    /* Core Brand Colors (90% of usage) */
    --primary: #1F1F1F;              /* Charcoal Black */
    --secondary: #E6E6E6;            /* Soft Concrete Grey */
    --bg: #FFFFFF;                   /* Pure White */
    
    /* Single Accent (Use Sparingly) */
    --accent: #9B9B9B;               /* Steel Grey */
    --accent-warm: #CFC6B8;          /* Muted Sand - Optional */
    
    /* Derived Colors */
    --text: var(--primary);
    --text-light: var(--accent);
    --bg-light: var(--secondary);
    --border: var(--secondary);
}
```

## Användning

### Primary (#1F1F1F)
- All text och rubriker
- Navigation länkar
- Knappar (bakgrund med vit text)
- Footer bakgrund
- Logo

### Secondary (#E6E6E6)
- Alternerande sektioner
- Kort-bakgrunder
- Borders och linjer
- Delare

### Accent (#9B9B9B)
- Ikoner
- Sekundär text
- Hover-states
- Subtila UI-element

### Background (#FFFFFF)
- Huvudsaklig bakgrund
- Whitespace
- Kort-bakgrunder (primära)
- Modaler

## Design Guidelines

1. **Buttons**: Always black background (#1F1F1F) with white text
2. **No rounded corners**: Use `border-radius: 0` for sharp, architectural feel
3. **No gradients**: Solid colors only
4. **Minimal shadows**: Subtle shadows only, no heavy effects
5. **Let images shine**: White/grey backgrounds let product photography stand out
6. **Thin borders**: Use 1px borders in secondary grey
7. **Typography**: Bold, clean fonts in charcoal black

## Färgkontraster

Alla färger följer WCAG AA-standarder:
- Charcoal på vit: ✅ Kontrast 16.8:1 (Excellent)
- Vit på charcoal: ✅ Kontrast 16.8:1 (Excellent)
- Steel Grey på vit: ✅ Kontrast 3.0:1 (AA Large Text)
