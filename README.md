# ☕ Aromas Café — Website

> A professional, fully-responsive café website built with pure HTML, CSS, and JavaScript.

**Live Demo:** Open `index.html` in any browser  
**Pitch Deck:** Open `pitch.html`

---

## 🏗️ Project Structure

```
aromas-cafe/
├── index.html       # Main website (all sections)
├── style.css        # Complete design system & styles
├── script.js        # Interactions, animations, form handling
├── pitch.html       # Business pitch for the café owner
└── README.md
```

## ✨ Features

- **Sticky navigation** with mobile hamburger menu
- **Animated hero** with floating gradient orbs + grain texture
- **Scroll reveal animations** (IntersectionObserver)
- **Interactive menu** with 4 tabbed categories
- **Animated counters** for business stats
- **Reservation form** with validation + success state
- **Monthly specials** section (easy to update)
- **Photo gallery** with hover overlays
- **Testimonials** section
- **Newsletter signup**
- **Google Maps** integration-ready
- **100% responsive** — mobile, tablet, desktop

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--terracotta` | `#C4622D` | Primary brand color, CTAs |
| `--cream` | `#FDF8F0` | Background |
| `--forest` | `#2D5016` | Accents, success states |
| `--charcoal` | `#1A1208` | Dark sections |
| `--amber` | `#D4850A` | Stars, highlights |

**Fonts:** Playfair Display (headings) + DM Sans (body) + Caveat (accents)

## 🚀 Deployment

**Option 1 — GitHub Pages (Free)**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/aromas-cafe.git
git push -u origin main
# Enable GitHub Pages in repo Settings > Pages
```

**Option 2 — Netlify (Free, drag & drop)**
1. Go to [netlify.com](https://netlify.com)
2. Drag the `aromas-cafe/` folder into the deploy zone
3. Site is live in 30 seconds

**Option 3 — Custom hosting**  
Upload all files to any shared hosting (Hostinger ~₹70/month, GoDaddy, etc.)

## 📋 Customisation Guide

### Update menu items
In `index.html`, find `<!-- COFFEE -->` (or Brunch/Cold/Pastry) and edit the `.menu-card` blocks.

### Change hours
Search for `hours-row` in `index.html` and update the text.

### Add real photos
Replace `.gallery-placeholder` divs with `<img src="your-photo.jpg" alt="..." />` tags.

### Change colors
Edit CSS variables in `style.css` under `:root { }`.

## 🛠️ Tech Stack

- **HTML5** — Semantic markup, accessible structure
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **JavaScript** — Vanilla JS, IntersectionObserver API
- **Fonts** — Google Fonts (Playfair Display, DM Sans)
- **No frameworks** — Zero dependencies, zero monthly fees

## 📊 SEO Checklist

- [x] `<meta name="description">` with local keywords
- [x] Semantic HTML tags (`<header>`, `<nav>`, `<section>`, `<footer>`)
- [x] Location keywords: "Indiranagar", "Bengaluru", "specialty coffee"
- [ ] Add `og:image` meta tag (add your café photo)
- [ ] Submit to Google Search Console after deployment
- [ ] Link from Google Business Profile

---

*Built as a real-world web development project — June 2025*
