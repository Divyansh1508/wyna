# WYNA Frontend - Quick Visual Guide

## 🎨 Color Palette

### Primary Colors

```
Black (Luxury Base)
#1a1a1a

Gold (Premium Accent)
#d4af37

White (Clean Background)
#ffffff
```

### Secondary Colors

```
Dark Gray (Text)
#333333

Light Gray (Secondary Text)
#999999

Border Gray (Subtle Lines)
#f0f0f0
```

---

## 📱 Responsive Breakpoints

```
Mobile XS:  < 480px
Mobile SM:  480px - 600px
Tablet:     600px - 768px
Tablet LG:  768px - 1024px
Desktop:    1024px - 1200px
Desktop XL: > 1200px
```

---

## 🎯 Component Structure

### Navigation

```
┌─────────────────────────────────────────┐
│  WYNA    │  Home  Collections  About  🛒 ❤️ 👤  LOGIN  │
│Authentic│                                            │
│ Sarees  │                                            │
└─────────────────────────────────────────┘
```

### Homepage Sections

```
1. HERO BANNER (Carousel)
   ├─ Images
   └─ Transitions

2. SEARCH BAR
   └─ Search functionality

3. FEATURED COLLECTIONS
   ├─ Category cards
   └─ Hover overlays

4. SHOP BY CATEGORY
   ├─ Category buttons
   └─ Premium styling

5. BEST SELLERS
   ├─ Product grid
   └─ Product cards

6. NEWSLETTER
   ├─ Title
   ├─ Description
   └─ Email subscription

7. FOOTER
   ├─ About section
   ├─ Quick links
   ├─ Customer care
   ├─ Newsletter
   ├─ Social links
   └─ Copyright
```

---

## 🎨 Typography Hierarchy

```
H1 (Page Titles)
├─ Font Size: 42px
├─ Weight: 700
├─ Color: #1a1a1a
└─ Letter Spacing: 0.5px

H2 (Section Titles)
├─ Font Size: 32px
├─ Weight: 700
├─ Color: #1a1a1a
└─ Letter Spacing: 0.5px

H3 (Subsection Titles)
├─ Font Size: 24px
├─ Weight: 600
└─ Color: #1a1a1a

Body Text
├─ Font Size: 14-16px
├─ Weight: 400-500
├─ Color: #666 or #999
└─ Line Height: 1.6

Small Text
├─ Font Size: 12-13px
├─ Weight: 500
└─ Color: #999
```

---

## 🎬 Animation & Transitions

### Hover Effects

```
Smooth Duration: 0.3s
Easing: ease
Transforms:
  - translateY(-8px)    [lift effect]
  - scale(1.05-1.1)     [zoom effect]
  - opacity changes     [fade effect]

Box Shadow:
  Before: 0 2px 8px rgba(0,0,0,0.08)
  After:  0 12px 24px rgba(0,0,0,0.15)
```

### Transitions

```
All Properties: 0.3s ease
Target Elements:
  - Buttons
  - Links
  - Cards
  - Icons
  - Colors
```

---

## 📐 Spacing System

### Padding/Margin Units

```
xs: 4px
sm: 8px
md: 12px
lg: 16px
xl: 20px
2xl: 24px
3xl: 32px
4xl: 40px
5xl: 60px
6xl: 80px
```

### Usage Examples

```
Button Padding: 10px 24px (vertical, horizontal)
Card Padding: 16px
Section Margin: 60px 0
Container Padding: 40px (sides), 60px (top/bottom)
```

---

## 🎯 Interactive Elements

### Buttons

```
Primary Button (Gold)
├─ Background: #d4af37
├─ Text: #1a1a1a
├─ Padding: 10px 24px
├─ Font Weight: 700
├─ Text Transform: uppercase
├─ Letter Spacing: 1px
├─ Hover: bg white, text dark
└─ Transition: 0.3s

Secondary Button (Black)
├─ Background: #1a1a1a
├─ Text: white
├─ Border: 2px solid #1a1a1a
├─ Padding: 10px 24px
├─ Hover: bg white, text dark
└─ Transition: 0.3s

Text Button
├─ Background: transparent
├─ Text: #1a1a1a
├─ Hover: text #d4af37
└─ Transition: 0.3s
```

### Links

```
Default: #1a1a1a
Hover: #d4af37
Active: border-bottom 2px #d4af37
Transition: 0.3s
```

### Icons

```
Size: 20-22px
Color: #1a1a1a
Hover: #d4af37
Transition: 0.3s color
```

---

## 🎪 Product Card Layout

