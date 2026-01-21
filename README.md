# Spotify Web Player Clone

A front-end clone of the Spotify Web Player home screen, built with HTML, CSS, and vanilla JavaScript.  
It recreates the familiar Spotify layout with a fixed header, sidebar library, scrollable content sections, and a sticky bottom music player bar.

---

## Live Demo

https://spotify-viraljain.netlify.app/

---

##  Features

- Spotify-like layout with header, sidebar, main content, and bottom player.
- Fixed header and music player that stay visible while scrolling.
- Responsive card sections:
  - Recently Played
  - Trending Songs
  - Popular Artists (circular images)
  - Popular Albums & Singles
  - Popular Radio
  - Featured Charts
- Responsive Layout for different Screen Sizes.
- Interactive top search bar with Font Awesome icons.
- Library area with “Create playlist” and “Browse podcasts” call-to-action boxes.
- Custom scrollbars for main content and horizontal card rows.
- Functional progress and volume sliders:
  - Styled using CSS variables and custom track/thumb design.
  - JS updates `--progress-level` and `--volume-level` in real time.
- Footer with Company, Communities, Useful Links, and Spotify Plans sections.
- Credits section: `© 2025 Spotify AB` and `Made by Viral Jain`.

##  Tech Stack

- **HTML5** – Structure and layout.
- **CSS3** – Flexbox-based layout, gradients, custom scrollbars, hover effects.
- **JavaScript (Vanilla)** – Slider value syncing and CSS variable updates.
- **Fonts & Icons**
  - Google Fonts: Montserrat.
  - Font Awesome icons for header, controls, and actions.

## 📂 Project Structure
```
.
├── index.html # Main page markup
├── style.css # All layout and component styling
├── script.js # Slider logic & future player logic
└── assets/ # Images and icons (cards, artists, albums, controls, logo
```
##  Screens / Sections

- Header with Spotify logo, Home button, Search bar, notification & friends icons, user avatar.
- Sidebar “Your Library” with CTAs and legal/privacy links.
- Multiple horizontally scrollable card rows for songs, artists, albums, radio, and charts.
- Sticky bottom music player with:
  - Album art and track info
  - Playback controls
  - Progress bar with current/total time labels
  - Volume control and extra player icons.

##  Getting Started

1. **Clone the repo**
```
git clone https://github.com/ViralJain758/Spotify.git
cd Spotify
```

2. **Open in browser**

- Simply open `index.html` in your browser, or
- Use a live server extension (VS Code) for auto-reload.

No build tools or backend are required.

##  Customization

- Replace images in the `assets/` folder with your own covers, artists, and icons.
- Update text content (titles, subtitles, footer links) directly in `index.html`.
- Adjust colors, gradients, and sizes in `style.css` (e.g., music player height, card widths).
- Extend `script.js` to:
- Hook up a real `<audio>` element.
- Sync play/pause with the progress bar and time labels.
- Change track when clicking on cards.

##  Disclaimer

This project is for **educational and personal portfolio** purposes only.  
It is **not** affiliated with Spotify AB. All trademarks and brand names belong to their respective owners.
