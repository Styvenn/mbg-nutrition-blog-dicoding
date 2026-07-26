/* ==========================================================================
   MAIN JAVASCRIPT - INTERAKTIVITAS DI PORTAL MBG NUTRITION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Data Standar Menu & Anggaran Gizi MBG per Target Sasaran
  const menuData = {
    sd: {
      target: 'Siswa SD (Kelompok 7-12 Tahun)',
      icon: '🍱',
      kalori: '450 - 550 Kkal',
      menu: 'Nasi Organik (150g), Ayam Bakar Bumbu Kuning (75g), Tumis Buncis & Wortel, Pisang Ambon, Susu UHT (200ml)',
      porsi: 'Protein: 22g | Lemak Sehat: 14g | Serat: 6g',
      standar: 'Standar Standar Pelayanan Gizi (SP) BGN'
    },
    smp: {
      target: 'Siswa SMP & SMA (Kelompok 13-18 Tahun)',
      icon: '🍲',
      kalori: '650 - 750 Kkal',
      menu: 'Nasi Merah/Putih (200g), Semur Daging Sapi/Ikan Kembung (100g), Tahu Tempe Bacem, Capcay Hijau, Jeruk, Susu Segar',
      porsi: 'Protein: 30g | Lemak Sehat: 18g | Serat: 8g',
      standar: 'Memenuhi 35% Anggaran Kecukupan Gizi (AKG) Harian Remaja'
    },
    balita: {
      target: 'Ibu Hamil, Menyusui & Balita (Stunting Prevention)',
      icon: '🥣',
      kalori: '350 - 450 Kkal (Makanan Pendamping & Suplementasi Gizi)',
      menu: 'Bubur Tim Hati Ayam/Telur Puyuh, Puree Labu Kuning, Buah Naga, Biskuit Gizi Terfortifikasi Asam Folat & Zat Besi',
      porsi: 'Mikronutrien Tinggi Asam Folat, Seng (Zinc), & Kalsium',
      standar: 'Program Intervensi Gizi 1.000 Hari Pertama Kehidupan (HPK)'
    }
  };

  // Elemen DOM Widget Interaktif
  const tabButtons = document.querySelectorAll('.btn-tab');
  const widgetIcon = document.getElementById('widget-icon');
  const widgetTarget = document.getElementById('widget-target');
  const widgetDesc = document.getElementById('widget-desc');
  const widgetCalorie = document.getElementById('widget-calorie');
  const widgetMacro = document.getElementById('widget-macro');

  if (tabButtons.length > 0 && widgetTarget) {
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Hapus kelas aktif dari tombol lain
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Ambil data key dari atribut data-target
        const key = button.getAttribute('data-target');
        const data = menuData[key];

        if (data) {
          // Animasi transisi halus saat ganti konten
          const displayArea = document.querySelector('.widget-display-area');
          if (displayArea) {
            displayArea.style.opacity = '0.4';
            displayArea.style.transform = 'translateY(4px)';

            setTimeout(() => {
              widgetIcon.textContent = data.icon;
              widgetTarget.textContent = data.target;
              widgetDesc.textContent = `Menu: ${data.menu}`;
              widgetCalorie.textContent = `Kecukupan Energi: ${data.kalori}`;
              widgetMacro.textContent = `Nutrisi: ${data.porsi} (${data.standar})`;

              displayArea.style.opacity = '1';
              displayArea.style.transform = 'translateY(0)';
            }, 150);
          }
        }
      });
    });
  }

  // Smooth Scrolling untuk tautan navigasi internal
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});
