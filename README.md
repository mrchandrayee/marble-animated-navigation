# MARBLE — Animated Bottom Navigation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/marble-animated-navigation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 5.7-second screen recording.

## Video observations

The video presents a dark personal dashboard prototype named **MARBLE**. The visible UI cycles through:

- Home — greeting card and two upcoming tasks.
- You — profile details, notification preference and appearance setting.
- Search — search prompt and recent searches.
- Library — saved reading item, reading list and favourites.

A five-item floating bottom navigation contains Home, Search, Library, Alerts and You. A glowing gold marble-like indicator slides between tabs and illuminates the selected item.

## Readable code fragments

The video code panels visibly show:

### HTML
```html
<div class="marble" aria-label="Main">
  <button class="marble-tab"
    type="button"
    aria-selected="true"
    data-value="home">
    <svg class="marble-icon">
    <span class="marble-label">
```

### CSS
```css
.marble-ball {
  position: absolute;
  width: var(--marble-ball);
  height: var(--marble-ball);
  will-change: transform;
}
.marble-tab[data-lit]::before {
  opacity: 1;
}
```

### JavaScript
```js
const LIFT = 4;
function tune() {
  const px = Math.abs(b.target - b.x), d = px / pitch;
  b.k = STIFF / (1 + .4 * Math.max(0, d - 1));
  b.dir = Math.sign(b.target - b.x) || 1;
}
```

The original animation engine's full code is not visible. This project implements the same moving marble effect with a lightweight CSS transition and JavaScript positioning.

## Implemented features

- Five interactive navigation tabs.
- Animated gold marble indicator.
- Dynamic page headings and content.
- Home, Search, Library, Alerts and You screens.
- Responsive layout.
- Keyboard shortcut `/` to jump to Search.
- Accessible selected-state attributes.
- Reduced-motion support.
- No external dependencies or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
marble-animated-navigation/
├── index.html
├── marble.css
├── marble.js
└── README.md
```

## Accuracy note

The readable snippets above are transcribed from the video frames. The full source was not shown, so the rest of the project is a functional reconstruction of the visible UI and behavior rather than a verbatim copy of the original repository.
