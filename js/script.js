const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
  });
});

const previewContent = {
  athlete: {
    title: "Every match<br>has a <em>story.</em>",
    description: "A clean, verified record of minutes played, key moments and movement on the pitch. Built for athletes. Reassuring for parents. Useful long after full time.",
    bullets: ["Age-verified athlete profile", "Match stats & movement heatmaps", "Curated video highlights"],
    visual: `
      <div class="visual-card match-visual">
        <div class="visual-card-top"><span>TINCITYCHAMPS <b>/</b> MATCH CARD</span><span>TC—014</span></div>
        <div class="visual-player"><div class="visual-avatar">A</div><div><small>JOS NORTH · U14</small><strong>Amara N.</strong><span>Midfielder · No. 08</span></div><span class="round-verified">✓</span></div>
        <div class="visual-result"><div><small>FIXTURE RESULT</small><strong>2 <i>—</i> 1</strong><span>FULL TIME</span></div><div class="result-win">WIN<br><small>TERM 01</small></div></div>
        <div class="visual-metrics"><div><small>MINUTES</small><strong>54′</strong></div><div><small>KEY PASSES</small><strong>06</strong></div><div><small>PASS ACCURACY</small><strong>87<span>%</span></strong></div></div>
        <div class="visual-map"><div><small>MOVEMENT MAP</small><span>VIEW CLIP</span></div><div class="pitch-map"><i></i><i></i><i></i><i></i><span>●</span></div></div>
        <div class="visual-card-foot"><span>VERIFIED PERFORMANCE RECORD</span><span>JOS · NIGERIA</span></div>
      </div>
      <div class="visual-side-note"><span>01</span><i></i> ONE PLAYER. A WHOLE SEASON OF PROGRESS.</div>`,
  },
  parent: {
    title: "The season,<br><em>in your hands.</em>",
    description: "A thoughtful end-of-term picture of your child’s journey—showing up, finding confidence, contributing to the team and discovering what they can make.",
    bullets: ["Attendance and participation log", "Sports milestones & match clips", "A real project, ready to share"],
    visual: `
      <div class="visual-card match-visual">
        <div class="visual-card-top"><span>FAMILY VIEW <b>/</b> TERM SCORECARD</span><span>TERM 01</span></div>
        <div class="visual-player"><div class="visual-avatar">A</div><div><small>YOUR ATHLETE · U14</small><strong>Amara’s progress</strong><span>A season of showing up.</span></div><span class="round-verified">✓</span></div>
        <div class="visual-result"><div><small>TERM ATTENDANCE</small><strong>92<span style="color:#e8ad55;font-size:10px">%</span></strong><span>8 OF 9 SESSIONS</span></div><div class="result-win">ON TRACK<br><small>TERM 01</small></div></div>
        <div class="visual-metrics"><div><small>FIXTURES</small><strong>08</strong></div><div><small>HIGHLIGHTS</small><strong>04</strong></div><div><small>BUILD SPRINT</small><strong>01</strong></div></div>
        <div class="visual-map"><div><small>THIS TERM’S JOURNEY</small><span>VIEW REPORT</span></div><div class="pitch-map"><i></i><i></i><i></i><i></i><span>●</span></div></div>
        <div class="visual-card-foot"><span>SPORT + SOFTWARE, SIDE BY SIDE</span><span>TERM 01 / 03</span></div>
      </div>
      <div class="visual-side-note"><span>02</span><i></i> A TERM OF SMALL WINS. MADE VISIBLE.</div>`,
  },
  builder: {
    title: "A first idea.<br><em>Made real.</em>",
    description: "A portfolio of the questions students explored, the digital projects they shipped and the skills they’re carrying into whatever they build next.",
    bullets: ["Student-made digital projects", "Practical skills gained each term", "A growing portfolio of real work"],
    visual: `
      <div class="visual-card match-visual">
        <div class="visual-card-top"><span>STUDENT PORTFOLIO <b>/</b> BUILD 001</span><span>TC—BUILD</span></div>
        <div class="visual-player"><div class="visual-avatar">&lt;/&gt;</div><div><small>PROFITRAIL YOUTH LAB · TERM 01</small><strong>Amara’s first app</strong><span>Designed, built & presented.</span></div><span class="round-verified">✓</span></div>
        <div style="padding:13px 0;border-bottom:1px solid rgba(255,255,255,.11);color:#e6c27f;font-family:monospace;font-size:9px;line-height:2"><div><span style="color:#82958a">01</span> &nbsp;<b style="color:#81caa0;font-weight:500">const</b> idea = <span style="color:#e9b86a">"team tracker"</span>;</div><div><span style="color:#82958a">02</span> &nbsp;<b style="color:#81caa0;font-weight:500">build</b>(idea);</div><div><span style="color:#82958a">03</span> &nbsp;<span style="color:#82988a">// shipped by a student</span></div></div>
        <div class="visual-metrics"><div><small>SKILL SPRINTS</small><strong>04</strong></div><div><small>TEAM BUILDS</small><strong>01</strong></div><div><small>STATUS</small><strong style="color:#9ed7b2;font-size:11px">SHIPPED</strong></div></div>
        <div class="visual-card-foot" style="padding-top:12px"><span>AN IDEA THAT’S NOW A THING</span><span>JOS · NIGERIA</span></div>
      </div>
      <div class="visual-side-note"><span>03</span><i></i> NOT JUST LEARNING TO CODE. BUILDING SOMETHING.</div>`,
  },
};

const previewTabs = document.querySelectorAll(".preview-tab");
const previewPanel = document.querySelector("#preview-panel");
const previewTitle = document.querySelector("#preview-title");
const previewDescription = document.querySelector("#preview-description");
const previewList = document.querySelector("#preview-list");
const previewVisual = document.querySelector("#preview-visual");

previewTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const panel = previewContent[tab.dataset.panel];
    previewTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    previewPanel.setAttribute("aria-labelledby", tab.id);
    previewTitle.innerHTML = panel.title;
    previewDescription.textContent = panel.description;
    previewList.replaceChildren(...panel.bullets.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    previewVisual.innerHTML = panel.visual;
  });
});

previewTabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0
      : event.key === "End" ? previewTabs.length - 1
        : (index + (event.key === "ArrowRight" ? 1 : previewTabs.length - 1)) % previewTabs.length;
    previewTabs[nextIndex].focus();
    previewTabs[nextIndex].click();
  });
});

const roleSelect = document.querySelector("#role");
const ageField = document.querySelector("#age-field");
const ageSelect = document.querySelector("#age");

function updateAgeField() {
  const isParent = roleSelect.value === "Parent / Guardian";
  ageField.hidden = !isParent;
  ageSelect.required = isParent;
}

roleSelect.addEventListener("change", updateAgeField);
updateAgeField();

document.querySelectorAll("[data-role]").forEach((link) => {
  link.addEventListener("click", () => {
    const selectedRole = link.dataset.role;
    const roles = {
      school: "School Administrator / Sports Director",
      parent: "Parent / Guardian",
      scout: "Scout / Academy Partner",
    };
    if (roles[selectedRole]) {
      roleSelect.value = roles[selectedRole];
      updateAgeField();
    }
  });
});

document.querySelector("#inquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  window.location.href = "coming-soon.html";
});

document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.classList.contains("brand") || link.classList.contains("footer-back-top")) return;
    event.preventDefault();
    window.location.href = "coming-soon.html";
  });
});
