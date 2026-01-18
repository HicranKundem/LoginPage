tsParticles.load({
  id: "tsparticles",
  options: {
    background: {
      color: { value: "#020617" }, // Arka plan rengi
    },
    particles: {
      number: { value: 80 }, // Nokta sayısı
      color: { value: "#2dd4bf" }, // Nane yeşili noktalar
      links: {
        enable: true,
        distance: 150,
        color: "#2dd4bf", // Bağlantı çizgileri
        opacity: 0.3,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1.5, // Hareket hızı
      },
      size: { value: { min: 1, max: 3 } },
      opacity: { value: 0.5 },
    },
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab", // Fareyle üzerine gelince noktalar tutunur
        },
      },
    },
  },
});