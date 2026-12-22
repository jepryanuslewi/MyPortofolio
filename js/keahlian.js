document.addEventListener("DOMContentLoaded", () => {
  const skillGroups = [
    {
      category: "Full Stack Web Development",
      items: [
        { name: "HTML5 & Semantik", level: 95 },
        { name: "CSS3 ", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "React.js + Vite", level: 95 },
        { name: "Database (MySQL)", level: 95 }
      ]
    },
    {
      category: "Mobile Development",
      items: [
        { name: "Flutter", level: 95 },
        { name: "Database (SQLite, Firebase, Supabase)", level: 95 },
      ]
    },
    {
      category: "Tools & Alur Kerja",
      items: [
        { name: "Git & GitHub", level: 95 },
        { name: "REST API Integration", level: 84 },
      ]
    }
  ];

  const container = document.getElementById("skillsContainer");
  if (!container) return;

  container.innerHTML = skillGroups
    .map(
      (group) => `
      <section class="card skill-group">
        <h2>${group.category}</h2>
        ${group.items
          .map(
            (skill) => `
          <div class="skill-item">
            <div class="skill-header">
              <span>${skill.name}</span>
              <span>${skill.level}%</span>
            </div>
            <div class="skill-track">
              <div class="skill-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `
          )
          .join("")}
      </section>
    `
    )
    .join("");

  // Jalankan animasi progress bar setelah render
  requestAnimationFrame(() => {
    document.querySelectorAll(".skill-fill").forEach((bar) => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  });
});