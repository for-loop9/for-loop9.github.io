// Builds the page from js/data.js. You shouldn't need to edit this to add content.
(() => {
  const $ = id => document.getElementById(id);

  // el("p", {class: "meta"}, "text") creates an element. Text is never read as HTML.
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) node.setAttribute(key, value);
    node.append(...children.filter(Boolean));
    return node;
  };

  // Adds a star icon and count, then updates the count from GitHub.
  function showStars(meta, p) {
    const count = el("span", {}, String(p.stars ?? ""));
    const badge = el("span", { class: "stars", title: "GitHub stars" });
    badge.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 .9l2.1 4.5 4.9.6-3.6 3.4.9 4.9L8 11.9l-4.3 2.4.9-4.9L1 6l4.9-.6z"/></svg>';
    badge.append(count, el("span", { class: "sr-only" }, " GitHub stars"));
    badge.hidden = p.stars == null;
    meta.append(badge);
    fetch("https://api.github.com/repos/" + p.repo)
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        count.textContent = data.stargazers_count.toLocaleString();
        badge.hidden = false;
      })
      .catch(() => {}); // keep the number from data.js
  }

  $("name").textContent = SITE.name;
  $("intro").textContent = SITE.intro;
  $("github").href = SITE.github;
  $("email").href = "mailto:" + SITE.email;

  for (const p of SITE.projects) {
    const img = el("img", { src: p.image, alt: p.alt, width: 800, height: 500 });
    if (p.phoneCrop) img.style.setProperty("--phone-crop", p.phoneCrop);
    const meta = el("p", { class: "meta" }, p.tech);
    if (p.repo) showStars(meta, p);
    $("project-list").append(
      el("article", { class: "card" }, img,
        el("div", {},
          el("h3", {}, el("a", { href: p.link }, p.title)),
          el("p", {}, p.description),
          meta)));
  }

  for (const r of SITE.research) {
    $("research-list").append(
      el("article", { class: "item" },
        el("div", {}, el("p", { class: "meta" }, r.status)),
        el("div", {},
          el("h3", {}, r.title),
          r.authors && el("p", { class: "meta" }, r.authors),
          r.link && el("p", { class: "more" }, el("a", { href: r.link }, r.linkText || "Read more")))));
  }

  const rows = (id, list) => {
    for (const [left, right] of list)
      $(id).append(el("tr", {}, el("td", {}, left), el("td", {}, right)));
  };
  $("teaching-title").textContent = SITE.teachingTitle;
  rows("teaching-list", SITE.teaching);
  rows("background-list", SITE.background);

  $("contact-text").append(
    "I'm based in " + SITE.location + ". Email ",
    el("a", { href: "mailto:" + SITE.email }, SITE.email),
    " or find my code on ",
    el("a", { href: SITE.github }, "GitHub"), ".");

  // The sections are filled after load, so jump to a #section link again.
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
