# 🍅 Pomodoro Focus Timer

A beautiful, pastel-themed Pomodoro productivity timer built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies.

![Preview](preview.png)

---

## ✨ Features

- **3 Timer Modes** — Pomodoro (25 min), Short Break (5 min), Long Break (15 min)
- **Animated SVG ring** — smooth countdown progress indicator
- **Pastel colour themes** — each mode has its own soft colour scheme (rose, mint, lavender)
- **Session tracker** — track up to 4 completed Pomodoro sessions with animated dots
- **Animated blob background** — soft, calming pastel gradient blobs
- **Pause & Resume** — full control over your timer
- **Skip button** — jump ahead when needed
- **Completion overlay** — celebratory pop-up at the end of each session
- **Web Audio bell** — synthesised bell sound on completion (no audio files required)
- **Keyboard shortcuts** — power-user friendly
- **Responsive** — works great on mobile and desktop
- **Tips** — helpful Pomodoro technique tips shown each session

---

## 🚀 Getting Started

No build tools. No npm. Just open the file.

```bash
# Clone the repo
git clone https://github.com/your-username/pomodoro-app.git

# Open in your browser
cd pomodoro-app
open index.html
```

Or simply double-click `index.html` — it runs directly in your browser.

---

## 🗂 File Structure

```
pomodoro-app/
├── index.html   ← App structure & layout
├── style.css    ← Pastel UI design & animations
├── app.js       ← Timer logic, state, events
└── README.md    ← You're reading it!
```

---

## ⌨️ Keyboard Shortcuts

| Key       | Action        |
|-----------|---------------|
| `Space`   | Start / Pause |
| `R`       | Reset timer   |
| `Escape`  | Close overlay |

---

## 🍅 The Pomodoro Technique

The Pomodoro Technique, developed by Francesco Cirillo in the late 1980s, breaks work into focused intervals (traditionally 25 minutes) separated by short breaks. The approach:

1. Choose a task to work on
2. Set the timer for 25 minutes — focus fully
3. Take a 5-minute short break
4. After 4 Pomodoros, take a longer 15–30 minute break
5. Repeat!

This rhythm trains your brain to focus and prevents burnout.

---

## 🎨 Design

- **Fonts**: DM Serif Display (headings) + DM Sans (body) via Google Fonts
- **Palette**: Soft pastels — peach `#f9c5ab`, rose `#f2a7b3`, lavender `#c9b8f0`, mint `#a8dfd4`
- **No external audio files** — bell sound is synthesised using the Web Audio API
- **CSS custom properties** drive per-mode theming with smooth transitions

---

## 🛠 Customisation

### Change timer durations
In `index.html`, update the `data-minutes` attribute on each tab:

```html
<button class="tab active" data-mode="pomodoro" data-minutes="25">Pomodoro</button>
<button class="tab" data-mode="short" data-minutes="5">Short Break</button>
<button class="tab" data-mode="long" data-minutes="15">Long Break</button>
```

### Change colours
In `style.css`, edit the CSS variables in `:root`:

```css
:root {
  --peach: #f9c5ab;
  --rose: #f2a7b3;
  --lavender: #c9b8f0;
  --mint: #a8dfd4;
  /* ... */
}
```

---

## 📱 Browser Support

Works in all modern browsers — Chrome, Firefox, Safari, Edge.

---

## 📄 License

MIT — free to use, modify, and share.

---

Made with 🍅 and focus.