```
┌──────────────────┐
│   ♡ (wishlist)   │  <- Positioned top-right
├──────────────────┤
│                  │
│  [Product Image] │  <- 240px height
│  (Hover overlay) │  <- "View Details" button
│                  │
├──────────────────┤
│ Product Name     │  <- 2 lines max
│ Category         │  <- Gray text
├──────────────────┤
│ ₹Price ★★★★☆ (4) │  <- Bottom section
└──────────────────┘
```

---

## 🏷️ Category Card Layout

```
┌──────────────────┐
│                  │
│ [Category Image] │  <- 280px height
│ (Hover overlay)  │  <- "Shop Now" button
│                  │
├──────────────────┤
│ Category Name    │  <- Centered, large text
└──────────────────┘
```

---

## 📋 Footer Structure

```
┌─────────────────────────────────┐
│ About          Quick Links       │
│ Description    Shop All          │
│                Collections       │
│                                 │
│ Customer Care  Newsletter        │
│ Shipping       Subscribe         │
│ Returns        [Email] [Button]  │
│                                 │
├─────────────────────────────────┤
│ Follow Us    Social Links        │
│ [f] [ig] [tw] [pin]             │
│                                 │
│ © 2025 WYNA | Privacy | Terms   │
└─────────────────────────────────┘
```

---

## 🎨 Shadow Effects

### Subtle Shadow (Cards)

```
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)
```

### Medium Shadow (On Hover)

```
box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1)
```

### Strong Shadow (Premium)

```
box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15)
```

---

## 🌟 Visual Accents

### Gold Elements

```
Background: #d4af37
Text: Color for emphasis
Borders: Bottom borders for active states
Icons: Accent color for highlights
```

### Borders

```
Primary: 1px solid #f0f0f0 (light gray)
Accent: 2px solid #d4af37 (gold)
Heavy: 2px solid #1a1a1a (black)
```

### Overlays

```
Dark Overlay: rgba(0, 0, 0, 0.4-0.7)
Light Overlay: rgba(255, 255, 255, 0.1)
Gradient: linear-gradient(135deg, ...)
```

---

## 📊 Layout Grid

### Homepage Grid

```
Desktop (1200px+):
- Container width: 1200px
- Padding sides: 40px
- Gap between items: 30px
- Columns: 4 per row

Tablet (768px - 1200px):
- Container width: 100%
- Padding sides: 20px
- Gap between items: 20px
- Columns: 2-3 per row

Mobile (< 768px):
- Container width: 100%
- Padding sides: 15px
- Gap between items: 15px
- Columns: 1 per row
```

---

## 🎯 Navigation States

### Desktop Navigation

```
Default:
- Text: #1a1a1a
- Border-bottom: transparent

Hover:
- Text: #d4af37
- Border-bottom: 2px #d4af37

Active:
- Text: #d4af37
- Border-bottom: 2px #d4af37
```

---

## 📱 Mobile Optimization

### Touch Targets

```
Minimum Size: 44px x 44px
Button Height: 48px (mobile)
Input Height: 44px
Icon Size: 22-24px
```

### Mobile Spacing

```
Page Padding: 15px (sides)
Section Gap: 20px-30px
Card Margin: 10px
Font Size: Slightly reduced
```

---

## 🎬 Common Transitions

```
Fast: 0.2s ease
Normal: 0.3s ease
Slow: 0.5s ease

Properties:
- all: For general changes
- transform: For position/scale
- opacity: For fade effects
- color: For color changes
- box-shadow: For shadow changes
```

---

## ✨ Special Effects

### Gradient Background

```
linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)
linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)
```

### Hover Zoom

```
.element:hover {
  transform: scale(1.05);
}
```

### Lift Effect

```
.element:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.15);
}
```

---

## 📚 Font Family

### Primary Font

```
Font: 'Poppins', sans-serif
Usage: All text elements
Weights: 400, 500, 600, 700, 900

Fallbacks: sans-serif
```

---

## 🎨 Color Usage Guide

### Black (#1a1a1a)

- Primary text
- Navigation backgrounds
- Button backgrounds
- Page backgrounds

### Gold (#d4af37)

- Hover states
- Accent elements
- Button backgrounds
- Text emphasis
- Icons
- Borders

### White (#ffffff)

- Background
- Button text (on dark)
- Card backgrounds
- Text emphasis

### Gray (#999999)

- Secondary text
- Placeholder text
- Disabled states
- Borders

---

## 🚀 Performance Tips

1. **Images**: Optimize and compress
2. **CSS**: Use shorthand where possible
3. **Animations**: Use transform/opacity
4. **Fonts**: Use system fonts for better performance
5. **Layouts**: Use flexbox/grid for efficiency

---

**This visual guide provides a quick reference for all design elements, colors, spacing, and animations used in the WYNA website redesign.**

For detailed implementation, refer to the component CSS files!

---
