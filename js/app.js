// Renders the UHF Engineering roadmap from ROADMAP (roadmap-data.js) and TOPIC_DETAILS (js/details/*.js).
// Routes use the URL hash: #/ , #/level/1 ... #/level/6, #/chapters, #/chapter/56, #/audit, #/resources.
(function () {
  "use strict";

  const view = document.getElementById("view");
  const nav = document.getElementById("nav");
  const details = window.TOPIC_DETAILS || {};

  // Create an element. Text is set with textContent, never innerHTML.
  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === "class") el.className = attrs[key];
        else el.setAttribute(key, attrs[key]);
      }
    }
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return el;
  }

  function externalLink(url, label) {
    return h("a", { href: url, target: "_blank", rel: "noopener noreferrer" }, [label]);
  }

  function levelText(range) {
    return range[0] === range[1] ? "Level " + range[0] : "Levels " + range[0] + "–" + range[1];
  }

  function appliesTo(chapter, level) {
    return level >= chapter.levels[0] && level <= chapter.levels[1];
  }

  function priorityBadge(priority) {
    if (!priority) return h("span", { class: "meta" }, ["—"]);
    return h("span", { class: "badge badge-" + priority.toLowerCase() }, [priority]);
  }

  function chapterByNo(no) {
    return ROADMAP.chapters.find(function (c) { return c.no === no; });
  }

  function crumb(parts) {
    const nodes = [h("a", { href: "#/" }, ["Home"])];
    parts.forEach(function (p) {
      nodes.push(" / ");
      nodes.push(p.hash ? h("a", { href: p.hash }, [p.label]) : p.label);
    });
    return h("p", { class: "crumb" }, nodes);
  }

  function table(headers, rows) {
    return h("div", { class: "table-wrap" }, [
      h("table", null, [
        h("thead", null, [h("tr", null, headers.map(function (t) { return h("th", null, [t]); }))]),
        h("tbody", null, rows.map(function (cells) {
          return h("tr", null, cells.map(function (c) {
            return h("td", null, Array.isArray(c) ? c : [c]);
          }));
        }))
      ])
    ]);
  }

  // Search URLs are built from the topic text, so every subtopic has working links without a hand-made URL.
  function wikipediaSearch(term) {
    return "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(term);
  }
  function ieeeSearch(term) {
    return "https://ieeexplore.ieee.org/search/searchresult.jsp?queryText=" + encodeURIComponent(term);
  }
  function bookSearch(title) {
    return "https://www.google.com/search?tbm=bks&q=" + encodeURIComponent(title);
  }

  function renderHome() {
    const rows = ROADMAP.levelOverview.map(function (row) {
      return [h("a", { href: "#/level/" + row.level }, ["Level " + row.level]), row.expertise, row.focus];
    });
    const counts = ROADMAP.chapters.length;

    return [
      h("h1", null, ["UHF Engineering: Complete Mastery Roadmap"]),
      h("p", { class: "lead" }, [
        "A six-level curriculum for ultra-high-frequency (UHF, 300 MHz to 3 GHz) engineering: electromagnetic theory, RFIC design, antennas and propagation, wireless protocols, RF control interfaces, measurement science, and system-level verification."
      ]),
      h("p", null, [
        "This site lists " + counts + " chapters (1–135) with their subtopics, descriptions, and reading materials. Chapters 1–55 are a draft; see the note on those chapters."
      ]),
      h("h2", null, ["Mastery level overview"]),
      table(["Level", "Expertise", "Focus"], rows),
      h("h2", null, ["What a chapter must show"]),
      h("p", null, ["Mastery is measured against six requirements. A major chapter is complete only when each one has evidence:"]),
      table(["Requirement", "Evidence of mastery"], ROADMAP.masteryRequirements.map(function (r) {
        return [r.requirement, r.evidence];
      })),
      h("h2", null, ["Where to start"]),
      h("ul", null, [
        h("li", null, [h("a", { href: "#/chapters" }, ["All chapters"]), ", grouped by track, with levels and priority."]),
        h("li", null, [h("a", { href: "#/audit" }, ["Completeness audit"]), ": which engineering disciplines the curriculum covers."]),
        h("li", null, [h("a", { href: "#/resources" }, ["Resources"]), ": standards bodies, Level 6 capabilities, and the five priority tracks."])
      ])
    ];
  }

  function renderLevel(levelNo) {
    const level = ROADMAP.levels.find(function (l) { return l.level === levelNo; });
    if (!level) return renderNotFound();
    const chapters = ROADMAP.chapters.filter(function (c) { return appliesTo(c, levelNo); });

    const nodes = [
      crumb([{ label: "Level " + levelNo }]),
      h("h1", null, ["Level " + levelNo + ": " + level.name]),
      h("p", { class: "lead" }, [level.objective]),
      h("div", { class: "card goal" }, [h("strong", null, ["Practical goal: "]), level.goal]),
      h("div", { class: "pager" }, [
        levelNo > 1 ? h("a", { href: "#/level/" + (levelNo - 1) }, ["← Level " + (levelNo - 1)]) : h("span"),
        levelNo < 6 ? h("a", { href: "#/level/" + (levelNo + 1) }, ["Level " + (levelNo + 1) + " →"]) : h("span")
      ])
    ];

    if (level.chapterNote) nodes.push(h("p", { class: "note" }, [level.chapterNote]));

    nodes.push(h("h2", null, ["Chapters at this level (" + chapters.length + ")"]));
    if (chapters.length === 0) {
      nodes.push(h("p", null, ["No chapters are assigned to this level."]));
    } else {
      nodes.push(chapterTable(chapters));
    }
    return nodes;
  }

  function chapterTable(list) {
    return table(["No.", "Chapter", "Summary", "Levels", "Priority"], list.map(function (c) {
      const d = details[c.no];
      return [
        String(c.no),
        h("a", { href: "#/chapter/" + c.no }, [c.title]),
        d ? d.desc : "—",
        levelText(c.levels),
        priorityBadge(c.priority)
      ];
    }));
  }

  function renderChapters() {
    const tracks = [];
    ROADMAP.chapters.forEach(function (c) {
      if (tracks.indexOf(c.track) === -1) tracks.push(c.track);
    });

    const nodes = [
      crumb([{ label: "Chapters" }]),
      h("h1", null, ["Chapters 1–135"]),
      h("p", { class: "lead" }, ["All 135 major chapters, grouped by track. Chapters 1–55 are a draft and can be replaced with the original list."])
    ];

    tracks.forEach(function (track) {
      const list = ROADMAP.chapters.filter(function (c) { return c.track === track; });
      nodes.push(h("h2", null, [track + " (" + list.length + ")"]));
      nodes.push(chapterTable(list));
    });
    return nodes;
  }

  // Lesson content: intro, sections, a worked example, and practice questions with answers.
  function renderLesson(lesson) {
    const out = [h("h2", null, ["Lesson"]), h("p", null, [lesson.intro])];
    lesson.sections.forEach(function (s) {
      out.push(h("h3", null, [s.h]));
      s.p.forEach(function (text) { out.push(h("p", null, [text])); });
      if (s.eq) out.push(h("pre", { class: "eq" }, [s.eq]));
    });
    if (lesson.example) {
      out.push(h("h3", null, ["Worked example"]));
      out.push(h("div", { class: "card" }, [
        h("p", null, [lesson.example.q]),
        h("p", null, [h("strong", null, ["Answer: "]), lesson.example.a])
      ]));
    }
    if (lesson.practice && lesson.practice.length) {
      out.push(h("h3", null, ["Practice (answers hidden)"]));
      lesson.practice.forEach(function (p) {
        out.push(h("details", { class: "practice" }, [
          h("summary", null, [p.q]),
          h("p", null, [h("strong", null, ["Answer: "]), p.a])
        ]));
      });
    }
    return out;
  }

  function renderChapter(no) {
    const chapter = chapterByNo(no);
    if (!chapter) return renderNotFound();
    const index = ROADMAP.chapters.indexOf(chapter);
    const prev = ROADMAP.chapters[index - 1];
    const next = ROADMAP.chapters[index + 1];
    const detail = details[no];
    const lessons = window.TOPIC_LESSONS || {};

    let nodes = [
      crumb([{ label: "Chapters", hash: "#/chapters" }, { label: "Chapter " + chapter.no }]),
      h("h1", null, ["Chapter " + chapter.no + ": " + chapter.title]),
      h("p", { class: "meta" }, [
        levelText(chapter.levels) + " · Track: " + chapter.track + " · Priority: " + (chapter.priority || "not specified")
      ])
    ];

    if (detail) nodes.push(h("p", { class: "lead" }, [detail.desc]));

    const lesson = lessons[no];
    if (lesson) nodes = nodes.concat(renderLesson(lesson));
    if (chapter.note) nodes.push(h("p", { class: "note" }, [chapter.note]));

    const descriptionsOk = detail && detail.items && detail.items.length === chapter.items.length;
    if (detail && !descriptionsOk) {
      nodes.push(h("p", { class: "note" }, ["Subtopic descriptions for this chapter do not match its subtopic list yet."]));
    }

    nodes.push(h("h2", null, ["Study topics"]));
    nodes.push(h("p", { class: "meta" }, ["Each topic links to a Wikipedia search and an IEEE Xplore search for that topic."]));
    nodes.push(h("ol", { class: "topic-list" }, chapter.items.map(function (item, i) {
      const children = [h("strong", null, [item])];
      if (descriptionsOk) children.push(h("p", { class: "topic-desc" }, [detail.items[i]]));
      children.push(h("p", { class: "topic-links" }, [
        externalLink(wikipediaSearch(item), "Wikipedia"),
        " · ",
        externalLink(ieeeSearch(item), "IEEE Xplore")
      ]));
      return h("li", null, children);
    })));

    if (detail && detail.reading && detail.reading.length) {
      nodes.push(h("h2", null, ["Reading materials"]));
      nodes.push(h("ul", null, detail.reading.map(function (r) {
        return h("li", null, [externalLink(r.u || bookSearch(r.t), r.t)]);
      })));
    }

    nodes.push(h("h2", null, ["Mastery evidence"]));
    nodes.push(h("p", null, ["Complete this chapter only when each requirement has evidence:"]));
    nodes.push(h("ol", null, ROADMAP.masteryRequirements.map(function (r) {
      return h("li", null, [r.requirement.replace(/^\d\. /, "") + ": " + r.evidence]);
    })));

    nodes.push(h("div", { class: "pager" }, [
      prev ? h("a", { href: "#/chapter/" + prev.no }, ["← " + prev.no + ". " + prev.title]) : h("span"),
      next ? h("a", { href: "#/chapter/" + next.no }, [next.no + ". " + next.title + " →"]) : h("span")
    ]));
    return nodes;
  }

  function renderAudit() {
    return [
      crumb([{ label: "Completeness audit" }]),
      h("h1", null, ["Completeness audit"]),
      h("p", { class: "lead" }, ["Each discipline has a defined place in the curriculum. Coverage does not mean every subtopic is mastered."]),
      table(["Engineering discipline", "Coverage", "Assessment"], ROADMAP.audit)
    ];
  }

  function renderResources() {
    const refs = ROADMAP.references.map(function (r) {
      return [
        externalLink(r.url, r.name),
        r.use,
        r.chapters
      ];
    });

    return [
      crumb([{ label: "Resources" }]),
      h("h1", null, ["Resources"]),
      h("h2", null, ["Standards and reference bodies"]),
      h("p", { class: "note" }, ["These links go to publisher home pages. Check the current revision of each standard before relying on it."]),
      table(["Body", "Used for", "Chapters"], refs),
      h("h2", null, ["Recommended first chapters"]),
      table(["Chapter", "Why"], ROADMAP.recommendedFirst.map(function (r) {
        const c = chapterByNo(r.chapter);
        return [h("a", { href: "#/chapter/" + r.chapter }, [r.chapter + ". " + (c ? c.title : "")]), r.why];
      })),
      h("h2", null, ["Five priority tracks"]),
      h("ol", null, ROADMAP.finalTracks.map(function (t) { return h("li", null, [t]); })),
      h("h2", null, ["Level 6 mastery targets"]),
      h("p", null, ["A Level 6 UHF engineer should be able to:"]),
      h("ol", null, ROADMAP.targets.map(function (t) { return h("li", null, [t]); }))
    ];
  }

  function renderNotFound() {
    return [h("h1", null, ["Page not found"]), h("p", null, [h("a", { href: "#/" }, ["Return to the roadmap"])])];
  }

  function route() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    let nodes;

    if (parts.length === 0) nodes = renderHome();
    else if (parts[0] === "level" && /^[1-6]$/.test(parts[1] || "")) nodes = renderLevel(Number(parts[1]));
    else if (parts[0] === "chapters") nodes = renderChapters();
    else if (parts[0] === "chapter" && /^\d+$/.test(parts[1] || "")) nodes = renderChapter(Number(parts[1]));
    else if (parts[0] === "audit") nodes = renderAudit();
    else if (parts[0] === "resources") nodes = renderResources();
    else nodes = renderNotFound();

    view.replaceChildren.apply(view, nodes);
    markActiveNav(parts);
    window.scrollTo(0, 0);
  }

  function buildNav() {
    const links = [{ label: "Overview", hash: "#/" }];
    ROADMAP.levels.forEach(function (l) {
      links.push({ label: "Level " + l.level + ": " + l.name, hash: "#/level/" + l.level, key: "level-" + l.level });
    });
    links.push({ label: "Chapters 1–135", hash: "#/chapters", key: "chapters" });
    links.push({ label: "Completeness audit", hash: "#/audit", key: "audit" });
    links.push({ label: "Resources", hash: "#/resources", key: "resources" });

    nav.replaceChildren.apply(nav, links.map(function (link) {
      return h("a", { href: link.hash, "data-key": link.key || "home" }, [link.label]);
    }));
  }

  function markActiveNav(parts) {
    let key = "home";
    if (parts[0] === "level") key = "level-" + parts[1];
    else if (parts[0] === "chapter") key = "chapters";
    else if (parts[0]) key = parts[0];
    nav.querySelectorAll("a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-key") === key);
    });
  }

  buildNav();

  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("hashchange", route);
  route();
})();

