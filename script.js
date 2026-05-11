// script.js
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Alpharich Landing Page siap!');

  // --- 1. Smooth Scroll untuk Navigasi ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // --- 2. Toggle Dark Mode dengan localStorage ---
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;

  // Cek preferensi tema yang tersimpan di localStorage pengguna
  if (darkModeToggle) {
    if (localStorage.getItem('theme') === 'dark') {
      body.classList.add('dark-mode');
      darkModeToggle.textContent = '☀️ Light Mode';
    } else {
      darkModeToggle.textContent = '🌙 Dark Mode';
    }

    // Logika saat tombol toggle diklik
    darkModeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-mode');

      // Simpan preferensi ke localStorage dan perbarui teks tombol
      if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        darkModeToggle.textContent = '☀️ Light Mode';
      } else {
        localStorage.setItem('theme', 'light');
        darkModeToggle.textContent = '🌙 Dark Mode';
      }
    });
  }

  // --- 3. Dynamic Copyright Year ---
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // --- 4. Tombol "Konsultasi Gratis" ---
  const ctaButton = document.getElementById('ctaButton');
  if (ctaButton) {
    ctaButton.addEventListener('click', function() {
      console.log('✅ Tombol "Konsultasi Gratis" diklik! Calon klien potensial!');
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
        alert('🎉 Terima kasih! Tim kami akan segera menghubungi Anda.');
      }, 200);
    });
  }
});