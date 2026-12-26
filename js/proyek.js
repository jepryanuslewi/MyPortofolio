document.addEventListener("DOMContentLoaded", () => {
  const projects = [
    {
      title: "Sudoku Solver With DFS Algorithm",
      category: "Web App",
      shortDesc: "Aplikasi penyelesaian Sudoku menggunakan algoritma DFS.",
      fullDesc:
        "Aplikasi ini dirancang untuk membantu pengguna menyelesaikan puzzle Sudoku dengan algoritma Depth-First Search (DFS).",
      tech: ["React + Vite", "JavaScript", "CSS"],
      images: [
        "images/web/proyek1/sudoku.webp",
        "images/web/proyek1/easysolver.webp",
      ],
      link: "https://example.com",
    },
    {
      title: "Aplikasi Rental Ps + Cafe.",
      category: "Mobile",
      shortDesc:
        "Managemen transaksi penyewaan konsol PlayStation dan pemesanan menu kafe",
      fullDesc:
        "Aplikasi manajemen transaksi penyewaan konsol PlayStation sekaligus pemesanan menu kafe berbasis lokal.",
      tech: ["Flutter", "LocalStorage", "Dart"],
      images: [
        "images/mobile/proyek1/login.webp",
        "images/mobile/proyek1/home.webp",
        "images/mobile/proyek1/dashboard.webp",
      ],
      link: "https://example.com",
    },
    {
      title: "Aplikasi Kasir POS.",
      category: "Mobile",
      shortDesc:
        "Mencatat transaksi penjualan dan manajemen riwayat penjualan.",
      fullDesc:
        "Aplikasi pencatatan transaksi penjualan dan manajemen riwayat penjualan secara online.",
      tech: ["Flutter", "firebase", "Dart"],
      images: [
        "images/mobile/proyek2/Pos1.webp",
        "images/mobile/proyek2/Pos2.webp",
        "images/mobile/proyek2/Pos3.webp",
        "images/mobile/proyek2/Pos4.webp",
      ],
      link: "https://example.com",
    },
  ];

  const grid = document.getElementById("projectGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModal");

  // Elemen slider
  const modalSlider = document.getElementById("modalSlider");
  const sliderViewport = document.getElementById("sliderViewport");
  const sliderTrack = document.getElementById("sliderTrack");
  const sliderPrev = document.getElementById("sliderPrev");
  const sliderNext = document.getElementById("sliderNext");
  const sliderCounter = document.getElementById("sliderCounter");
  const sliderDots = document.getElementById("sliderDots");

  let currentImages = [];
  let currentIndex = 0;

  function renderProjects(category) {
    grid.innerHTML = "";
    const filtered =
      category === "Semua"
        ? projects
        : projects.filter((p) => p.category === category);

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "card project-card";
      card.innerHTML = `
        <div class="project-thumb">
          <img src="${project.images[0]}" alt="Tampilan ${project.title}" loading="lazy">
        </div>
        <span class="badge">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.shortDesc}</p>
        <div class="tag-list">
          ${project.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      `;
      card.addEventListener("click", () => openModal(project));
      grid.appendChild(card);
    });
  }

  function buildSlider(images, title) {
    currentImages = images;
    currentIndex = 0;

    sliderTrack.innerHTML = images
      .map(
        (src, i) => `
        <div class="slider-slide">
          <img src="${src}" alt="${title} — gambar ${i + 1}">
        </div>
      `,
      )
      .join("");

    sliderDots.innerHTML = images
      .map(
        (_, i) => `
        <button
          type="button"
          class="slider-dot ${i === 0 ? "active" : ""}"
          data-index="${i}"
          aria-label="Ke gambar ${i + 1}"
        ></button>
      `,
      )
      .join("");

    modalSlider.classList.toggle("single-slide", images.length <= 1);
    updateSlider();
  }

  function updateSlider() {
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    sliderCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;

    sliderDots.querySelectorAll(".slider-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function goToSlide(index) {
    if (currentImages.length <= 1) return;
    currentIndex = (index + currentImages.length) % currentImages.length;
    updateSlider();
  }

  function openModal(project) {
    document.getElementById("modalCategory").textContent = project.category;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDesc").textContent = project.fullDesc;
    document.getElementById("modalLink").href = project.link;
    document.getElementById("modalTech").innerHTML = project.tech
      .map((t) => `<span class="tag">${t}</span>`)
      .join("");

    buildSlider(project.images, project.title);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  // Kontrol tombol & titik slider
  sliderPrev.addEventListener("click", () => goToSlide(currentIndex - 1));
  sliderNext.addEventListener("click", () => goToSlide(currentIndex + 1));
  sliderDots.addEventListener("click", (e) => {
    const dot = e.target.closest(".slider-dot");
    if (dot) goToSlide(Number(dot.dataset.index));
  });

  // Dukungan geser (swipe) layar sentuh
  let touchStartX = 0;
  sliderViewport.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );

  sliderViewport.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true },
  );

  // Filter kategori
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.category);
    });
  });

  // Tutup modal & navigasi keyboard
  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") goToSlide(currentIndex + 1);
    if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
  });

  renderProjects("Semua");
});
