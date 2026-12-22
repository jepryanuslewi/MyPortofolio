document.addEventListener("DOMContentLoaded", () => {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  const form = document.getElementById("contactForm");
  const submitBtn = form?.querySelector('button[type="submit"]');

  // Ganti dengan alamat email asli Anda
  const TUJUAN_EMAIL = "emailanda@gmail.com";

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      window.showToast("Email berhasil disalin!");
    } catch {
      window.showToast("Gagal menyalin email.");
    }
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      window.showToast("Harap lengkapi semua kolom.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      window.showToast("Format email tidak valid.");
      return;
    }

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim...";

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TUJUAN_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `Pesan Portofolio Baru dari ${name}`
        })
      });

      if (!response.ok) throw new Error("Gagal mengirim");

      window.showToast(`Terima kasih, ${name}! Pesan berhasil dikirim ke email.`);
      form.reset();
    } catch {
      window.showToast("Gagal mengirim pesan. Coba lagi beberapa saat.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});