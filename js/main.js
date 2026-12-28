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

  $("name").textContent = SITE.name;
  $("intro").textContent = SITE.intro;
  $("github").href = SITE.github;
  $("email").href = "mailto:" + SITE.email;

  for (const p of SITE.projects) {
    const img = el("img", { src: p.image, alt: p.alt, width: 800, height: 500 });
    if (p.phoneCrop) img.style.setProperty("--phone-crop", p.phoneCrop);
    $("project-list").append(
      el("article", { class: "card" }, img,
        el("div", {},
          el("h3", {}, el("a", { href: p.link }, p.title)),
          el("p", {}, p.description),
          el("p", { class: "meta" }, p.tech))));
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
