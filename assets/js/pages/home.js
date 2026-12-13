/* Homepage performance and map/QR enhancements */
document.addEventListener("cepheus:ready", () => {
  const heroImage = document.querySelector(".hero-art img");
  if (heroImage) {
    heroImage.loading = "eager";
    heroImage.fetchPriority = "high";
    heroImage.decoding = "async";
  }

  document.querySelectorAll(".visual-panel img, .qr-image-link img").forEach(img => {
    img.loading = "lazy";
    img.decoding = "async";
  });

  document.querySelectorAll(".location-map-wrap iframe").forEach(map => {
    map.loading = "lazy";
    map.title = map.title || "Cepheus Lifesciences company location map";
  });
});
