document.addEventListener("DOMContentLoaded", () => {
  const roleEl = document.getElementById("typingRole");
  if (!roleEl) return;

  const roles = [
    "Full Stack Developer",
    "Mobile App Developer",
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function typeLoop() {
    const current = roles[roleIdx];
    roleEl.textContent = current.slice(0, charIdx);

    if (!deleting && charIdx < current.length) {
      charIdx++;
      setTimeout(typeLoop, 85);
    } else if (!deleting && charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
    } else if (deleting && charIdx > 0) {
      charIdx--;
      setTimeout(typeLoop, 45);
    } else {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(typeLoop, 300);
    }
  }

  typeLoop();
});