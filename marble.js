const nav = document.querySelector("#marble");
const ball = document.querySelector("#marbleBall");
const tabs = [...document.querySelectorAll(".marble-tab")];
const title = document.querySelector("#pageTitle");
const eyebrow = document.querySelector("#eyebrow");
const subtitle = document.querySelector("#pageSubtitle");
const content = document.querySelector("#screenContent");

const pages = {
  home: {
    title: "Home", eyebrow: "YOUR SPACE", subtitle: "Everything in one place",
    html: `<section class="greeting panel"><div class="sun-icon">✳</div><div><strong>Good morning, Maya</strong><small>2 tasks due today</small></div></section><section class="list-panel panel"><div class="list-row"><span>Weekly review</span><small>10:30</small></div><div class="list-row"><span>Design sync moved</span><small>Thu</small></div></section>`
  },
  search: {
    title: "Search", eyebrow: "DISCOVER", subtitle: "Find anything fast",
    html: `<section class="search-panel panel"><div class="search-symbol">⌕</div><div><strong>Places, people, tags</strong><small>Press / to start typing</small></div></section><section class="list-panel panel"><div class="list-row"><span>Recent: tab bar</span><small>2d</small></div><div class="list-row"><span>Recent: code input</span><small>5d</small></div></section>`
  },
  library: {
    title: "Library", eyebrow: "YOUR COLLECTION", subtitle: "Your saved pieces",
    html: `<section class="library-item panel"><div class="library-icon">▤</div><div><strong>Field Notes, Vol. 3</strong><small>Page 42 of 118 · resume</small></div></section><section class="list-panel panel"><div class="list-row"><span>Reading list</span><small>12</small></div><div class="list-row"><span>Favourites</span><small>8</small></div></section>`
  },
  alerts: {
    title: "Alerts", eyebrow: "UPDATES", subtitle: "Nothing slips by",
    html: `<section class="list-panel panel"><div class="list-row"><span>✦ &nbsp; Weekly review starts soon</span><small>Now</small></div><div class="list-row"><span>↗ &nbsp; Design sync was updated</span><small>1h</small></div><div class="list-row"><span>♡ &nbsp; New item saved to Library</span><small>Yesterday</small></div></section>`
  },
  you: {
    title: "You", eyebrow: "PROFILE & PREFERENCES", subtitle: "Settings and the account",
    html: `<section class="profile-panel panel"><div class="avatar">MA</div><div><strong>Maya Archer</strong><small>maya@northwind.studio</small></div></section><section class="list-panel panel"><div class="list-row"><span>Notifications</span><small>On</small></div><div class="list-row"><span>Appearance</span><small>Auto</small></div></section>`
  }
};

function tune(index) {
  const pitch = (nav.clientWidth - 10) / tabs.length;
  const target = pitch * index;
  ball.style.transform = `translateX(${target}px)`;
  ball.style.filter = "brightness(1.12)";
  window.setTimeout(() => { ball.style.filter = ""; }, 280);
}

function selectTab(tab, index) {
  tabs.forEach((item, i) => {
    const selected = i === index;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
  });
  const page = pages[tab.dataset.page];
  title.textContent = page.title;
  eyebrow.textContent = page.eyebrow;
  subtitle.textContent = page.subtitle;
  content.innerHTML = page.html;
  content.style.animation = "none";
  void content.offsetWidth;
  content.style.animation = "";
  tune(index);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab, index));
});

window.addEventListener("resize", () => {
  const activeIndex = tabs.findIndex(tab => tab.classList.contains("is-active"));
  tune(Math.max(0, activeIndex));
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    selectTab(tabs[1], 1);
  }
});

window.addEventListener("load", () => tune(0));
