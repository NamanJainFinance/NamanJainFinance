const projects = [
  {
    number: "01",
    category: "AUTO COMPONENTS · INDIA & GLOBAL",
    status: "Research in progress",
    title: "Samvardhana Motherson International Ltd.",
    description: "An analysis of Motherson’s global automotive-components platform, acquisition-led expansion, business segments, financial performance, capital allocation and the conversion of growth into returns on capital.",
    tags: ["Company profile", "Research report", "Financial model in progress"],
    note: "The next phase is to develop the supporting financial model and valuation."
  }
];

const projectList = document.getElementById("project-list");
if (projectList) {
  projectList.innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-art motherson-art">
        <div class="project-art-top"><span>COMPANY STUDY / ${project.number}</span><span>${project.category}</span></div>
        <div class="motherson-monogram">M<span>·</span></div>
        <div class="project-art-title">SAMVARDHANA<br>MOTHERSON<br>INTERNATIONAL</div>
        <div class="project-art-bottom"><span>INDEPENDENT COMPANY RESEARCH</span><span>2026</span></div>
      </div>
      <div class="project-copy">
        <div class="project-meta"><span>${project.number} — ${project.category}</span><span class="status status-progress">${project.status}</span></div>
        <h3>${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-deliverables">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        <a class="text-link project-open" href="motherson.html">Explore research project <span>↗</span></a>
        <p class="small-muted">${project.note}</p>
      </div>
    </article>
  `).join("");
}