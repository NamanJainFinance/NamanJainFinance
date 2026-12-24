const projects = [
  {
    number: "01",
    category: "AUTO COMPONENTS · INDIA & GLOBAL",
    title: "Samvardhana Motherson International Ltd.",
    description: "An investment research study of Motherson’s global automotive-components platform, acquisition-led expansion, business segments, financial performance, capital allocation and the conversion of growth into returns on capital.",
    tags: ["Company profile", "Investment research", "Financial analysis"],
    href: "motherson.html",
    artClass: "motherson-art",
    monogram: "M<span>·</span>",
    artTitle: "SAMVARDHANA<br>MOTHERSON<br>INTERNATIONAL"
  },
  {
    number: "02",
    category: "FMCG · INDIA",
    title: "Hindustan Unilever Ltd.",
    description: "An investment research study of HUL’s consumer-products portfolio, category and channel dynamics, competitive position, financial performance, capital allocation and key business risks.",
    tags: ["Company profile", "Investment research", "Financial analysis"],
    href: "hul.html",
    artClass: "hul-art",
    monogram: "HUL",
    artTitle: "HINDUSTAN<br>UNILEVER<br>LIMITED"
  }
];

const projectList = document.getElementById("project-list");
if (projectList) {
  projectList.innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-art ${project.artClass}">
        <div class="project-art-top"><span>COMPANY STUDY / ${project.number}</span><span>${project.category}</span></div>
        <div class="project-art-monogram">${project.monogram}</div>
        <div class="project-art-title">${project.artTitle}</div>
        <div class="project-art-bottom"><span>INDEPENDENT INVESTMENT RESEARCH</span><span>2026</span></div>
      </div>
      <div class="project-copy">
        <div class="project-meta"><span>${project.number} — ${project.category}</span></div>
        <h3>${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-deliverables">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        <a class="text-link project-open" href="${project.href}">Explore research project <span>↗</span></a>
      </div>
    </article>
  `).join("");
}
